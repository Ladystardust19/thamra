import {it,expect,vi,afterEach} from "vitest";
import {sendPurchase} from "./metaPurchase";
import {getSupabaseAdmin} from "./supabaseAdmin";
vi.mock("./supabaseAdmin",()=>({getSupabaseAdmin:vi.fn()}));
afterEach(()=>{vi.unstubAllGlobals();vi.unstubAllEnvs()});
it("claims once and saves only a confirmed Meta receipt",async()=>{
  vi.stubEnv("VERCEL_ENV","production");
  vi.stubEnv("META_CAPI_ACCESS_TOKEN","mock");
  const post=vi.fn().mockResolvedValueOnce(Response.json({events_received:0}))
    .mockResolvedValueOnce(Response.json({events_received:1,fbtrace_id:"receipt"}));
  vi.stubGlobal("fetch",post);
  const row={program_id:"nano-collagen-3m",updated_at:new Date().toISOString(),currency:"GEL",
    status:"pending",bog_order_id:"bank",customer_phone:"private",payment_detail:{code:"100",paidCurrency:"GEL",paidAmount:"258"}};
  const query={from:()=>query,select:()=>query,eq:()=>query,is:()=>query,
    update:(patch:object)=>{Object.assign(row,patch);return query},maybeSingle:async()=>({data:row})};
  vi.mocked(getSupabaseAdmin).mockReturnValue(query as unknown as ReturnType<typeof getSupabaseAdmin>);
  expect((await sendPurchase("ord-test")).state).toBe("unverified");
  expect(post).not.toHaveBeenCalled();
  row.status="completed";
  expect((await sendPurchase("ord-test")).state).toBe("failed");
  expect((await sendPurchase("ord-test")).state).toBe("accepted");
  expect((await sendPurchase("ord-test")).trace).toBe("receipt");
  expect(post).toHaveBeenCalledTimes(2);
  const body=post.mock.calls[1][1].body;
  expect(body).not.toContain("private");
  expect(JSON.parse(body).data[0]).toMatchObject({event_name:"Purchase",event_id:"ord-test",custom_data:{value:258,currency:"GEL"}});
});
