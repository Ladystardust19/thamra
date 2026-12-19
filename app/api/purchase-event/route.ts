import { NextRequest, NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { readQuiz } from "@/lib/quizAccess";
import { receipt, receiptCookie } from "@/lib/purchaseReceipt";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { purchaseId } from "@/lib/metaPurchase";

export const dynamic = "force-dynamic";
export async function GET(req: NextRequest) {
  const token = req.cookies.get(receiptCookie)?.value;
  const order = token?.split(".")[0];
  const id = req.nextUrl.searchParams.get("quiz") === "1"
    ? readQuiz(req)?.id
    : order && receipt(order) === token ? order : undefined;
  const headers = { "Cache-Control": "private, no-store" };
  const empty = (status: number) => new NextResponse(null, { status, headers });
  if (!id) return empty(204);
  const { data, error } = await getSupabaseAdmin().from("orders")
    .select("program_id,status,bog_order_id,payment_detail,currency")
    .eq("external_order_id", id).maybeSingle();
  if (error || data?.status === "pending") return empty(202);
  const detail = data?.payment_detail;
  const value = Number(detail?.paidAmount);
  if (data?.status !== "completed" || !data.bog_order_id || detail?.code !== "100" ||
      data.currency !== "GEL" || detail.paidCurrency !== "GEL" ||
      !Number.isFinite(value) || value <= 0) return empty(204);
  const eventID = purchaseId(id,data.program_id);
  if (eventID === id) {
    // Retain the original browser key so previously counted receipts stay counted.
    return NextResponse.json({ eventID, storageKey: createHash("sha256").update("Purchase:" + id).digest("hex"), value, currency: "GEL" }, { headers });
  }
  return NextResponse.json({ eventID, value, currency: "GEL" }, { headers });
}
