import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/quiz",
  "თმის შეფასება | Thamra",
  "გაიარე უფასო შეფასება. ღრმა შეფასება, 90-დღიანი გეგმა და ვიდეოკონსულტაცია — 90 ₾.",
);

export default function QuizPage({searchParams}: {searchParams:{payment?:string}}) {
  const returned = searchParams.payment === "return" || searchParams.payment === "failed";
  return (
    <main className="bg-cream pt-20">
      <iframe src={returned ? "/api/quiz-report?payment=" + searchParams.payment : "/api/quiz-report"}
        title="THAMRA — თმის მდგომარეობის შეფასება" className="block h-[calc(100svh-5rem)] w-full border-0" />
    </main>
  );
}
