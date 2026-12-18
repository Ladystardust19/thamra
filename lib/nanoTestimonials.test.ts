import {afterEach,expect,it,vi} from "vitest";
import {testimonials} from "./nanoTestimonials";
import {POST} from "../app/api/nano-review/route";
const send=vi.hoisted(()=>vi.fn());
vi.mock("resend",()=>({Resend:class {emails={send}}}));
afterEach(()=>{vi.unstubAllEnvs();send.mockReset()});
const request=(review:string,website="")=>POST(new Request("https://thamra.ge/api/nano-review",{method:"POST",headers:{"content-type":"application/json","sec-fetch-site":"same-origin"},body:JSON.stringify({name:"QA",review,website,to:"other@example.org"})}));
it("contains ten excerpts from full testimonials",()=>{
  expect(testimonials).toHaveLength(10);
  for(const item of testimonials){
    expect(item.highlight.length).toBeGreaterThan(10);
    expect(item.after).toBeDefined();
    expect(item.before.length+item.after.length).toBeGreaterThan(0);
  }
});
it("sends to the business only and handles failed delivery",async()=>{
  vi.stubEnv("RESEND_API_KEY","mock");
  vi.stubEnv("ORDER_EMAIL_BUSINESS","business@example.org");
  send.mockResolvedValueOnce({data:{id:"ok"}}).mockResolvedValueOnce({error:{}});
  expect((await request("sample")).status).toBe(204);
  expect(send.mock.calls[0][0]).toMatchObject({to:"business@example.org",text:"QA\n\nsample"});
  expect((await request("sample")).status).toBe(502);
  expect(send.mock.calls[0][1]).toEqual(send.mock.calls[1][1]);
});
it("rejects empty, automated and oversized submissions",async()=>{
  for(const r of [request("  "),request("sample","spam"),request("a".repeat(4001))])expect((await r).status).toBe(400);
  expect(send).not.toHaveBeenCalled();
});
