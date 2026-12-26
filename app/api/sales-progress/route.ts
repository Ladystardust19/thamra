import { quizAttribution } from "@/lib/quizAttribution";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { validRecommendationId } from "@/lib/quizRecommendation";

export async function POST(req: Request) {
  if (req.headers.get("sec-fetch-site") !== "same-origin" || req.headers.get("content-type") !== "application/json") return new Response(null,{status:400});
  const {run,stage,referralId,attribution,plan}=await req.json().catch(()=>null) ?? {};
  if (!validRecommendationId(run)) return new Response(null,{status:400});
  // First-party checkout detail only: do not accept contact information, quiz
  // answers, arbitrary text, referrers, or advertising identifiers here.
  const checkoutStages = ["checkout_form_opened","checkout_form_started","checkout_plan_selected","checkout_payment_courier","checkout_payment_online","checkout_name_completed","checkout_phone_completed","checkout_city_completed","checkout_address_completed","checkout_terms_accepted","checkout_form_ready","checkout_validation_missing","checkout_submit","checkout_submit_courier","checkout_submit_online","checkout_order_accepted","checkout_online_redirect","checkout_error_price","checkout_error_server","checkout_error_connection"];
  if (checkoutStages.includes(stage)) {
    if (!["nano-collagen","nano-collagen-3m"].includes(plan)) return new Response(null,{status:400});
    if (process.env.VERCEL_ENV==="production") {
      const {error}=await getSupabaseAdmin().from("quiz_events").insert({session_id:run,event_type:"checkout_step_v1",screen:stage,meta:{plan}});
      if(error) return new Response(null,{status:503});
    }
    return new Response(null,{status:204});
  }
  if (!["nano_view","nano_checkout","nano_payment"].includes(stage)) return new Response(null,{status:400});
  if (process.env.VERCEL_ENV==="production") {
    const {error}=await getSupabaseAdmin().from("quiz_events").insert({session_id:run,event_type:"sales_funnel_v1",screen:stage,attribution:quizAttribution(attribution),meta:validRecommendationId(referralId)?{recommendationId:referralId}:{}});
    if(error) return new Response(null,{status:503});
  }
  return new Response(null,{status:204});
}
