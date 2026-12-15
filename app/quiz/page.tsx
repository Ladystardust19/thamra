import quizHtml from "./free-quiz";
import { pageMetadata } from "@/lib/seo";
import { getProduct } from "@/lib/products";
import { CATALOG_ID, BUNDLE_3M_ID } from "@/lib/nanoCollagen";

export const metadata = pageMetadata("/quiz", "თმის უფასო ქვიზი | THAMRA", "შეძენამდე გაიგე 3 რამ შენი თმის შესახებ. მიიღე სამი რჩევა ელფოსტისა და მობილურის ნომრის მითითების შემდეგ.");

export default function QuizPage({ searchParams }: { searchParams: { payment?: string } }) {
  const payment = searchParams.payment;
  const legacy = payment === "return" || payment === "failed";
  const srcDoc = legacy ? undefined : quizHtml
    .replace("__ONE__", String(getProduct(CATALOG_ID)?.price))
    .replace("__THREE__", String(getProduct(BUNDLE_3M_ID)?.price));
  return <main className="bg-cream pt-20">
    <iframe
      src={legacy ? "/api/quiz-report?payment=" + payment : undefined}
      srcDoc={srcDoc}
      title="THAMRA — თმის ქვიზი"
      className="block h-[calc(100svh-5rem)] w-full border-0"
    />
  </main>;
}
