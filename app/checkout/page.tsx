import { cookies } from "next/headers";
import { nanoCookie, priceForVisitor } from "@/lib/nanoOffer";
import type { Metadata } from "next";
import { PRODUCTS, getProduct } from "@/lib/products";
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
  const token = searchParams.offer === "1" ? cookies().get(nanoCookie)?.value : undefined;
  return <CheckoutForm products={PRODUCTS.map(p => priceForVisitor(p, token))} initialPlanId={initial.id} />;
}
