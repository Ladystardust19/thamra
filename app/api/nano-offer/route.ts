import { NextRequest, NextResponse } from "next/server";
import { nanoCookie, offerAge, signOffer, lifetime } from "@/lib/nanoOffer";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { NANO_WAIT_MS } from "@/lib/products";

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const page = req.headers.get("referer")?.split(/[?#]/)[0];
  if (!origin || origin !== (req.headers.get("x-forwarded-proto") ?? req.nextUrl.protocol.slice(0, -1)) + "://" + req.headers.get("host") ||
      (page !== origin + "/product/nano-collagen" && page !== origin + "/quiz")) return new NextResponse(null, { status: 403 });

  const existing = req.cookies.get(nanoCookie)?.value;
  if (existing && offerAge(existing, "active") !== null) {
    return NextResponse.json({ active: true, expiresAt: Number(existing.split(".")[0]) + lifetime * 1000 });
  }
  if (!req.nextUrl.searchParams.has("claim")) {
    return NextResponse.json({ start: signOffer("start") });
  }
  const body = await req.json().catch(() => null);
  const age = offerAge(typeof body?.start === "string" ? body.start : undefined, "start");
  if (age === null || age < NANO_WAIT_MS) return new NextResponse(null, { status: 403 });

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim().replace(/[ ()-]/g, "") : "";
  if (!name || name.length > 100 || !/^\+?\d{8,15}$/.test(phone)) {
    return NextResponse.json({ error: "invalid_contact" }, { status: 400 });
  }
  const storage = getSupabaseAdmin().storage;
  const bucket = "nano-offer-contacts";
  let issuedAt = Date.now();
  const key = body.start.split(".")[1] + ".json";
  const save = () => storage.from(bucket).upload(key,
    JSON.stringify({ name, phone, claimedAt: new Date(issuedAt).toISOString() }),
    { contentType: "application/json", upsert: false });
  let { error } = await save();
  if (error && /bucket not found/i.test(error.message)) {
    await storage.createBucket(bucket, { public: false });
    ({ error } = await save());
  }
  if (error && /already exists|duplicate/i.test(error.message)) {
    const { data } = await storage.from(bucket).download(key);
    if (data) {
      const saved = JSON.parse(await data.text());
      issuedAt = Date.parse(saved.claimedAt);
      if (!(issuedAt + lifetime * 1000 > Date.now())) return new NextResponse(null, { status: 403 });
      error = null;
    }
  }
  if (error) return NextResponse.json({ error: "save_failed" }, { status: 503 });
  const response = NextResponse.json({ active: true, expiresAt: issuedAt + lifetime * 1000 });
  response.cookies.set(nanoCookie, signOffer("active", issuedAt), {
    httpOnly: true, secure: origin.startsWith("https:"), sameSite: "lax", path: "/", maxAge: Math.ceil((issuedAt + lifetime * 1000 - Date.now()) / 1000),
  });
  return response;
}