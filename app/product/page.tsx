import JsonLd from "@/components/JsonLd";
import { pageMetadata, productStructuredData } from "@/lib/seo";
import { getProduct } from "@/lib/products";
import ProductPageClient from "./ProductPageClient";

const details = {
  path: "/product",
  name: "THAMRA VENICE HAIR ELIXIR",
  description: "THAMRA-ს ფორმულა ჰორმონალური ცვლილებების პერიოდში თმის მოვლისთვის. ნახე Venice Hair Elixir-ის 14 ინგრედიენტი და აირჩიე პროგრამა.",
  image: "/venice-hair-elixir-packaging.webp",
} as const;

export const metadata = pageMetadata(
  details.path,
  details.name,
  details.description,
  details.image,
);

export default function ProductPage() {
  const offers = [getProduct("foundation"), getProduct("longevity")].filter(
    (product) => product !== undefined,
  );
  return (
    <>
      <JsonLd data={productStructuredData({ ...details, offers })} />
      <ProductPageClient />
    </>
  );
}
