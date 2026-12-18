import { Resend } from "resend";
import { createHash } from "node:crypto";

export async function POST(req:Request){
  const fail=(status:number)=>new Response(null,{status});
  if(req.headers.get("sec-fetch-site")!=="same-origin"||
    req.headers.get("content-type")!=="application/json")return fail(403);
  if(Number(req.headers.get("content-length"))>20000)return fail(413);
  const input=await req.json().catch(()=>null);
  if(input?.website||typeof input?.name!=="string"||typeof input.review!=="string")return fail(400);
  const name=input.name.trim(),review=input.review.trim();
  if(!name||name.length>60||/[\r\n]/.test(name)||!review||review.length>4000)return fail(400);
  const key=process.env.RESEND_API_KEY;
  if(!key)return fail(503);
  const idempotencyKey="review-"+createHash("sha256").update(JSON.stringify([name,review])).digest("hex");
  try {
    const {data,error}=await new Resend(key).emails.send({
      from:process.env.ORDER_EMAIL_FROM||"Thamra <orders@thamra.ge>",
      to:process.env.ORDER_EMAIL_BUSINESS||"infothamra@gmail.com",
      subject:"THAMRA · Nano Collagen · ახალი შეფასება",
      text:name+"\n\n"+review
    },{idempotencyKey});
    if(error||!data?.id)return fail(502);
    return fail(204);
  }catch{return fail(502)}
}
