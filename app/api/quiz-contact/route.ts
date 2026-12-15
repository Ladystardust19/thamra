import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export async function POST(req: NextRequest) {
  const fail = (status: number) => NextResponse.json({ ok: false }, { status });
  if (req.headers.get("sec-fetch-site") === "cross-site" ||
      req.headers.get("content-type")?.split(";")[0] !== "application/json") return fail(403);
  if (Number(req.headers.get("content-length")) > 2048) return fail(413);
  const body = await req.json().catch(() => null);
  if (typeof body?.email !== "string" || typeof body?.phone !== "string") return fail(400);
  const email = body.email.trim();
  const phone = body.phone.replace(/[\s()-]/g, "").replace(/^\+?995/, "");
  if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email) ||
      !/^5[0-9]{8}$/.test(phone)) return fail(400);

  const submittedAt = new Date().toISOString();
  const optedIn = body.newsletter === true;
  try {
    const { error } = await getSupabaseAdmin().from("quiz_leads").insert({
      name: "თმის ტესტი · ზარი არ მოუთხოვია",
      phone: "+995" + phone,
      email,
      answers: {
        source: "free-quiz-contact",
        newsletterOptIn: optedIn,
        ...(optedIn ? { newsletterOptInAt: submittedAt, newsletterConsentText: "მსურს ელფოსტით მივიღო THAMRA-ს რჩევები და შეთავაზებები." } : {}),
      },
      session_id: crypto.randomUUID(),
      submitted_at: submittedAt,
    });
    if (error) return fail(503);
    return NextResponse.json({ ok: true });
  } catch {
    return fail(503);
  }
}
