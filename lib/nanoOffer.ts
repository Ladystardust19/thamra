import { createHmac } from "node:crypto";
import { NANO_OFFER_PRICE, type Product } from "./products";

export const nanoCookie = "thamra-nano-offer";
export const lifetime = 30 * 60;

export function signOffer(stage: "start" | "active", time = Date.now()) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.BOG_SECRET_KEY;
  if (!key) throw new Error("Missing offer signing key");
  const signature = createHmac("sha256", key).update("nano-month:" + stage + ":" + time).digest("hex");
  return time + "." + signature;
}

export function offerAge(token: string | undefined, stage: "start" | "active") {
  if (!token) return null;
  const time = Number(token.split(".")[0]);
  const age = Date.now() - time;
  return age >= 0 && age < lifetime * 1000 && token === signOffer(stage, time) ? age : null;
}

export function priceForVisitor(product: Product, token?: string): Product {
  return product.id === "nano-collagen" && offerAge(token, "active") !== null
    ? { ...product, price: NANO_OFFER_PRICE }
    : product;
}
