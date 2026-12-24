import QuizProductJourney from "@/components/quiz/QuizProductJourney";
import { getProduct } from "@/lib/products";
import { CATALOG_ID, BUNDLE_3M_ID } from "@/lib/nanoCollagen";
import PurchasePixel from "@/components/PurchasePixel";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/quiz",
  "თმის შეფასება | Thamra",
  "გაიარე უფასო თმის შეფასება და მიიღე რეკომენდაცია შენი თმის პროფილის მიხედვით.",
);

export default function QuizPage({searchParams}: {searchParams:{payment?:string;sample?:string}}) {
  const returned = searchParams.payment === "return" || searchParams.payment === "failed";
  const preview = process.env.NODE_ENV === "development" ? searchParams.sample : undefined;
  const source = returned ? "/api/quiz-report?payment=" + searchParams.payment
    : preview === "free" ? "/api/quiz-report?sample=free"
    : preview === "paid" ? "/api/quiz-report?demo=1" : "/api/quiz-report";
  const prices = {[CATALOG_ID]:getProduct(CATALOG_ID)?.price ?? null,[BUNDLE_3M_ID]:getProduct(BUNDLE_3M_ID)?.price ?? null};
  return (
    <main className="bg-[#FBF6F2]">
      {returned && <PurchasePixel quiz />}
      <QuizProductJourney source={source + (source.includes("?") ? "&" : "?") + "embedded=1"} prices={prices} />
    </main>
  );
}