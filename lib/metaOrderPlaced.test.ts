import { afterEach, expect, it, vi } from "vitest";
import { buildOrderPlaced, checkoutSource, sendOrderPlaced } from "./metaOrderPlaced";

const input = {id:"ord-synthetic", consent:true, quizRelated:false, checkoutSource:"https://thamra.ge/checkout",
  eventTime:1798250000, fbc:"fb.1.1798250000000.synthetic", userAgent:"Synthetic browser"};
function enable() {
  vi.stubEnv("VERCEL_ENV","production");
  vi.stubEnv("META_ORDER_PLACED_ENABLED","1");
  vi.stubEnv("META_CAPI_ACCESS_TOKEN","mock");
}
afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals()});

it("does not create events without the feature flag, consent, direct checkout, or click data",()=>{
  enable();
  vi.stubEnv("META_ORDER_PLACED_ENABLED","0");
  expect(buildOrderPlaced(input)).toBeNull();
  enable();
  expect(buildOrderPlaced({...input,consent:false})).toBeNull();
  expect(buildOrderPlaced({...input,quizRelated:true})).toBeNull();
  expect(buildOrderPlaced({...input,checkoutSource:"https://thamra.ge/quiz"})).toBeNull();
  expect(buildOrderPlaced({...input,fbc:undefined})).toBeNull();
  vi.stubEnv("VERCEL_ENV","preview");
  expect(buildOrderPlaced(input)).toBeNull();
});
it("only sends a minimal, stable, non-purchase event and records confirmed acceptance",async()=>{
  enable();
  const event=buildOrderPlaced(input)!;
  expect(event).toEqual({
    event_name:"OrderPlaced",event_id:expect.stringMatching(/^[a-f0-9]{64}$/),event_time:input.eventTime,
    action_source:"website",event_source_url:"https://thamra.ge/checkout",
    user_data:{fbc:input.fbc,client_user_agent:input.userAgent},
  });
  const post=vi.fn().mockResolvedValue(Response.json({events_received:1}));
  vi.stubGlobal("fetch",post);
  expect((await sendOrderPlaced(event)).state).toBe("accepted");
  expect(JSON.parse(post.mock.calls[0][1].body)).toEqual({data:[event]});
});
it("rejects untrusted sources and strips checkout query",()=>{
  expect(checkoutSource("https://thamra.ge/checkout?plan=secret","https://thamra.ge")).toBe("https://thamra.ge/checkout");
  expect(checkoutSource("https://evil.example/checkout","https://evil.example")).toBeUndefined();
  expect(checkoutSource("https://thamra.ge/checkout","https://evil.example")).toBeUndefined();
});
it("does not report an ambiguous response as accepted",async()=>{
  enable();
  vi.stubGlobal("fetch",vi.fn().mockResolvedValue(Response.json({events_received:0})));
  expect((await sendOrderPlaced(buildOrderPlaced(input)!)).state).toBe("failed");
});
