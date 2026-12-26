import { nanoSections, nanoVisitEvent, validBenefitsTracking } from "@/lib/nanoVisits";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: Request) {
  const invalid = () => new Response(null, {status: 400});
  if (req.headers.get("sec-fetch-site") !== "same-origin" ||
      req.headers.get("content-type") !== "application/json") return invalid();
  const raw = await req.text();
  if (raw.length > 2048) return invalid();
  const body = (() => { try { return JSON.parse(raw); } catch { return null; } })();
  const {run, startedAt, seq, ms, section, reached, ended, benefits, priceSeen} = body ?? {};
  const validSection = (value: unknown) => typeof value === "string" && Object.hasOwn(nanoSections, value);
  if (typeof run !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(run) ||
      !Number.isSafeInteger(startedAt) || startedAt > Date.now() + 60000 || startedAt < Date.now() - 86400000 * 7 ||
      !Number.isSafeInteger(seq) || seq < 1 || seq > 100000 ||
      !Number.isSafeInteger(ms) || ms < 0 || ms > 86400000 * 7 ||
      !validSection(section) || !Array.isArray(reached) || reached.length > Object.keys(nanoSections).length ||
      !reached.every(validSection) || typeof ended !== "boolean" || (benefits !== undefined && !validBenefitsTracking(benefits)) ||
      (priceSeen !== undefined && typeof priceSeen !== "boolean")) return invalid();
  if (process.env.VERCEL_ENV === "production") {
    const {error} = await getSupabaseAdmin().from("quiz_events").insert({
      session_id: run, event_type: nanoVisitEvent, screen: section,
      question_index: seq, prev_duration_ms: ms, meta: {startedAt, reached, ended, ...(typeof priceSeen === "boolean" ? {priceSeen} : {}), ...(validBenefitsTracking(benefits) ? {benefits:{headingSeen:benefits.headingSeen,contentSeen:benefits.contentSeen,clicked:benefits.clicked,opened:benefits.opened}} : {})},
    });
    if (error) return new Response(null, {status: 503});
  }
  return new Response(null, {status: 204});
}
