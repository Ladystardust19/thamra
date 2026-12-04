import type { Metadata } from "next";
import type { Product } from "@/lib/products";

export const SITE_URL = "https://thamra.ge";

export const MENOPAUSE_HAIR_ARTICLE = "/blog/menopause-hair-volume";

export const HAIR_LOSS_ARTICLE = "/blog/hair-loss-and-thinning";

export const POSTPARTUM_ARTICLE = "/blog/postpartum-hair-loss";

export const OZEMPIC_ARTICLE = "/blog/ozempic-hair-loss";

export const STRESS_ARTICLE = "/blog/stress-hair-loss";

export const BLEACHED_HAIR_ARTICLE = "/blog/bleached-hair-care";
export const HAIR_GROWTH_ARTICLE = "/blog/how-fast-hair-grows";

export const ONE_WEEK_ARTICLE = "/blog/hair-growth-in-one-week";

export const THICKER_HAIR_ARTICLE = "/blog/how-to-thicken-hair";

export const WOMEN_HAIR_LOSS_ARTICLE = "/blog/hair-loss-in-women";

export const SHAMPOO_ARTICLE = "/blog/hair-loss-shampoo";

export const INDEXABLE_PATHS = [
  "/",
  "/about",
  "/blog",
  SHAMPOO_ARTICLE,
  WOMEN_HAIR_LOSS_ARTICLE,
  THICKER_HAIR_ARTICLE,
  ONE_WEEK_ARTICLE,
  BLEACHED_HAIR_ARTICLE,
  HAIR_GROWTH_ARTICLE,
  STRESS_ARTICLE,
  OZEMPIC_ARTICLE,
  POSTPARTUM_ARTICLE,
  MENOPAUSE_HAIR_ARTICLE,
  HAIR_LOSS_ARTICLE,
  "/product",
  "/product/nano-collagen",
  "/product/hair-cell-nad",
  "/programs",
  "/quiz",
  "/delivery-returns",
  "/privacy",
  "/terms",
] as const;

export function pageMetadata(
  path: (typeof INDEXABLE_PATHS)[number],
  title: string,
  description: string,
  image = "/hero-cover-v4.webp",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ka_GE",
      siteName: "THAMRA",
      url: path,
      title,
      description,
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function productStructuredData({
  path,
  name,
  description,
  image,
  offers = [],
}: {
  path: string;
  name: string;
  description: string;
  image: string;
  offers?: Product[];
}) {
  const url = new URL(path, SITE_URL).href;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    url,
    name,
    description,
    image: new URL(image, SITE_URL).href,
    brand: { "@type": "Brand", name: "THAMRA" },
    ...(offers.length > 0 && {
      offers: offers.map(({ id, price, name }) => ({
        "@type": "Offer",
        name,
        price,
        priceCurrency: "GEL",
        url: `${SITE_URL}/checkout?plan=${encodeURIComponent(id)}`,
      })),
    }),
  };
}
