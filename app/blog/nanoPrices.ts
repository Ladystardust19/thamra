import { getProduct } from "@/lib/products";
import { CATALOG_ID, BUNDLE_3M_ID } from "@/lib/nanoCollagen";

const month = getProduct(CATALOG_ID)!.price;
const course = getProduct(BUNDLE_3M_ID)!.price;
const regular = month * 3;
const format = (value: number) => value.toLocaleString("ka-GE", { maximumFractionDigits: 2 });

export const nanoPrices = {
  month: format(month),
  course: format(course),
  regular: format(regular),
  day: format(month / 30),
  courseDay: format(course / 90),
  saving: format(regular - course),
  discount: Math.round((regular - course) / regular * 100),
};
