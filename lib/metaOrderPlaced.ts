import { createHash } from "node:crypto";

export const orderPlacedConsentCookie = "thamra-order-measurement-v1";
export const orderPlacedConsentValue = "granted-v1";
const endpoint = "https://graph.facebook.com/v25.0/1993962957923733/events";

export function orderPlacedEnabled() {
  // Enable only after checking that Events Manager permits this source/event.
  return process.env.VERCEL_ENV === "production" &&
    process.env.META_ORDER_PLACED_ENABLED === "1" &&
    !!process.env.META_CAPI_ACCESS_TOKEN?.trim();
}

type Input = {
  id: string;
  consent: boolean;
  quizRelated: boolean;
  checkoutSource?: string;
  eventTime: number;
  fbc?: string;
  fbp?: string;
  userAgent?: string;
};
const validCookie = (v?: string) => typeof v === "string" &&
  /^fb\.\d+\.\d{10,13}\.[\w.-]{1,400}$/.test(v) ? v : undefined;

export function buildOrderPlaced(input: Input) {
  if (!orderPlacedEnabled()) return null;
  if (!input.consent || input.quizRelated ||
    !["https://thamra.ge/checkout", "https://www.thamra.ge/checkout"].includes(input.checkoutSource ?? "") ||
    !Number.isInteger(input.eventTime) || input.eventTime <= 0 ||
    !input.userAgent?.trim()) return null;
  const fbc = validCookie(input.fbc);
  const fbp = validCookie(input.fbp);
  if (!fbc && !fbp) return null;
  // No contact details, product, order value, quiz answers, health data, IP,
  // or raw order/session ID are transmitted. Event ID is for deduplication only.
  return {
    event_name: "OrderPlaced",
    event_id: createHash("sha256").update("OrderPlaced:" + input.id).digest("hex"),
    event_time: input.eventTime,
    action_source: "website",
    event_source_url: input.checkoutSource,
    user_data: {
      ...(fbc ? { fbc } : {}),
      ...(fbp ? { fbp } : {}),
      client_user_agent: input.userAgent.trim().slice(0, 1024),
    },
  };
}

export function checkoutSource(referer: string | null, origin: string | null) {
  try {
    const url = new URL(referer ?? "");
    if (url.origin !== origin || !["https://thamra.ge", "https://www.thamra.ge"].includes(url.origin) ||
        url.pathname !== "/checkout") return undefined;
    return url.origin + url.pathname;
  } catch { return undefined; }
}

export async function sendOrderPlaced(event: NonNullable<ReturnType<typeof buildOrderPlaced>>) {
  const token = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!orderPlacedEnabled() || !token) return { state: "disabled" };
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ data: [event] }),
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });
    const result = await response.json();
    return {
      state: response.ok && result.events_received === 1 ? "accepted" : "failed",
      received: Number(result.events_received) || 0,
      http: response.status,
      code: Number(result.error?.code) || 0,
    };
  } catch {
    return { state: "unconfirmed" };
  }
}
