import {it,expect,vi} from "vitest";
import {NextRequest} from "next/server";
import {POST as checkout} from "../app/api/checkout/route";
import {POST as callback} from "../app/api/pay/callback/route";
import {GET as report} from "../app/api/quiz-report/route";
import {GET,POST} from "../app/api/quiz-report/booking/route";
import {quizCookie} from "./quizAccess";
import {createBogOrder} from "./bog";
vi.mock("./bog",()=>({getBogToken:async()=>"test",verifyBogSignature:(_:string,s:string)=>s==="test",createBogOrder:vi.fn(async()=>({id:"test",_links:{redirect:{href:"https://example.com"}}}))}));
vi.mock("./email",()=>({sendOrderEmails:vi.fn()}));
type Row=Record<string,unknown>;
const db:Record<string,Row[]>={orders:[],consultation_bookings:[]};
vi.mock("./supabaseAdmin",()=>({getSupabaseAdmin:()=>({
  from(table:string){
    let rows=db[table],update:Row={};
    function run(){return rows.map(r=>Object.assign(r,update))}
    return {
      insert(r:Row){db[table].push(r);return {}},
      update(u:Row){update=u;return this},select(){return this},
      eq(k:string,v:unknown){rows=rows.filter(r=>r[k]===v);return this},
      lt(){return this},in(){return this},
      maybeSingle(){return {data:run()[0]}},
      then(done:(v:unknown)=>void){done({data:run()})}
    }
  }
})}));
it("charges 90, checks callback, unlocks report and books only once",async()=>{
  vi.stubEnv("NODE_ENV","production");
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","test-only");
  let cookie="";
  const req=(data?:unknown,sig="test")=>new NextRequest("https://thamra.ge/api/quiz-report",{
    headers:{cookie,host:"thamra.ge",origin:"https://thamra.ge","x-forwarded-proto":"https","content-type":"application/json","callback-signature":sig},
    ...(data?{method:"POST",body:JSON.stringify(data)}:{})
  });
  const res=await checkout(req({planId:"quiz-report-90",amount:1,answers:Array.from({length:15},()=>[0]),customer:{name:"Test",phone:"555111111"}}));
  expect(res.status).toBe(200);
  expect(createBogOrder).toHaveBeenCalledWith(expect.objectContaining({amount:90}));
  cookie=quizCookie+"="+res.cookies.get(quizCookie)!.value;
  const body={external_order_id:db.orders[0].external_order_id,order_id:"test",order_status:{key:"completed"},payment_detail:{code:"100"},purchase_units:{transfer_amount:90,currency:"GEL"}};
  await callback(req({body},"invalid"));
  expect((await GET(req())).status).toBe(403);
  expect((await callback(req({body:{...body,order_id:"wrong"}}))).status).toBe(400);
  await callback(req({body}));
  expect(await (await report(req())).text()).toContain("function renderPaidReport");
  const {slots}=await (await GET(req())).json();
  expect((await POST(req({slot:"invalid"}))).status).toBe(400);
  for(const s of slots.slice(0,2))expect(await (await POST(req({slot:s.start}))).json()).toEqual({booked:slots[0].label});
  expect(db.consultation_bookings).toHaveLength(1);
  vi.unstubAllEnvs();
});
