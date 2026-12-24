import { quizAttribution } from "@/lib/quizAttribution";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { validRecommendationId } from "@/lib/quizRecommendation";

export async function POST(req: Request) {
  if (req.headers.get("sec-fetch-site") !== "same-origin" || req.headers.get("content-type") !== "application/json") return new Response(null,{status:400});
  const {run,stage,referralId,attribution}=await req.json().catch(()=>null) ?? {};
  if (!validRecommendationId(run) || !["nano_view","nano_checkout","nano_payment"].includes(stage)) return new Response(null,{status:400});
  if (process.env.VERCEL_ENV==="production") {
    const {error}=await getSupabaseAdmin().from("quiz_events").insert({session_id:run,event_type:"sales_funnel_v1",screen:stage,attribution:quizAttribution(attribution),meta:validRecommendationId(referralId)?{recommendationId:referralId}:{}});
    if(error) return new Response(null,{status:503});
  }
  return new Response(null,{status:204});
}
