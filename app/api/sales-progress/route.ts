import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { validRecommendationId } from "@/lib/quizRecommendation";

export async function POST(req: Request) {
  if (req.headers.get("sec-fetch-site") !== "same-origin" || req.headers.get("content-type") !== "application/json") return new Response(null,{status:400});
  const {run,stage,referralId,visit,action,plan,price,field,elapsed,seq}=await req.json().catch(()=>null) ?? {};
  if (!validRecommendationId(run)) return new Response(null,{status:400});
  if (stage==="checkout_detail") {
    const actions=["open","plan_change","field_focus","field_filled","field_cleared","terms_checked","terms_unchecked","submit","payment_error","payment_redirect","heartbeat","hidden","back"];
    const plans=["nano-collagen","nano-collagen-3m","nano-collagen-197"];
    const fields=["name","phone","email","city","address"];
    if(!validRecommendationId(visit)||!actions.includes(action)||!plans.includes(plan)||typeof price!=="number"||!Number.isFinite(price)||price<0||price>1000||!Number.isInteger(seq)||seq<1||seq>10000||!Number.isInteger(elapsed)||elapsed<0||elapsed>86400000||(["field_focus","field_filled","field_cleared"].includes(action)&&!fields.includes(field))) return new Response(null,{status:400});
    if(process.env.VERCEL_ENV==="production"){
      const {error}=await getSupabaseAdmin().from("quiz_events").insert({session_id:run,event_type:"checkout_detail_v1",screen:action,meta:{visit,plan,price,elapsed,seq,...(fields.includes(field)?{field}:{}),...(validRecommendationId(referralId)?{recommendationId:referralId}:{})}});
      if(error)return new Response(null,{status:503});
    }
    return new Response(null,{status:204});
  }
  if (!["nano_view","nano_checkout","nano_payment"].includes(stage)) return new Response(null,{status:400});
  if (process.env.VERCEL_ENV==="production") {
    const {error}=await getSupabaseAdmin().from("quiz_events").insert({session_id:run,event_type:"sales_funnel_v1",screen:stage,meta:validRecommendationId(referralId)?{recommendationId:referralId}:{}});
    if(error) return new Response(null,{status:503});
  }
  return new Response(null,{status:204});
}
