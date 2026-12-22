import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { recommendationCohort, recommendationMetrics, type RecommendationEvent, type RecommendationSale } from "@/lib/quizRecommendation";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const token=req.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return new Response(null,{status:401});
  const db=getSupabaseAdmin();
  const {data:{user}}=await db.auth.getUser(token);
  if(!user?.email_confirmed_at || user.email!=="nino.jakeli270@gmail.com") return new Response(null,{status:403});
  const query=new URL(req.url).searchParams;
  const from=Date.parse(query.get("from") ?? "");
  const to=Date.parse(query.get("to") ?? "");
  if (!Number.isFinite(from) || !Number.isFinite(to) || from>to) return new Response(null,{status:400});

  try {
    const events: RecommendationEvent[]=[];
    const pageSize=1000;
    // A cohort is based on the first recommendation impression, with downstream
    // arrivals and paid orders to date, even if a visitor buys on another day.
    for (let offset=0;;offset+=pageSize) {
      const {data,error}=await db.from("quiz_events").select("screen,created_at,meta")
        .eq("event_type","report_progress").in("screen",["product_view","product_click","product_landing"])
        .not("meta->>recommendationId","is",null)
        .order("created_at").order("id").range(offset,offset+pageSize-1);
      if(error) throw error;
      events.push(...(data ?? []));
      if(!data || data.length<pageSize) break;
    }
    const cohort=recommendationCohort(events,from,to);
    const ids=Array.from(cohort.keys());
    const sales: RecommendationSale[]=[];
    for(let i=0;i<ids.length;i+=80) {
      for(let offset=0;;offset+=pageSize) {
        const {data,error}=await db.from("orders").select("external_order_id,amount,payment_detail")
          .eq("status","completed").eq("currency","GEL")
          .in("program_id",["nano-collagen","nano-collagen-3m","nano-collagen-197"])
          .in("payment_detail->>quizRecommendationId",ids.slice(i,i+80))
          .order("external_order_id").range(offset,offset+pageSize-1);
        if(error) throw error;
        for(const order of data ?? []) {
          const id=order.payment_detail?.quizRecommendationId;
          if (typeof id === "string") sales.push({id:order.external_order_id,recommendationId:id,amount:Number(order.amount)});
        }
        if(!data || data.length<pageSize) break;
      }
    }
    return Response.json({rows:recommendationMetrics(cohort,sales)}, {headers:{"Cache-Control":"private, no-store"}});
  } catch {
    return new Response(null,{status:503});
  }
}
