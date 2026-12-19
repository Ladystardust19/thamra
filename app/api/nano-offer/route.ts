import { NextRequest, NextResponse } from "next/server";
import { nanoCookie, offerAge, signOffer, lifetime } from "@/lib/nanoOffer";
import { NANO_WAIT_MS } from "@/lib/products";

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  const page = req.headers.get("referer")?.split(/[?#]/)[0];
  if (!origin || origin !== (req.headers.get("x-forwarded-proto") ?? req.nextUrl.protocol.slice(0, -1)) + "://" + req.headers.get("host") ||
      page !== origin + "/product/nano-collagen") return new NextResponse(null, { status: 403 });

  const existing = req.cookies.get(nanoCookie)?.value;
  if (existing && offerAge(existing, "active") !== null) {
    return NextResponse.json({ active: true, expiresAt: Number(existing.split(".")[0]) + lifetime * 1000 });
  }
  if (!req.nextUrl.searchParams.has("claim")) {
    return NextResponse.json({ start: signOffer("start") });
  }
  const age = offerAge(await req.text(), "start");
  if (age === null || age < NANO_WAIT_MS) return new NextResponse(null, { status: 403 });

  const issuedAt = Date.now();
  const response = NextResponse.json({ active: true, expiresAt: issuedAt + lifetime * 1000 });
  response.cookies.set(nanoCookie, signOffer("active", issuedAt), {
    httpOnly: true, secure: origin.startsWith("https:"), sameSite: "lax", path: "/", maxAge: lifetime,
  });
  return response;
}
