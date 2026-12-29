import { NextRequest, NextResponse } from "next/server";
import { orderPlacedConsentCookie, orderPlacedConsentValue, orderPlacedEnabled } from "@/lib/metaOrderPlaced";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };
const validOrigin = (req: NextRequest) => {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  return ["thamra.ge", "www.thamra.ge"].includes(host ?? "") && origin === "https://" + host;
};
export function GET(req: NextRequest) {
  return NextResponse.json({
    available: orderPlacedEnabled(),
    enabled: req.cookies.get(orderPlacedConsentCookie)?.value === orderPlacedConsentValue,
  }, { headers });
}
export async function POST(req: NextRequest) {
  if (!validOrigin(req)) return NextResponse.json({error:"forbidden"}, {status:403,headers});
  const body = await req.json().catch(() => null);
  if (typeof body?.enabled !== "boolean") return NextResponse.json({error:"invalid preference"}, {status:400,headers});
  if (body.enabled && !orderPlacedEnabled()) return NextResponse.json({error:"not available"}, {status:409,headers});
  const res = NextResponse.json({enabled:body.enabled}, {headers});
  res.cookies.set(orderPlacedConsentCookie, body.enabled ? orderPlacedConsentValue : "declined-v1", {
    httpOnly:true, secure:true, sameSite:"lax", path:"/", maxAge:90*86400,
  });
  return res;
}
