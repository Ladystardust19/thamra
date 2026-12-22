import { afterEach, it, expect, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "../app/api/quiz-report/route";
import { quizCookie, sealQuiz, readQuiz } from "./quizAccess";

const row = vi.hoisted(() => vi.fn());
vi.mock("./supabaseAdmin", () => ({
  getSupabaseAdmin: () => ({
    from: () => ({select(){return this}, eq(){return this}, maybeSingle:row})
  })
}));
const answers = Array.from({length:15},()=>[0]);
function request(ticket="") {
  return new NextRequest("https://thamra.ge/api/quiz-report?demo=1&payment=return",{
    headers:{cookie:quizCookie+"="+ticket}
  });
}
afterEach(()=>{vi.unstubAllEnvs();vi.restoreAllMocks()});
it("rejects a forged or missing ticket even on the return URL",async()=>{
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","test-only");
  const token = sealQuiz("quiz-order",answers);
  expect(readQuiz(request(token))?.answers).toEqual(answers);
  expect(readQuiz(request("broken"+token))).toBeNull();
  expect(await (await GET(request())).text()).not.toContain("function renderPaidReport");
});
it.each(["pending","failed","completed"])("gates the full template on verified order status %s",async status=>{
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","test-only");
  row.mockResolvedValue({data:{status,bog_order_id:"bank-order"}});
  const html=await (await GET(request(sealQuiz("quiz-order",answers)))).text();
  expect(html.includes("function renderPaidReport")).toBe(status==="completed");
  expect(html.includes("paidIngredient")).toBe(status==="completed");
  if(status!=="pending") new Function(html.split("<script>")[1].split("</script>")[0]);
});
it("keeps the initial assessment public and the detailed report private",async()=>{
  const html=await (await GET(new NextRequest("https://thamra.ge/api/quiz-report?demo=1"))).text();
  expect(html).toContain("თამრას თმის კონსულტანტის რეკომენდაცია");
  expect(html).toContain("/product/nano-collagen?utm_source=quiz");
  expect(html).not.toContain("დაჯავშნე 45 წუთიანი ვიდეო კონსულტაცია · 90 ₾");
  expect(html).not.toContain("function renderPaidReport");
  expect(html).not.toContain("paidText");
});

it.each(["", "?utm_source=facebook", "?payment=other"])("starts fresh despite a saved ticket on entry %s",async query=>{
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","test-only");
  row.mockClear();
  const req=new NextRequest("https://thamra.ge/api/quiz-report"+query,{
    headers:{cookie:quizCookie+"="+sealQuiz("quiz-order",answers)}
  });
  const html=await (await GET(req)).text();
  expect(row).not.toHaveBeenCalled();
  expect(html).toContain("function renderWelcome");
  expect(html).not.toContain(JSON.stringify(answers));
  expect(html).not.toContain("გადახდა არ დადასტურდა");
  expect(html).not.toContain("function renderPaidReport");
});
it("retains the payment notice on an actual failed return",async()=>{
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","test-only");
  row.mockResolvedValue({data:{status:"failed",bog_order_id:"bank-order"}});
  const req=new NextRequest("https://thamra.ge/api/quiz-report?payment=failed",{
    headers:{cookie:quizCookie+"="+sealQuiz("quiz-order",answers)}
  });
  const html=await (await GET(req)).text();
  expect(html).toContain("გადახდა არ დადასტურდა");
  expect(html).toContain(JSON.stringify(answers));
  expect(html).not.toContain("function renderPaidReport");
});
