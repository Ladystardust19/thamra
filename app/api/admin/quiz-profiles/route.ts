import {getSupabaseAdmin} from "@/lib/supabaseAdmin";
import {openProfile,uuid,type Summary} from "@/lib/quizProfile";

export async function POST(req:Request){
  const token=req.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
  if(!token) return new Response(null,{status:401});
  const db=getSupabaseAdmin();
  const {data:{user}}=await db.auth.getUser(token);
  if(!user?.email_confirmed_at||user.email!=="nino.jakeli270@gmail.com") return new Response(null,{status:403});
  const ids=await req.json().catch(()=>null);
  if(!Array.isArray(ids)||!ids.length||ids.length>60||!ids.every(id=>typeof id==="string"&&uuid.test(id)))
    return new Response(null,{status:400});
  const [leads,orders]=await Promise.all([
    db.from("quiz_leads").select("id,answers").in("id",ids),
    db.from("orders").select("external_order_id,session_id,status").eq("program_id","quiz-report-90").in("session_id",ids)
  ]);
  if(leads.error||orders.error) return new Response(null,{status:503});
  const profiles:Record<string,Summary>={};
  const runs:string[]=[];
  for(const l of leads.data){
    if(!l.answers?.profileV1) continue;
    try {
      const p=openProfile(l.id,l.answers.profileV1);
      if(p.details) runs.push(p.details.run);
      profiles[l.id]={...p,viewed:null,checkout:false,booked:false};
    } catch {continue}
  }
  const paid=orders.data.filter(o=>o.status==="completed").map(o=>o.external_order_id);
  const views=runs.length?await db.from("quiz_events").select("session_id,screen").eq("event_type","report_progress")
    .in("screen",["consult","checkout"]).in("session_id",runs):{data:[],error:null};
  const booked=paid.length?await db.from("consultation_bookings").select("external_order_id").eq("status","booked")
    .in("external_order_id",paid):{data:[],error:null};
  if(views.error||booked.error) return new Response(null,{status:503});
  for(const [id,p] of Object.entries(profiles)){
    if(!p.details) continue;
    const actions=views.data.filter(v=>v.session_id===p.details?.run);
    p.viewed=actions.some(v=>v.screen==="consult");
    const own=orders.data.filter(o=>o.session_id===id);
    p.checkout=own.length>0||actions.some(v=>v.screen==="checkout");
    p.booked=own.some(o=>booked.data.some(b=>b.external_order_id===o.external_order_id));
  }
  return Response.json(profiles,{headers:{"Cache-Control":"private, no-store"}});
}
