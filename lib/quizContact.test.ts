import {expect,it,vi,afterEach} from "vitest";
import {NextRequest} from "next/server";
import {POST} from "../app/api/quiz-report/contact/route";

const save = vi.hoisted(() => vi.fn());
vi.mock("./supabaseAdmin",()=>({getSupabaseAdmin:()=>({from:()=>({upsert:save})})}));
const id="12345678-1234-4123-8901-123456789012";
function post(phone:string,email?:string) {
  vi.stubEnv("VERCEL_ENV","production");
  return POST(new NextRequest("https://thamra.ge/api/quiz-report/contact",{
    method:"POST",headers:{"content-type":"application/json"},
    body:JSON.stringify({id,phone,email,answers:{private:true},attribution:{utm_source:"fb",ad_id:"123456789123456789",phone}})
  }));
}
afterEach(()=>{vi.unstubAllEnvs();save.mockReset()});
it("requires a mobile and rejects malformed optional email",async()=>{
  for(const phone of ["","123","+995111111111"])expect((await post(phone)).status).toBe(400);
  expect((await post("555000000","bad")).status).toBe(400);
  expect(save).not.toHaveBeenCalled();
});
it("allows phone only and ignores duplicate submission IDs",async()=>{
  save.mockResolvedValue({error:null});
  expect((await post("555 000 000")).status).toBe(200);
  expect(save).toHaveBeenCalledWith(expect.objectContaining({id,session_id:id,phone:"+995555000000",email:null,answers:{},attribution:{utm_source:"fb",ad_id:"123456789123456789"}}),{onConflict:"id",ignoreDuplicates:true});
  expect((await post("+995 555000000","a@example.org")).status).toBe(200);
  expect(save.mock.calls[1][0].email).toBe("a@example.org");
});
it("reports failed lead writes",async()=>{
  save.mockResolvedValue({error:true});
  expect((await post("555000000")).status).toBe(503);
});
