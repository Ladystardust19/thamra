import { POST as offer } from "../app/api/nano-offer/route";
import { nanoCookie } from "./nanoOffer";
import { GET as purchase } from "../app/api/purchase-event/route";
import {receipt, receiptCookie} from "./purchaseReceipt";
import {it,expect,vi} from "vitest";
import {NextRequest} from "next/server";
import {POST as checkout} from "../app/api/checkout/route";
import {POST as callback} from "../app/api/pay/callback/route";
import {GET as report} from "../app/api/quiz-report/route";
import {GET,POST} from "../app/api/quiz-report/booking/route";
import {generateTemplateSlots} from "./consultation";
import {quizCookie} from "./quizAccess";
import {createBogOrder} from "./bog";
vi.mock("./bog",()=>({getBogToken:async()=>"test",verifyBogSignature:(_:string,s:string)=>s==="test",createBogOrder:vi.fn(async()=>({id:"test",_links:{redirect:{href:"https://example.com"}}}))}));
vi.mock("./email",()=>({sendOrderEmails:vi.fn()}));
type Row=Record<string,unknown>;
const db:Record<string,Row[]>={orders:[],consultation_bookings:[]};
vi.mock("./supabaseAdmin",()=>({getSupabaseAdmin:()=>({
  storage: { from: () => ({ upload: async () => ({ error: null }) }) },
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
  const slots=generateTemplateSlots();
  const attribution={utm_source:"fb",utm_campaign:"quiz",utm_content:"hair_age",ad_id:"123456789123456789"};
  const sessionId="12345678-1234-4123-8901-123456789012";
  const payload={attribution,sessionId,planId:"quiz-report-90",amount:1,answers:Array.from({length:15},()=>[0]),customer:{name:"Test",phone:"555111111"}};
  expect((await checkout(req(payload))).status).toBe(400);
  expect((await checkout(req({...payload,slot:"invalid"}))).status).toBe(400);
  const res=await checkout(req({...payload,slot:slots[0].start}));
  expect(db.consultation_bookings[0]).toMatchObject({status:"held",slot_start:slots[0].start});
  expect(res.status).toBe(200);
  expect(createBogOrder).toHaveBeenCalledWith(expect.objectContaining({amount:90}));
  cookie=quizCookie+"="+res.cookies.get(quizCookie)!.value;
  expect(db.orders[0]).toMatchObject({session_id:sessionId,payment_detail:{attribution}});
  const body={external_order_id:db.orders[0].external_order_id,order_id:"test",order_status:{key:"completed"},payment_detail:{code:"100"},purchase_units:{transfer_amount:90,currency:"GEL"}};
  const pixel = () => purchase(new NextRequest("https://thamra.ge/api/purchase-event?quiz=1",{headers:{cookie}}));
  expect((await pixel()).status).toBe(202);
  await callback(req({body},"invalid"));
  expect((await pixel()).status).toBe(202);
  expect((await GET(req())).status).toBe(403);
  expect((await callback(req({body:{...body,order_id:"wrong"}}))).status).toBe(400);
  await callback(req({body}));
  expect(db.orders[0]).toMatchObject({session_id:sessionId,payment_detail:{attribution,paidAmount:90}});
  const event = await (await pixel()).json();
  expect(event).toEqual({value:90,currency:"GEL",eventID:expect.stringMatching(/^[a-f0-9]{64}$/)});
  expect(await (await pixel()).json()).toEqual(event);
  const bankReturn = new NextRequest("https://thamra.ge/api/quiz-report?payment=return",{headers:{cookie}});
  expect(await (await report(bankReturn)).text()).toContain("function renderPaidReport");
  expect(await (await report(req())).text()).not.toContain("function renderPaidReport");
  expect(await (await GET(req())).json()).toEqual({booked:slots[0].label});
  expect(db.consultation_bookings[0].status).toBe("booked");

  for(const s of slots.slice(0,2))expect(await (await POST(req({slot:s.start}))).json()).toEqual({booked:slots[0].label});
  expect(db.consultation_bookings).toHaveLength(1);
  // Previous customers paid before choosing a slot.
  db.consultation_bookings.length=0;
  expect((await POST(req({slot:"invalid"}))).status).toBe(400);
  expect(await (await POST(req({slot:slots[1].start}))).json()).toEqual({booked:slots[1].label});
  vi.unstubAllEnvs();
});

it("returns only bank-confirmed GEL amounts for signed standard checkout receipts", async () => {
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","test-only");
  const id = "ord-example";
  const row = {external_order_id:id, bog_order_id:"bank", amount:200, currency:"GEL", status:"pending"};
  db.orders.push(row);
  const event = (token=receipt(id)) => purchase(new NextRequest("https://thamra.ge/api/purchase-event",{
    headers:{cookie:receiptCookie+"="+token}
  }));
  expect((await event()).status).toBe(202);
  const body = {external_order_id:id,order_id:"bank",order_status:{key:"completed"},payment_detail:{code:"100"},purchase_units:{transfer_amount:"197.50",currency_code:"GEL"}};
  await callback(new NextRequest("https://thamra.ge/api/pay/callback",{method:"POST",headers:{"callback-signature":"test"},body:JSON.stringify({body})}));
  expect((await event("invalid")).status).toBe(204);
  expect(await (await event()).json()).toEqual({value:197.5,currency:"GEL",eventID:expect.any(String)});
  row.status="failed";
  expect((await event()).status).toBe(204);
  vi.unstubAllEnvs();
});

it.each([["nano-collagen", 97], ["nano-collagen-3m", 258]] as const)(
  "uses the merchant order ID for confirmed %s purchases", async (plan, amount) => {
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-only");
    try {
      const id = "ord-" + plan;
      const quizRecommendationId = "f1d677ce-3117-4c1c-9c46-9d06e50ac150";
      const row = {external_order_id:id, program_id:plan, bog_order_id:"bank", amount, currency:"GEL", status:"pending", payment_detail:{quizRecommendationId}};
      db.orders.push(row);
      const event = () => purchase(new NextRequest("https://thamra.ge/api/purchase-event", {
        headers: {cookie: receiptCookie + "=" + receipt(id)}
      }));
      expect((await event()).status).toBe(202);
      const body = {external_order_id:id, order_id:"bank", order_status:{key:"completed"},
        payment_detail:{code:"100"}, purchase_units:{transfer_amount:String(amount), currency_code:"GEL"}};
      await callback(new NextRequest("https://thamra.ge/api/pay/callback", {
        method:"POST", headers:{"callback-signature":"test"}, body:JSON.stringify({body})
      }));
      expect(row.payment_detail.quizRecommendationId).toBe(quizRecommendationId);
      const result = await (await event()).json();
      expect(result).toEqual({eventID:id, value:amount, currency:"GEL", storageKey:expect.stringMatching(/^[a-f0-9]{64}$/)});
      expect(await (await event()).json()).toEqual(result);
      row.status = "failed";
      expect((await event()).status).toBe(204);
    } finally {
      vi.unstubAllEnvs();
    }
  }
);

it("only charges the monthly offer after 30 seconds and contact submission on the Nano page", async () => {
  vi.useFakeTimers();
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-only");
  try {
    const origin = "https://thamra.ge";
    let cookie = "";
    const request = (path: string, body = {}, page = "/product/nano-collagen") =>
      new NextRequest(origin + path, {method:"POST", body:typeof body === "string" ? body : JSON.stringify(body),
        headers:{cookie, origin, host:"thamra.ge", referer:origin + page}});
    const buy = (expectedPrice: number, planId = "nano-collagen") => checkout(request("/api/checkout", {
      planId, expectedPrice, quizRecommendationId:"f1d677ce-3117-4c1c-9c46-9d06e50ac150", customer:{name:"Test",phone:"555111111",city:"Test",address:"Test"}
    }));
    const start = "/api/nano-offer";
    const claim = start + "?claim";
    expect((await offer(request(start, {}, "/quiz"))).status).toBe(403);
    expect((await offer(request(claim))).status).toBe(403);
    expect((await buy(97)).status).toBe(409);
    expect((await buy(129)).status).toBe(200);
    expect(db.orders.at(-1)?.payment_detail).toMatchObject({quizRecommendationId:"f1d677ce-3117-4c1c-9c46-9d06e50ac150"});
    expect(createBogOrder).toHaveBeenLastCalledWith(expect.objectContaining({amount:129}));
    const visit = (await (await offer(request(start))).json()).start;
    const contact = { start: visit, name: "Test", phone: "555111111" };
    vi.advanceTimersByTime(29999);
    expect((await offer(request(claim, contact))).status).toBe(403);
    vi.advanceTimersByTime(1);
    expect((await buy(97)).status).toBe(409);
    expect((await offer(request(claim, { ...contact, phone: "" }))).status).toBe(400);
    cookie = nanoCookie + "=" + (await offer(request(claim, contact))).cookies.get(nanoCookie)!.value;
    expect((await buy(97)).status).toBe(200);
    expect(createBogOrder).toHaveBeenLastCalledWith(expect.objectContaining({amount:97}));
    expect((await buy(258,"nano-collagen-3m")).status).toBe(200);
    expect(createBogOrder).toHaveBeenLastCalledWith(expect.objectContaining({amount:258}));
    const nextVisit = await (await offer(request(start))).json();
    expect(nextVisit.active).toBe(true);
    expect((await buy(129)).status).toBe(409);
    vi.advanceTimersByTime(1800000);
    expect((await buy(97)).status).toBe(409);
  } finally {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  }
});
