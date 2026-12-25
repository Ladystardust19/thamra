import { quizAttribution } from "@/lib/quizAttribution";
import { NextRequest, NextResponse } from "next/server";
import { verifyBogSignature } from "@/lib/bog";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { sendOrderEmails } from "@/lib/email";
import { sendPurchase } from "@/lib/metaPurchase";

export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

// BOG posts payment status here (server-to-server). We MUST verify the
// Callback-Signature against the raw body, update the matching order, then
// return 200 so BOG stops retrying.
export async function POST(req: NextRequest) {
  const raw = await req.text();
  const signature = req.headers.get("callback-signature");
  const valid = verifyBogSignature(raw, signature);

  let parsed: { body?: Record<string, unknown> } | null = null;
  try {
    parsed = JSON.parse(raw);
  } catch {
    // leave null
  }

  const body = (parsed?.body ?? {}) as {
    order_id?: string;
    external_order_id?: string;
    order_status?: { key?: string; value?: string };
    purchase_units?: {transfer_amount?: number | string; currency?: string; currency_code?: string};
    payment_detail?: { code?: string };
  };
  const externalOrderId = body.external_order_id;
  const statusKey = body.order_status?.key;
  const paymentCode = body.payment_detail?.code;

  console.log(
    `[BOG callback] signatureValid=${valid} order_id=${body.order_id ?? "?"} ` +
      `external=${externalOrderId ?? "?"} status=${statusKey ?? "?"} code=${paymentCode ?? "?"}`
  );

  if (!valid) {
    console.warn("[BOG callback] INVALID signature — ignoring");
    // 200 avoids a retry storm; the log records the reject.
    return NextResponse.json({ ok: false, reason: "invalid signature" }, { status: 200 });
  }

  // Reconcile the matching order row by external_order_id.
  if (externalOrderId) {
    if (statusKey === "processing" || statusKey === "created") return NextResponse.json({ok:true});
    if (statusKey === "completed" && paymentCode !== "100") return NextResponse.json({ok:false},{status:400});
    const status = statusKey === "completed" ? "completed" : "failed";
    try {
      const admin = getSupabaseAdmin();
      const {data: prior,error: readError} = await admin.from("orders")
        .select("payment_detail,bog_order_id,status").eq("external_order_id",externalOrderId).maybeSingle();
      if (readError || !prior?.bog_order_id) return NextResponse.json({ok:false},{status:503});
      if (prior.bog_order_id !== body.order_id) return NextResponse.json({ok:false},{status:400});
      const track = async () => {
        try { await sendPurchase(externalOrderId); }
        catch { console.error("[Meta Purchase] persistence failed"); }
      };
      if (prior.status === "completed") {
        if (status === "completed") await track();
        return NextResponse.json({ok:true});
      }
      let attribution = quizAttribution(prior.payment_detail?.attribution);
      if (externalOrderId.startsWith("quiz-")) {
        const {data: expected, error: lookup} = await admin.from("orders")
          .select("bog_order_id,payment_detail").eq("external_order_id", externalOrderId)
          .eq("program_id","quiz-report-90").eq("amount",90).eq("currency","GEL").maybeSingle();
        if (lookup || !expected?.bog_order_id) return NextResponse.json({ok:false},{status:503});
        if (statusKey === "processing" || statusKey === "created") return NextResponse.json({ok:true});
        attribution = quizAttribution(expected.payment_detail?.attribution);
        const units = body.purchase_units;
        if ((units?.transfer_amount != null && Number(units.transfer_amount) !== 90) ||
            (units?.currency && units.currency !== "GEL") || body.order_id !== expected.bog_order_id || (status === "completed" && paymentCode !== "100")) {
          return NextResponse.json({ok:false},{status:400});
        }
      }
      const detail = status === "completed" && body.purchase_units
        ? { ...body.payment_detail, paidAmount: body.purchase_units.transfer_amount,
            paidCurrency: body.purchase_units.currency_code ?? body.purchase_units.currency }
        : body.payment_detail ?? null;
      const { error, data: changed } = await admin
        .from("orders")
        .update({
          status,
          bog_order_id: body.order_id ?? null,
          payment_detail: { ...detail, ...(attribution ? {attribution} : {}), metaBrowser:prior.payment_detail?.metaBrowser, ...(prior.payment_detail?.metaConsent === true ? {metaConsent:true} : {}), ...(prior.payment_detail?.salesRun ? {salesRun:prior.payment_detail.salesRun} : {}), ...(prior.payment_detail?.quizRecommendationId ? {quizRecommendationId:prior.payment_detail.quizRecommendationId} : {}) },
          updated_at: new Date().toISOString(),
        })
        .eq("external_order_id", externalOrderId).eq("status",prior.status).select("id").maybeSingle();
      if (error || !changed) return NextResponse.json({ok:false},{status:503});

      // Consultation slot: confirm it on success, free it on failure. No-op for
      // physical orders (they hold no booking).
      let slotStart: string | null = null;
      try {
        const { data: booking } = await admin
          .from("consultation_bookings")
          .update({
            status: status === "completed" ? "booked" : "released",
            updated_at: new Date().toISOString(),
          })
          .eq("external_order_id", externalOrderId)
          .select("slot_start")
          .maybeSingle();
        slotStart = booking?.slot_start ?? null;
      } catch (e) {
        console.error("[BOG callback] booking update threw:", e);
      }

      // Send the confirmation email exactly once, even if BOG retries this
      // callback. Atomically claim the row by flipping confirmation_email_sent
      // false→true; only the winning update returns a row, and only it sends.
      if (status === "completed") {
        const { data: claimed, error: claimErr } = await admin
          .from("orders")
          .update({ confirmation_email_sent: true })
          .eq("external_order_id", externalOrderId)
          .eq("status", "completed")
          .eq("confirmation_email_sent", false)
          .select(
            "external_order_id, program_id, program_name, amount, currency, customer_name, customer_phone, customer_email, city, address"
          )
          .maybeSingle();
        if (claimErr) console.error("[BOG callback] email claim failed:", claimErr);
        await Promise.all([track(), claimed ? sendOrderEmails({ ...claimed, slot_start: slotStart }) : null]);
      }
    } catch (e) {
      console.error("[BOG callback] order update threw:", e);
    }
  }

  return NextResponse.json({ ok: true });
}