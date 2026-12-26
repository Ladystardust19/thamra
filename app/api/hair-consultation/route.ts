import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

const TABLE = "hair_consultation_requests";
const TIMES = ["any", "10-13", "13-16", "16-19"];
const ADMIN_EMAIL = "nino.jakeli270@gmail.com";
const preview = () => process.env.VERCEL_ENV !== "production";
const reply = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  try { return !!origin && !!host && new URL(origin).host === host; } catch { return false; }
}

async function authorized(req: NextRequest) {
  const token = req.headers.get("authorization")?.match(/^Bearer (.+)$/i)?.[1];
  if (!token) return false;
  const { data, error } = await getSupabaseAdmin().auth.getUser(token);
  return !error && data.user?.email === ADMIN_EMAIL;
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req) || !req.headers.get("content-type")?.includes("application/json")) return reply({ error: "Forbidden" }, 403);
  try {
    const raw = await req.text();
    if (raw.length > 2048) return reply({ error: "Invalid request" }, 400);
    const body = JSON.parse(raw);
    if (body.website) return reply({ error: "Invalid request" }, 400);
    const name = typeof body.name === "string" ? body.name.trim() : "";
    let phone = typeof body.phone === "string" ? body.phone.replace(/[\s()-]/g, "") : "";
    if (/^5\d{8}$/.test(phone)) phone = "+995" + phone;
    if (/^9955\d{8}$/.test(phone)) phone = "+" + phone;
    if (name.length < 2 || name.length > 80 || !/^\+?[0-9]{9,15}$/.test(phone) || !TIMES.includes(body.preferredTime)) return reply({ error: "Invalid request" }, 400);
    if (preview()) return reply({ ok: true, preview: true });
    const { error } = await getSupabaseAdmin().from(TABLE).insert({ name, phone, preferred_time: body.preferredTime });
    // A pending request from this phone already exists; avoid duplicate callbacks.
    if (error && error.code !== "23505") return reply({ error: "Unable to save request" }, 500);
    return reply({ ok: true });
  } catch { return reply({ error: "Unable to save request" }, 400); }
}

export async function GET(req: NextRequest) {
  try {
    if (!(await authorized(req))) return reply({ error: "Unauthorized" }, 401);
    if (preview()) return reply({ requests: [], preview: true });
    const { data, error } = await getSupabaseAdmin().from(TABLE).select("id,name,phone,preferred_time,status,created_at").order("created_at", { ascending: false }).limit(500);
    if (error) return reply({ error: "Unable to load requests" }, 500);
    return reply({ requests: data });
  } catch { return reply({ error: "Unable to load requests" }, 500); }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!sameOrigin(req) || !(await authorized(req))) return reply({ error: "Unauthorized" }, 401);
    if (preview()) return reply({ error: "Preview" }, 403);
    const { id, status } = await req.json();
    if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id) || !["pending", "contacted"].includes(status)) return reply({ error: "Invalid request" }, 400);
    const { error } = await getSupabaseAdmin().from(TABLE).update({ status, updated_at: new Date().toISOString() }).eq("id", id);
    if (error) return reply({ error: "Unable to update request" }, 500);
    return reply({ ok: true });
  } catch { return reply({ error: "Unable to update request" }, 500); }
}
