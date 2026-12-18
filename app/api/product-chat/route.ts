import { createHash } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { createClient } from "@supabase/supabase-js";

type Message = { room: string; id: number; staff: boolean; body: string; created_at: string };
const preview: Message[] = [];
const limits = new Map<string, number>();
const fail = (status: number) => new Response(null, { status });
const json = (rows: Message[]) => Response.json(rows, { headers: { "Cache-Control": "private, no-store" } });

export async function POST(req: Request) {
  if (req.headers.get("sec-fetch-site") === "cross-site" ||
      !req.headers.get("content-type")?.startsWith("application/json")) return fail(403);
  if (Number(req.headers.get("content-length")) > 8192) return fail(413);
  const input = await req.json().catch(() => null);
  if (!input || typeof input !== "object") return fail(400);
  const staff = input.staff === true;
  const local = process.env.NODE_ENV === "development" && !process.env.SUPABASE_SERVICE_ROLE_KEY;
  try {
    if (staff) {
      const token = req.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
      if (!token) return fail(401);
      const auth = local
        ? createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!).auth
        : getSupabaseAdmin().auth;
      const { data: { user } } = await auth.getUser(token);
      if (!user?.email_confirmed_at || user.email !== "nino.jakeli270@gmail.com") return fail(403);
    }
    const inbox = staff && input.room === undefined;
    if (!inbox && (typeof input.room !== "string" || !/^[a-f0-9]{64}$/.test(input.room))) return fail(400);
    // The inbox only exposes a hash, never the visitor's access secret.
    const room = staff ? input.room : createHash("sha256").update(input.room).digest("hex");
    if (input.body !== undefined) {
      if (inbox || typeof input.body !== "string" || !input.body.trim() || input.body.length > 1000) return fail(400);
      if (!staff) {
        const key = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for") || room;
        const now = Date.now();
        if ((limits.get(key) ?? 0) > now) return fail(429);
        if (limits.size > 5000) limits.forEach((end, k) => { if (end <= now) limits.delete(k); });
        limits.set(key, now + 900);
      }
      const row = { room, staff, body: input.body.trim() };
      if (local) {
        preview.push({ ...row, id: Date.now(), created_at: new Date().toISOString() });
        if (preview.length > 1000) preview.shift();
      } else {
        const { error } = await getSupabaseAdmin().from("product_chat").insert(row);
        if (error) return fail(503);
      }
      return new Response(null, { status: 204 });
    }
    if (local) {
      if (inbox) return json(Array.from(new Map(preview.map(m => [m.room, m])).values()).sort((a,b) => b.id-a.id));
      return json(preview.filter(m => m.room === room).slice(-100));
    }
    const query = getSupabaseAdmin().from(inbox ? "product_chat_inbox" : "product_chat")
      .select("id, room, staff, body, created_at").order("id", { ascending: false }).limit(100);
    if (!inbox) query.eq("room", room);
    const { data, error } = await query;
    if (error) return fail(503);
    return json(inbox ? data : data.reverse());
  } catch {
    return fail(503);
  }
}
