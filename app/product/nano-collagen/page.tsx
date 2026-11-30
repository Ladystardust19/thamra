import JsonLd from "@/components/JsonLd";
import { pageMetadata, productStructuredData } from "@/lib/seo";
import NanoLanding from "@/components/nano/NanoLanding";
import { getProduct } from "@/lib/products";
import { CATALOG_ID, BUNDLE_3M_ID } from "@/lib/nanoCollagen";

const details = {
  path: "/product/nano-collagen",
  name: "THAMRA NANO COLLAGEN HAIR ACTIVE DA-1",
  description: "კენკრის არომატის ფხვნილი სასმელისთვის, ნანო-კოლაგენით, კერატინითა და ბიოტინით. ნახე სრული შემადგენლობა და 30 ან 90 პორციის ფასი.",
  image: "/nano-collagen/hero.webp",
} as const;

export const metadata = pageMetadata(
  details.path,
  details.name,
  details.description,
  details.image,
);

export default function NanoCollagenPage() {
  // Resolve bundle prices from the catalog so the shown and charged amount match.
  const monthly = getProduct(CATALOG_ID);
  const bundle = getProduct(BUNDLE_3M_ID);
  const prices = {
    [CATALOG_ID]: monthly?.price ?? null,
    [BUNDLE_3M_ID]: bundle?.price ?? null,
  };
  const offers = [monthly, bundle].filter((product) => product !== undefined);
  return (
    <>
      <JsonLd data={productStructuredData({ ...details, offers })} />
      <NanoLanding prices={prices} />
    </>
  );
}
