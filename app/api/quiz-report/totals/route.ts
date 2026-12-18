import {getSupabaseAdmin} from "@/lib/supabaseAdmin";
import {addVotes,totalsId,validVotes} from "@/lib/quizTotals";

export async function POST(req:Request){
  if(req.headers.get("sec-fetch-site")!=="same-origin" ||
     req.headers.get("content-type")!=="application/json")return new Response(null,{status:400});
  const votes=await req.json().catch(()=>null);
  if(!validVotes(votes))return new Response(null,{status:400});
  if(process.env.VERCEL_ENV!=="production")return new Response(null,{status:204});
  const db=getSupabaseAdmin();
  // Compare and swap on the total so concurrent submissions never overwrite each other.
  const type="quiz_totals_v1";
  for(let retry=0;retry<8;retry++){
    const {data,error}=await db.from("quiz_events").select("meta,question_index")
      .eq("id",totalsId).eq("event_type",type).maybeSingle();
    if(error)break;
    const meta=addVotes(data?.meta,votes);
    if(!data){
      const first=await db.from("quiz_events").insert({id:totalsId,session_id:totalsId,
        event_type:type,question_index:1,meta,created_at:new Date().toISOString().slice(0,10)+"T00:00:00Z"});
      if(!first.error)return new Response(null,{status:204});
      if(first.error.code==="23505")continue;
      break;
    }
    const result=await db.from("quiz_events").update({meta,question_index:data.question_index+1})
      .eq("id",totalsId).eq("event_type",type).eq("question_index",data.question_index)
      .select("id").maybeSingle();
    if(result.error)break;
    if(result.data)return new Response(null,{status:204});
  }
  return new Response(null,{status:503});
}
