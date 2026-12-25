import { cookies } from "next/headers";
import { nanoCookie, priceForVisitor, signOffer } from "@/lib/nanoOffer";
import type { Metadata } from "next";
import { PRODUCTS, getProduct, NANO_OFFER_PRICE } from "@/lib/products";
import CheckoutForm from "./CheckoutForm";

export const metadata: Metadata = {
  title: "შეკვეთა | Thamra",
  robots: { index: false, follow: false },
  description: "დაასრულე შენი Thamra პროგრამის შეკვეთა.",
};

export default function CheckoutPage({
  searchParams,
}: {
  searchParams: { plan?: string; offer?: string };
}) {
  const initial = getProduct(searchParams.plan ?? "") ?? PRODUCTS[1];
  const token = cookies().get(nanoCookie)?.value;
  const checkoutOffer = (initial.id === "nano-collagen-3m" || (initial.id === "nano-collagen" && searchParams.offer === "1")) ? signOffer("active") : undefined;
  const products = PRODUCTS.map(p => checkoutOffer && p.id === "nano-collagen" ? { ...p, price: NANO_OFFER_PRICE } : priceForVisitor(p, token));
  return <CheckoutForm products={products} initialPlanId={initial.id} checkoutOffer={checkoutOffer} />;
}