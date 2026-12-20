// Single source of truth for the THAMRA programs (catalog + prices).
// Prices are integers in GEL and represent the full payable amount.

export interface Product {
  id: string;
  name: string;
  duration: string;
  price: number;
  regularPrice?: number;
  equivalent?: string;
  features: string[];
  featured?: boolean;
  // A non-physical product (e.g. a consultation): no delivery address is
  // collected at checkout, and it is not listed on the /programs page.
  service?: boolean;
  // Delivery address was collected separately for this offer.
  addressOnFile?: boolean;
  // Kept out of the /programs list and the checkout program dropdown. Still a
  // valid catalog entry — reachable via a direct /checkout?plan=<id> link (e.g.
  // its own dedicated product page).
  hidden?: boolean;
  // If set, the /programs card links here (its own product page) instead of
  // going straight to /checkout.
  productPage?: string;
}

export const NANO_REGULAR_PRICE = 129;
export const NANO_OFFER_PRICE = 97;
export const NANO_WAIT_MS = 30_000;

export const PRODUCTS: Product[] = [
  {
    id: "foundation",
    name: "Thamra Foundation",
    duration: "ერთთვიანი პროგრამა",
    price: 149,
    features: [
      "ერთი თვისთვის განკუთვნილი Thamra",
    ],
  },
  {
    id: "nano-collagen",
    name: "NANO COLLAGEN HAIR ACTIVE DA-1",
    duration: "ერთთვიანი პროგრამა",
    price: NANO_REGULAR_PRICE,
    regularPrice: NANO_REGULAR_PRICE,
    productPage: "/product/nano-collagen",
    features: [],
  },
  {
    // 3-month bundle shown on the nano-collagen landing page ("most popular").
    // Brand-confirmed discounted price (regular 3× monthly price, shown struck through).
    id: "nano-collagen-3m",
    name: "NANO COLLAGEN HAIR ACTIVE DA-1 — 3 თვის კურსი",
    duration: "3-თვიანი კურსი (90 პორცია)",
    price: NANO_REGULAR_PRICE * 2,
    regularPrice: NANO_REGULAR_PRICE * 3,
    hidden: true,
    productPage: "/product/nano-collagen",
    features: [
      "ერთი თვე უფასოდ",
    ],
  },
  {
    id: "nano-collagen-197",
    name: "NANO COLLAGEN HAIR ACTIVE DA-1 — 3 თვის კურსი",
    duration: "3-თვიანი კურსი (90 პორცია)",
    price: 197,
    addressOnFile: true,
    hidden: true,
    productPage: "/product/nano-collagen",
    features: [],
  },
  {
    id: "signature",
    name: "Thamra Signature",
    duration: "90-დღიანი პროგრამა",
    price: 399,
    equivalent: "საორიენტაციო ეკვივალენტი: ≈133 ₾ თვეში / ≈4.43 ₾ დღეში",
    features: [],
    featured: true,
  },
  {
    id: "longevity",
    name: "Thamra Hair Longevity",
    duration: "ექვსთვიანი სრული პროგრამა",
    price: 749,
    equivalent: "საორიენტაციო ეკვივალენტი: ≈125 ₾ თვეში / ≈4.16 ₾ დღეში",
    features: [],
  },
  {
    id: "hair-cell-nad",
    name: "THAMRA HAIR CELL NAD+",
    duration: "თმის ანტი-ასაკობრივი უჯრედული აქტივატორი",
    price: 250,
    features: [],
    // Sold from its own page (/product/hair-cell-nad), not the programs list.
    hidden: true,
    productPage: "/product/hair-cell-nad",
  },
  {
    id: "consultation",
    name: "Thamra კონსულტაცია",
    duration: "ინდივიდუალური თმის კონსულტაცია",
    price: 150,
    service: true,
    features: [
      "ინდივიდუალური კონსულტაცია Thamra-ს ექსპერტთან",
      "გადახდის შემდეგ დაგიკავშირდებით ტელეფონით ან WhatsApp-ით დროის შესათანხმებლად",
    ],
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
