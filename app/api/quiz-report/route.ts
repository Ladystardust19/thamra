import { readFileSync } from "node:fs";
import { join } from "node:path";
import { NextRequest } from "next/server";
import { quizOrder, readQuiz } from "../../../lib/quizAccess";

export const dynamic = "force-dynamic";
const headers = {
  "Content-Type":"text/html; charset=utf-8", "Cache-Control":"private, no-store",
  "X-Robots-Tag":"noindex", "Content-Security-Policy":"frame-ancestors 'self'",
  "Referrer-Policy":"no-referrer",
};

function notice(message:string, retry=false) {
  return new Response(`<!doctype html><html lang="ka"><meta charset="utf-8">
    <body style="background:#faf6f3;color:#602031;font:17px/1.7 sans-serif;text-align:center;padding:10vh 6vw">
    <p>${message}</p><a href="" style="color:inherit">განახლება</a>
    <p>დახმარება · +995 598 51 11 12</p>
    ${retry ? '<script>if(Number(location.hash.slice(1))<25)setTimeout(()=>{location.hash=String(Number(location.hash.slice(1))+1);location.reload()},3000)</script>':''}</body></html>`,{headers});
}

export async function GET(req:NextRequest) {
  if (req.headers.get("sec-fetch-dest") === "document" && !req.nextUrl.searchParams.has("embedded") && !["payment","sample","preview","demo"].some(key=>req.nextUrl.searchParams.has(key))) {
    const url = req.nextUrl.clone(); url.pathname = "/quiz";
    return Response.redirect(url, 307);
  }
  const dev = process.env.NODE_ENV === "development";
  const contactPreview = (dev || process.env.VERCEL_ENV === "preview") && req.nextUrl.searchParams.get("preview") === "contact";
  const demo = dev && req.nextUrl.searchParams.get("demo")==="1";
  const returned = req.nextUrl.searchParams.get("payment");
  const paymentReturn = returned === "return" || returned === "failed";
  const ticket = paymentReturn ? readQuiz(req) : null;
  let paid = demo;
  let name: string | undefined;
  if(ticket && !demo) {
    try {
      const order = await quizOrder(ticket.id);
      if(!order) return notice("შეკვეთა ვერ მოიძებნა. ხელახლა ნუ გადაიხდი.");
      name = order.customer_name?.trim().split(/\s+/)[0];
      paid = order.status === "completed";
      if (!paid && order.status !== "failed" && returned === "return")
        return notice("ველოდებით ბანკის დასტურს. ხელახლა ნუ გადაიხდი.",true);
    } catch {return notice("გადახდის შემოწმება ვერ მოხერხდა. ხელახლა ნუ გადაიხდი.");}
  } else if(paymentReturn && !demo) return notice("შეფასება გახსენი იმავე ბრაუზერში, საიდანაც გადახდა დაიწყე.");
  let html = readFileSync(join(process.cwd(),"lib/quizTemplate.html"),"utf8");
  const flow = readFileSync(join(process.cwd(),"lib/quizFlow.js"),"utf8");
  if(!paid) {
    html = html.replace(/\/\* PAID_START \*\/[\s\S]*?\/\* PAID_END \*\//,"")
      .replace(/^\s*paid(?:Ingredient|Text):.*$/gm,"")
      .replace(/function buildExperienceBlock[\s\S]*?(?=function render\()/,"");
    if(html.includes("function renderPaidReport")) throw Error("Unexpected report template");
  }
  if(ticket && !paid) html=html.replace('<main id="app-root"', '<p class="p-3 text-center">გადახდა არ დადასტურდა. ღრმა შეფასება ჯერ არ არის ხელმისაწვდომი.</p><main id="app-root"');
  const sample = dev && req.nextUrl.searchParams.get("sample")==="free";
  const requestedProfile = req.nextUrl.searchParams.get("profile");
  const sampleProfile = sample && requestedProfile && ["shedding","thinning","postpartum","menopause","breakage","prevention"].includes(requestedProfile) ? requestedProfile : undefined;
  const access = {name,paid,dev,demo,contactPreview,sample:contactPreview || sample,sampleProfile,answers:ticket?.answers};
  return new Response(html.replace("/* QUIZ_FLOW */",()=>flow.replace("/* ACCESS */ null",()=>JSON.stringify(access).replaceAll("<","\\u003c"))),{headers});
}