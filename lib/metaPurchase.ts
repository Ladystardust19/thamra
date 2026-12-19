import { createHash, randomUUID } from "node:crypto";
import { getSupabaseAdmin } from "./supabaseAdmin";

const hash = (s: string) => createHash("sha256").update(s).digest("hex");
export function purchaseId(id: string, plan: string) {
  return plan === "nano-collagen" || plan === "nano-collagen-3m" ? id : hash("Purchase:" + id);
}

export async function sendPurchase(id: string) {
  if (process.env.VERCEL_ENV !== "production") return { state: "disabled" };
  const db = getSupabaseAdmin();
  const { data: row, error } = await db.from("orders")
    .select("program_id,status,bog_order_id,payment_detail,currency,updated_at,customer_email,session_id")
    .eq("external_order_id", id).maybeSingle();
  if (error) throw Error("purchase lookup");
  const detail = row?.payment_detail;
  const value = Number(detail?.paidAmount);
  const time = Math.floor(Date.parse(row?.updated_at) / 1000);
  const now = Math.floor(Date.now() / 1000);
  if (row?.status !== "completed" || !row.bog_order_id || detail?.code !== "100" ||
      row.currency !== "GEL" || detail.paidCurrency !== "GEL" || !Number.isFinite(value) ||
      value <= 0 || !Number.isFinite(time) || time > now || now-time >= 48*3600)
    return { state: "unverified" };
  const prev = detail.metaPurchase;
  if (prev?.state === "accepted" || (prev?.state === "sending" && now-prev.at < 120)) return prev;
  const claim = { state: "sending", at: now, key: randomUUID() };
  const update = (metaPurchase: object) => db.from("orders")
    .update({payment_detail:{...detail,metaPurchase}})
    .eq("external_order_id",id).eq("status","completed").eq("updated_at",row.updated_at);
  const field = "payment_detail->metaPurchase->>key";
  const lock = update(claim);
  const won = await (prev ? lock.eq(field,prev.key) : lock.is(field,null)).select("id").maybeSingle();
  if (won.error) throw Error("purchase claim");
  if (!won.data) return {state:"busy"};

  const result = {...claim, state:"failed", received:0, trace:"", code:0, http:0, value};
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  const event = {
    event_name:"Purchase", event_id:purchaseId(id,row.program_id), event_time:time,
    action_source:"website", event_source_url:"https://thamra.ge/pay/success",
    custom_data:{value,currency:"GEL"},
    user_data:{
      external_id:[hash(row.session_id || id)],
      ...(row.customer_email ? {em:[hash(row.customer_email.trim().toLowerCase())]} : {}),
      fbp:detail.metaBrowser?.fbp, fbc:detail.metaBrowser?.fbc,
    }
  };
  if (token) for (let attempt=0; attempt<2; attempt++) {
    try {
      const res = await fetch("https://graph.facebook.com/v25.0/1993962957923733/events", {
        method:"POST", headers:{"Content-Type":"application/json", Authorization:"Bearer "+token},
        body:JSON.stringify({data:[event]}), signal:AbortSignal.timeout(3500), cache:"no-store"
      });
      result.http = res.status;
      const json = await res.json();
      result.trace = json.fbtrace_id || json.error?.fbtrace_id || "";
      result.received = json.events_received ?? 0;
      result.code = json.error?.code ?? 0;
      if (res.ok && result.received === 1) result.state="accepted";
      if (res.status < 500 && !json.error?.is_transient) break;
    } catch { /* Retry with the identical event ID. */ }
  }
  console.info("[Meta Purchase]",hash(id).slice(0,12),result.state,result.http,result.received,result.code,result.trace);
  const saved = await update(result).eq(field,claim.key).select("id").maybeSingle();
  if (!saved.data) throw Error("purchase receipt");
  return result;
}
