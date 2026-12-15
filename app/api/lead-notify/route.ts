import { NextRequest, NextResponse } from "next/server";

// Telegram alert for a new quiz lead.
//
// Trigger: a Supabase Database Webhook on INSERT into public.quiz_leads
// (Dashboard → Database → Webhooks). Point it at POST /api/lead-notify and add
// a custom header `x-webhook-secret: <SUPABASE_WEBHOOK_SECRET>`.
//
// Env required (Vercel project settings):
//   TELEGRAM_BOT_TOKEN     — from @BotFather
//   TELEGRAM_CHAT_ID       — your user/group id (the bot must be able to message it)
//   SUPABASE_WEBHOOK_SECRET— shared secret matching the webhook's custom header
//
// Doing this server-side (not from the browser) keeps the bot token private and
// fires reliably regardless of what the client does after submitting.

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const secret = process.env.SUPABASE_WEBHOOK_SECRET;
  if (!secret || req.headers.get("x-webhook-secret") !== secret) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) {
    console.error("Telegram env not configured (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID)");
    return NextResponse.json({ error: "not configured" }, { status: 500 });
  }

  // Supabase webhook payload: { type, table, record, old_record, schema }
  const body = await req.json().catch(() => null);
  // Only alert on new leads — guard against an accidentally UPDATE/DELETE-scoped
  // webhook (e.g. the admin toggling `called`) spamming the channel.
  if (body?.type && body.type !== "INSERT") {
    return NextResponse.json({ ok: true, skipped: body.type });
  }

  const record = body?.record;
  if (!record) {
    return NextResponse.json({ error: "no record" }, { status: 400 });
  }

  // Result access is not a callback request.
  if (record.answers?.source === "free-quiz-contact") {
    return NextResponse.json({ ok: true, skipped: "contact-only" });
  }

  // Keep personal information in the authenticated dashboard only.
  const text = "ახალი მოთხოვნა — დეტალები ნახე THAMRA-ს ადმინისტრატორის პანელში.";

  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("Telegram sendMessage failed:", res.status, detail);
    return NextResponse.json({ error: "telegram failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
