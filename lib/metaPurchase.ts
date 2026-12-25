import { createHash, randomUUID } from "node:crypto";
import { getSupabaseAdmin } from "./supabaseAdmin";
import { request } from "node:https";

const endpoint = "https://graph.facebook.com/v25.0/1993962957923733/events";
// Use a fresh IPv4 connection if the pooled request times out.
function retryPost(body:string, token:string) {
  return new Promise<Response>((resolve,reject)=>{
    const req=request(endpoint,{method:"POST",family:4,agent:false,
      signal:AbortSignal.timeout(15000),
      headers:{"Content-Type":"application/json",Authorization:"Bearer "+token,
        "Content-Length":Buffer.byteLength(body)}},res=>{
      let data="";
      res.setEncoding("utf8");
      res.on("data",chunk=>{data+=chunk});
      res.on("error",reject);
      res.on("end",()=>resolve(new Response(data,{status:res.statusCode || 502})));
    });
    req.on("error",reject);
    req.end(body);
  });
}

const hash = (s: string) => createHash("sha256").update(s).digest("hex");
// Normalize Georgian local mobile numbers to international digits. Never guess foreign prefixes.
function normalizedPhone(input: unknown): string | undefined {
  if (typeof input !== "string") return;
  const raw = input.trim();
  if (!/^[+\d\s().-]+$/.test(raw)) return;
  let digits = raw.replace(/\D/g, "");
  if (raw.startsWith("00")) digits = digits.slice(2);
  else if (!raw.startsWith("+") && /^5\d{8}$/.test(digits)) digits = "995" + digits;
  else if (!raw.startsWith("+") && !/^995\d{9}$/.test(digits)) return;
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : undefined;
}
export function purchaseId(id: string, plan: string) {
  return plan === "nano-collagen" || plan === "nano-collagen-3m" ? id : hash("Purchase:" + id);
}

export async function sendPurchase(id: string) {
  if (process.env.VERCEL_ENV !== "production") return { state: "disabled" };
  const db = getSupabaseAdmin();
  const { data: row, error } = await db.from("orders")
    .select("program_id,status,bog_order_id,payment_detail,currency,amount,updated_at,customer_email,customer_phone,session_id")
    .eq("external_order_id", id).maybeSingle();
  if (error) throw Error("purchase lookup");
  const detail = row?.payment_detail;
  const value = Number(detail?.paidAmount);
  const courier = detail?.paymentMethod === "courier" && !row?.bog_order_id && typeof detail?.courierPaidAt === "string" && Number(row?.amount) === value;
  const time = Math.floor(Date.parse(courier ? detail.courierPaidAt : row?.updated_at) / 1000);
  const now = Math.floor(Date.now() / 1000);
  if (row?.status !== "completed" || (!courier && (!row.bog_order_id || detail?.code !== "100")) ||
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
  const token = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!token) console.error("[Meta Purchase] missing configuration");
  const event = {
    event_name:"Purchase", event_id:purchaseId(id,row.program_id), event_time:time,
    action_source:courier?"other":"website", ...(courier?{}:{event_source_url:"https://thamra.ge/pay/success"}),
    custom_data:{value,currency:"GEL"},
    user_data:{
      external_id:[hash(row.session_id || id)],
      ...(detail.metaConsent === true && row.customer_email ? {em:[hash(row.customer_email.trim().toLowerCase())]} : {}),
      ...(detail.metaConsent === true && normalizedPhone(row.customer_phone) ? {ph:[hash(normalizedPhone(row.customer_phone)!)]} : {}),
      ...(detail.metaConsent === true && detail.metaBrowser?.clientIp ? {client_ip_address:detail.metaBrowser.clientIp} : {}),
      ...(detail.metaConsent === true && detail.metaBrowser?.userAgent ? {client_user_agent:detail.metaBrowser.userAgent} : {}),
      fbp:detail.metaBrowser?.fbp, fbc:detail.metaBrowser?.fbc,
    }
  };
  if (token) for (let attempt=0; attempt<2; attempt++) {
    try {
      const body=JSON.stringify({data:[event]});
      const res = attempt ? await retryPost(body,token) : await fetch(endpoint, {
        method:"POST", headers:{"Content-Type":"application/json", Authorization:"Bearer "+token},
        body, signal:AbortSignal.timeout(8500), cache:"no-store"
      });
      result.http = res.status;
      const json = await res.json();
      result.trace = json.fbtrace_id || json.error?.fbtrace_id || "";
      result.received = json.events_received ?? 0;
      result.code = json.error?.code ?? 0;
      if (res.ok && result.received === 1) result.state="accepted";
      if (res.status < 500 && !json.error?.is_transient) break;
    } catch (err) {
      const e=err as {name?:string;code?:string;cause?:{code?:string}};
      console.warn("[Meta Purchase] transport",attempt,e.name,e.code,e.cause?.code);
    }
  }
  console.info("[Meta Purchase]",hash(id).slice(0,12),result.state,result.http,result.received,result.code,result.trace);
  const saved = await update(result).eq(field,claim.key).select("id").maybeSingle();
  if (!saved.data) throw Error("purchase receipt");
  return result;
}