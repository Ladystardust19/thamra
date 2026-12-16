import PurchasePixel from "@/components/PurchasePixel";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/quiz",
  "თმის შეფასება | Thamra",
  "გაიარე უფასო შეფასება. ღრმა შეფასება, 90 დღიანი გეგმა და ვიდეოკონსულტაცია · 90 ₾.",
);

export default function QuizPage({searchParams}: {searchParams:{payment?:string;sample?:string}}) {
  const returned = searchParams.payment === "return" || searchParams.payment === "failed";
  const preview = process.env.NODE_ENV === "development" ? searchParams.sample : undefined;
  const source = returned ? "/api/quiz-report?payment=" + searchParams.payment
    : preview === "free" ? "/api/quiz-report?sample=free"
    : preview === "paid" ? "/api/quiz-report?demo=1" : "/api/quiz-report";
  return (
    <main className="bg-[#FBF6F2]">
      {returned && <PurchasePixel quiz />}
      <iframe src={source}
        title="THAMRA · თმის მდგომარეობის შეფასება" className="block h-[100dvh] w-full border-0" />
    </main>
  );
}
