"use client";
import { readCampaign } from "./campaignAttribution";
import { readRecommendationReferral } from "./quizRecommendation";

type Stage = "nano_view" | "nano_checkout" | "nano_payment";
const pixelEvents = {nano_view:"ViewContent",nano_checkout:"InitiateCheckout",nano_payment:"PaymentStarted"} as const;
const seen = new Set<string>();

export function trackNanoSale(stage: Stage, value?: number, plan?: string) {
  try {
    const attribution = readCampaign();
    const referral = readRecommendationReferral();
    let run = referral?.run || sessionStorage.getItem("thamra_sales_run");
    if (!run) { run = crypto.randomUUID(); sessionStorage.setItem("thamra_sales_run",run); }
    const key = "thamra_sales:"+run+":"+stage;
    if (seen.has(key) || sessionStorage.getItem(key)) return;
    seen.add(key);
    sessionStorage.setItem(key,"1");
    const pixel = (window as Window & {fbq?: (...args: unknown[])=>void}).fbq;
    const data = { ...(typeof value==="number" && Number.isFinite(value) ? {value,currency:"GEL"} : {}), ...(plan ? {content_ids:[plan],content_type:"product"} : {}) };
    pixel?.(stage==="nano_payment" ? "trackCustom" : "track",pixelEvents[stage],data);
    void fetch("/api/sales-progress",{method:"POST",headers:{"Content-Type":"application/json"},keepalive:true,
      body:JSON.stringify({run,stage,referralId:referral?.id,attribution})}).catch(()=>{});
  } catch { /* Analytics never interrupt shopping. */ }
}
