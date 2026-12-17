import { stages } from "@/lib/quizProgress";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: Request) {
  const invalid = () => new Response(null,{status:400});
  if (req.headers.get("sec-fetch-site") !== "same-origin" ||
      req.headers.get("content-type") !== "application/json") return invalid();
  const {run,stage,seq} = await req.json().catch(()=>null) ?? {};
  if (typeof run !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(run) ||
      typeof stage !== "string" || !Object.hasOwn(stages,stage) ||
      !Number.isSafeInteger(seq) || seq < 1 || seq > 1000) return invalid();
  if (process.env.VERCEL_ENV === "production") {
    const {error} = await getSupabaseAdmin().from("quiz_events").insert({
      session_id:run, event_type:"report_progress", screen:stage, question_index:seq
    });
    if (error) return new Response(null,{status:503});
    if (stage === "consult") console.info("quiz_consult_view_saved");
  }
  return new Response(null,{status:204});
}
