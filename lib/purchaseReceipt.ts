import { createHmac } from "node:crypto";

export const receiptCookie = "thamra-payment";
export function receipt(id: string) {
  return id + "." + createHmac("sha256", process.env.SUPABASE_SERVICE_ROLE_KEY!)
    .update("payment-event:" + id).digest("hex");
}
