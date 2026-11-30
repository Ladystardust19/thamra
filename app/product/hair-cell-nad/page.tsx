import JsonLd from "@/components/JsonLd";
import { pageMetadata, productStructuredData } from "@/lib/seo";
import NadHero from "@/components/nad/NadHero";
import NadTimeline from "@/components/nad/NadTimeline";
import NadMatrix from "@/components/nad/NadMatrix";
import NadIntegrity from "@/components/nad/NadIntegrity";
import { getProduct } from "@/lib/products";
import { CATALOG_ID, NAD } from "@/lib/hairCellNad";

const details = {
  path: "/product/hair-cell-nad",
  name: NAD.name,
  description: "გაიცანი THAMRA HAIR CELL NAD+ თმის მოვლის ფორმულა NAD+-ით. ნახე შემადგენლობა და ფასი.",
  image: "/hair-cell-nad/hero-packaging.webp",
} as const;

export const metadata = pageMetadata(
  details.path,
  details.name,
  details.description,
  details.image,
);

export default function HairCellNadPage() {
  // Purchase stays off until the product (with its price) is in the catalog.
  const product = getProduct(CATALOG_ID);
  const checkoutHref = product ? `/checkout?plan=${CATALOG_ID}` : null;
  return (
    // Bottom padding keeps the sticky bar from covering the last content.
    <main className="w-full pt-[72px] pb-[calc(64px+env(safe-area-inset-bottom,0px))]">
      <JsonLd data={productStructuredData({ ...details, offers: product ? [product] : [] })} />
      <NadHero checkoutHref={checkoutHref} price={product?.price ?? null} />
      <NadTimeline />
      <NadMatrix />
      <NadIntegrity />
    </main>
  );
}
