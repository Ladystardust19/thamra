import {profileFrom,sealProfile} from "@/lib/quizProfile";
import { quizAttribution } from "@/lib/quizAttribution";
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: NextRequest) {
  const invalid = () => new NextResponse(null, { status: 400 });
  if (req.headers.get("sec-fetch-site") === "cross-site" ||
      !req.headers.get("content-type")?.startsWith("application/json")) return invalid();
  const body = await req.json().catch(() => null);
  if (typeof body?.email !== "string" || typeof body.id !== "string" ||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(body.id)) return invalid();
  const email = body.email.trim();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return invalid();

  if (body.phone != null && typeof body.phone !== "string") return invalid();
  const phone = (body.phone ?? "").trim();
  if (phone.length > 32) return invalid();
  const profile=profileFrom({consent:body.consent,profile:body.profile});
  if (!profile) return invalid();
  if (process.env.VERCEL_ENV === "production") {
    const { error } = await getSupabaseAdmin().from("quiz_leads").upsert({
      id: body.id, name: "", phone, email, answers: profile.details ? {profileV1:sealProfile(body.id,profile)} : {},
      session_id: body.id, attribution: quizAttribution(body.attribution),
      submitted_at: new Date().toISOString(),
    }, { onConflict: "id", ignoreDuplicates: true });
    if (error) return new NextResponse(null, { status: 503 });
  }
  return NextResponse.json({ saved: true });
}
