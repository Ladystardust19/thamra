import {profileFrom,sealProfile} from "@/lib/quizProfile";
import { quizAttribution } from "@/lib/quizAttribution";
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: NextRequest) {
  const invalid = () => new NextResponse(null, { status: 400 });
  if (req.headers.get("sec-fetch-site") === "cross-site" ||
      !req.headers.get("content-type")?.startsWith("application/json")) return invalid();
  const body = await req.json().catch(() => null);
  if (typeof body?.phone !== "string" || typeof body.id !== "string" ||
      !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(body.id) ||
      (body.email != null && typeof body.email !== "string")) return invalid();
  const phone = body.phone.replace(/[\s()-]/g, "").replace(/^\+?995/, "");
  const email = body.email?.trim() || null;
  if (!/^5[0-9]{8}$/.test(phone) ||
      (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))) return invalid();

  const profile=profileFrom(body);
  if (!profile) return invalid();
  if (process.env.VERCEL_ENV === "production") {
    const { error } = await getSupabaseAdmin().from("quiz_leads").upsert({
      id: body.id, name: "", phone: "+995" + phone, email, answers: profile.name || profile.details ? {profileV1:sealProfile(body.id,profile)} : {},
      session_id: body.id, attribution: quizAttribution(body.attribution),
      submitted_at: new Date().toISOString(),
    }, { onConflict: "id", ignoreDuplicates: true });
    if (error) return new NextResponse(null, { status: 503 });
  }
  return NextResponse.json({ saved: true });
}
