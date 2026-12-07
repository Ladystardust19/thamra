import { pageMetadata } from "@/lib/seo";
import ConsultationQuiz from "@/components/quiz/ConsultationQuiz";

export const metadata = pageMetadata(
  "/quiz",
  "თმის ანალიზი | Thamra",
  "უპასუხე კითხვებს შენი თმის ცვლილებების შესახებ და სურვილის შემთხვევაში მოითხოვე კონსულტაცია.",
);

export default function QuizPage() {
  return <ConsultationQuiz />;
}
