import {expect,it,vi,afterEach} from "vitest";
import {NextRequest} from "next/server";
import {POST} from "../app/api/quiz-report/contact/route";

const save = vi.hoisted(() => vi.fn());
vi.mock("./supabaseAdmin",()=>({getSupabaseAdmin:()=>({from:()=>({upsert:save})})}));
const id="12345678-1234-4123-8901-123456789012";
function post(email?:string,phone?:string) {
  vi.stubEnv("VERCEL_ENV","production");
  return POST(new NextRequest("https://thamra.ge/api/quiz-report/contact",{
    method:"POST",headers:{"content-type":"application/json"},
    body:JSON.stringify({id,phone,email,answers:{private:true},attribution:{utm_source:"fb",ad_id:"123456789123456789",phone}})
  }));
}
afterEach(()=>{vi.unstubAllEnvs();save.mockReset()});
it("requires valid email even if a phone is supplied",async()=>{
  for(const email of [undefined,"","  ","bad","test@","a@b", "a".repeat(250)+"@example.org"])
    expect((await post(email,"555000000")).status).toBe(400);
  expect(save).not.toHaveBeenCalled();
});
it("saves email alone and ignores duplicate submission IDs",async()=>{
  save.mockResolvedValue({error:null});
  expect((await post(" a@example.org ")).status).toBe(200);
  expect(save).toHaveBeenCalledWith(expect.objectContaining({id,session_id:id,phone:"",email:"a@example.org",answers:{},attribution:{utm_source:"fb",ad_id:"123456789123456789"}}),{onConflict:"id",ignoreDuplicates:true});
});
it("reports failed lead writes",async()=>{
  save.mockResolvedValue({error:true});
  expect((await post("a@example.org")).status).toBe(503);
});
