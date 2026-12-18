import ProductGallery from "@/components/ProductGallery";

const PHOTOS = [
  {
    src: "/hair-cell-nad/hero-packaging.webp",
    alt: "THAMRA HAIR CELL NAD+ გახსნილ შინდისფერ ყუთში",
  },
  {
    src: "/hair-cell-nad/hero-sachets.webp",
    alt: "THAMRA HAIR CELL NAD+-ის შინდისფერი პაკეტები ოქროსფერი წარწერებით",
  },
  {
    src: "/hair-cell-nad/hero-berry-drink.webp",
    alt: "THAMRA HAIR CELL NAD+-ის პაკეტი კენკრის სასმელის ბოთლთან და ჭიქასთან",
  },
];

const SIZES = "(min-width: 1280px) 564px, (min-width: 1024px) calc(50vw - 76px), 100vw";

export default function NadGallery() {
  return <ProductGallery photos={PHOTOS} sizes={SIZES} />;
}
