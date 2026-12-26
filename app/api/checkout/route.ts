import { quizAttribution } from "@/lib/quizAttribution";
import { validRecommendationId } from "@/lib/quizRecommendation";
import { NextRequest, NextResponse } from "next/server";
import { getBogToken, createBogOrder } from "@/lib/bog";
import { quizOffer, readQuiz, quizOrder, quizCookie, cookieOptions, sealQuiz, validAnswers } from "@/lib/quizAccess";
import { receipt, receiptCookie } from "@/lib/purchaseReceipt";
import { randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { buildOrderPlaced, checkoutSource, orderPlacedConsentCookie, orderPlacedConsentValue, orderPlacedEnabled, sendOrderPlaced } from "@/lib/metaOrderPlaced";
import { nanoCookie, priceForVisitor, offerAge } from "@/lib/nanoOffer";
import { getProduct, NANO_OFFER_PRICE } from "@/lib/products";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { isValidTemplateSlot } from "@/lib/consultation";

// How long a slot stays held after checkout starts, before an unpaid hold frees.
const HOLD_MINUTES = 20;

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface Customer {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  address?: string;
}

function clean(s: unknown): string {
  return typeof s === "string" ? s.trim() : "";
}

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// The orders.session_id column is uuid — only forward a well-formed id, else null,
// so a malformed value can't fail the insert.
function cleanSessionId(s: unknown): string | null {
  return typeof s === "string" && UUID_RE.test(s.trim()) ? s.trim() : null;
}

// Accept a consultation slot only if it matches a currently-offered template
// instant (so an arbitrary time can't be forced). Returns the canonical ISO.
function cleanSlot(s: unknown): string | null {
  if (typeof s !== "string") return null;
  const d = new Date(s);
  if (isNaN(d.getTime())) return null;
  const iso = d.toISOString();
  return isValidTemplateSlot(iso) ? iso : null;
}

export async function POST(req: NextRequest) {
  try {
    const host = req.headers.get("host");
    if (!host) {
      return NextResponse.json({ error: "missing host header" }, { status: 400 });
    }
    const proto = req.headers.get("x-forwarded-proto") ?? "https";
    const baseUrl = `${proto}://${host}`;

    const payload = (await req.json().catch(() => ({}))) as {
      planId?: string;
      expectedPrice?: number;
      checkoutOffer?: string;
      answers?: number[][];
      sessionId?: string;
      quizRecommendationId?: string;
      attribution?: unknown;
      salesRun?: string;
      slot?: string;
      customer?: Customer;
      metaConsent?: boolean;
      paymentMethod?: "online" | "courier";
    };

    // Price is derived from the catalog server-side — never trust a client amount.
    const quiz = payload.planId === quizOffer.id;
    if (quiz && (!validAnswers(payload.answers) || process.env.NODE_ENV !== "production" || !["thamra.ge","www.thamra.ge"].includes(host) || proto !== "https")) {
      return NextResponse.json({error: "invalid quiz checkout"}, {status:400});
    }
    const previous = quiz && readQuiz(req);
    const prior = previous ? await quizOrder(previous.id) : null;
    if (prior?.status === "completed") {
      return NextResponse.json({error:"existing quiz order"},{status:409});
    }
    const catalog = getProduct(clean(payload.planId));
    const checkoutDiscount = catalog?.id === "nano-collagen" && typeof payload.checkoutOffer === "string" && offerAge(payload.checkoutOffer, "active") !== null;
    const product = quiz ? quizOffer : catalog && (checkoutDiscount ? { ...catalog, price: NANO_OFFER_PRICE } : priceForVisitor(catalog, req.cookies.get(nanoCookie)?.value));
    if (product?.id === "nano-collagen" && payload.expectedPrice !== product.price) {
      return NextResponse.json({ error: "price_changed" }, { status: 409 });
    }
    if (!product) {
      return NextResponse.json({ error: "invalid plan" }, { status: 400 });
    }

    // Bank returns can lose the original landing URL. A new quiz has a fresh contact ID.
    const retry = quiz && !payload.sessionId ? prior : null;
    const sessionId = cleanSessionId(retry?.session_id ?? payload.sessionId);
    const attribution = quizAttribution(quiz ? retry?.payment_detail?.attribution ?? payload.attribution : payload.attribution);
    const salesRun = cleanSessionId(payload.salesRun);

    // Consultation carries a chosen time slot. If a slot was sent it must be a
    // valid template instant; a consultation with no slot is rejected so the
    // paid flow always ends up on the calendar.
    const slot = cleanSlot(payload.slot);
    if ((product.id === "consultation" || quiz) && !slot) {
      return NextResponse.json({ error: "invalid or missing slot" }, { status: 400 });
    }

    const c = payload.customer ?? {};
    const name = clean(c.name);
    const phone = clean(c.phone);
    const email = clean(c.email);
    const city = clean(c.city);
    const address = clean(c.address);

    const needsAddress = !product.service && !product.addressOnFile;
    const courier = payload.paymentMethod === "courier";
    if (courier && (quiz || !needsAddress || !["nano-collagen", "nano-collagen-3m"].includes(product.id))) return NextResponse.json({error:"invalid payment method"},{status:400});
    if (!name || !phone || (needsAddress && (!city || !address))) {
      return NextResponse.json(
        { error: "missing required fields" },
        { status: 400 }
      );
    }

    if (courier && process.env.VERCEL_ENV !== "production") return NextResponse.json({courierAccepted:true, preview:true});

    const externalOrderId = quiz ? "quiz-" + randomUUID() : `ord-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}`;

    const admin = getSupabaseAdmin();

    // Record the intended order BEFORE redirecting, so the callback can match it.
    const ticket = quiz ? sealQuiz(externalOrderId, payload.answers!) : null;
    const cookie = (key:string) => {
      const v = req.cookies.get(key)?.value;
      return v && /^fb\.\d+\.\d{10,13}\.[\w.-]{1,400}$/.test(v) ? v : undefined;
    };
    const metaConsent = payload.metaConsent === true && catalog?.productPage === "/product/nano-collagen";
    // Vercel's own forwarding header is used, not a bank callback or client-supplied IP.
    const ip = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
    const ua = req.headers.get("user-agent")?.trim();
    const metaBrowser = {
      fbp:cookie("_fbp"), fbc:cookie("_fbc"),
      ...(metaConsent && ip && isIP(ip) ? {clientIp:ip} : {}),
      ...(metaConsent && ua ? {userAgent:ua.slice(0,1024)} : {}),
    };
    const quizRecommendationId = !quiz && catalog?.productPage === "/product/nano-collagen" && validRecommendationId(payload.quizRecommendationId) ? payload.quizRecommendationId : undefined;
    const orderPlacedConsent = req.cookies.get(orderPlacedConsentCookie)?.value === orderPlacedConsentValue;
    const orderPlaced = courier ? buildOrderPlaced({
      id: externalOrderId,
      consent: orderPlacedConsent,
      quizRelated: !!quizRecommendationId || !!req.cookies.get(quizCookie)?.value,
      checkoutSource: checkoutSource(req.headers.get("referer"), req.headers.get("origin")),
      eventTime: Math.floor(Date.now() / 1000),
      fbc: metaBrowser.fbc,
      fbp: metaBrowser.fbp,
      userAgent: ua,
    }) : null;
    const orderPlacedState = !orderPlacedConsent ? "no_consent" :
      !orderPlacedEnabled() ? "disabled" : !orderPlaced ? "ineligible" : "pending";
    const paymentDetail = { attribution,metaBrowser,metaConsent, ...(courier ? {
      paymentMethod:"courier",
      metaOrderPlacedConsent: orderPlacedConsent,
      metaOrderPlaced: { state: orderPlacedState },
    } : {}), ...(salesRun ? {salesRun} : {}), ...(quizRecommendationId ? {quizRecommendationId} : {}) };
    const { error: insertErr } = await admin.from("orders").insert({
      external_order_id: externalOrderId,
      program_id: product.id,
      program_name: product.name,
      amount: product.price,
      currency: "GEL",
      status: "pending",
      customer_name: name,
      customer_phone: phone,
      customer_email: email || null,
      city: city || null,
      address: address || null,
      session_id: sessionId,
      payment_detail: paymentDetail,
    });
    if (insertErr) {
      console.error("checkout: order insert failed:", insertErr);
      return NextResponse.json({ error: "could not create order" }, { status: 500 });
    }

    if (courier) {
      // Only the successful insert can emit OrderPlaced. Delivery/payment status
      // is unchanged. A tracking failure never prevents checkout success.
      if (orderPlaced) {
        try {
          const result = await sendOrderPlaced(orderPlaced);
          console.info("[Meta OrderPlaced]", result.state);
          // Preserve concurrent order updates. No retry on an ambiguous receipt.
          const { error: saveErr } = await admin.from("orders")
            .update({payment_detail: {...paymentDetail, metaOrderPlaced: result}})
            .eq("external_order_id", externalOrderId)
            .eq("status", "pending")
            .eq("payment_detail", JSON.stringify(paymentDetail));
          if (saveErr) console.warn("[Meta OrderPlaced] receipt not saved");
        } catch {
          console.warn("[Meta OrderPlaced] processing failed");
        }
      }
      return NextResponse.json({courierAccepted:true, externalOrderId});
    }

    // Hold the consultation slot. The partial unique index rejects a second
    // active hold on the same slot, so a race resolves to "slot_taken" here.
    if (slot) {
      const nowIso = new Date().toISOString();
      // Free any expired hold on this slot first — its row is still status='held'
      // and would otherwise trip the unique index even though the slot is free.
      await admin
        .from("consultation_bookings")
        .update({ status: "released", updated_at: nowIso })
        .eq("slot_start", slot)
        .eq("status", "held")
        .lt("hold_expires_at", nowIso);

      const holdExpiresAt = new Date(Date.now() + HOLD_MINUTES * 60_000).toISOString();
      const { error: bookErr } = await admin.from("consultation_bookings").insert({
        slot_start: slot,
        status: "held",
        external_order_id: externalOrderId,
        session_id: sessionId,
        customer_name: name,
        customer_phone: phone,
        hold_expires_at: holdExpiresAt,
      });
      if (bookErr) {
        console.error("checkout: slot hold failed (likely taken):", bookErr.message);
        await admin
          .from("orders")
          .update({ status: "failed" })
          .eq("external_order_id", externalOrderId);
        return NextResponse.json({ error: "slot_taken" }, { status: 409 });
      }
    }

    const token = await getBogToken();
    const order = await createBogOrder({
      token,
      baseUrl,
      externalOrderId,
      amount: product.price,
      productId: product.id,
    });

    const redirect = order?._links?.redirect?.href;
    if (!redirect) {
      console.error("checkout: no redirect link from BOG", order);
      await admin
        .from("orders")
        .update({ status: "failed" })
        .eq("external_order_id", externalOrderId);
      // Payment never started — free the slot we just held.
      if (slot) {
        await admin
          .from("consultation_bookings")
          .update({ status: "released", updated_at: new Date().toISOString() })
          .eq("external_order_id", externalOrderId);
      }
      return NextResponse.json({ error: "payment init failed" }, { status: 502 });
    }

    // Save BOG's order id for reconciliation.
    const { error: saveError } = await admin
      .from("orders")
      .update({ bog_order_id: order.id })
      .eq("external_order_id", externalOrderId);

    console.log(
      `[checkout] order ${externalOrderId} plan=${product.id} amount=${product.price} bog=${order.id}`
    );
    if (quiz && (saveError || !order.id)) return NextResponse.json({error:"order unavailable"},{status:502});
    const response = NextResponse.json({ redirect, externalOrderId });
    if (ticket) response.cookies.set(quizCookie, ticket, cookieOptions);
    else response.cookies.set(receiptCookie, receipt(externalOrderId), {
      ...cookieOptions, path: "/api/purchase-event", maxAge: 86400,
    });
    return response;
  } catch (e) {
    console.error("checkout error:", e);
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}