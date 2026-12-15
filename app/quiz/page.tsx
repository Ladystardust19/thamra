import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/quiz",
  "თმის შეფასება | Thamra",
  "გაიარე უფასო შეფასება. ღრმა შეფასება, 90-დღიანი გეგმა და ვიდეოკონსულტაცია — 90 ₾.",
);

export default function QuizPage({searchParams}: {searchParams:{payment?:string}}) {
  const returned = searchParams.payment === "return" || searchParams.payment === "failed";
  return (
    <main className="bg-[#FBF6F2]">
      <iframe src={returned ? "/api/quiz-report?payment=" + searchParams.payment : "/api/quiz-report"}
        title="THAMRA — თმის მდგომარეობის შეფასება" className="block h-[100dvh] w-full border-0" />
    </main>
  );
}
