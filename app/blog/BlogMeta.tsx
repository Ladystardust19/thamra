import Link from "next/link";
import { readingDetails } from "./reading-details";

export default function BlogMeta({ slug }: { slug: keyof typeof readingDetails }) {
  const { published, minutes } = readingDetails[slug];
  const date = new Intl.DateTimeFormat("ka-GE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Tbilisi",
  }).format(new Date(published + "T12:00:00Z"));

  return (
    <div className="blog-meta flex flex-wrap items-center gap-x-4 gap-y-2 py-4 font-body text-sm leading-relaxed text-read">
      <Link href="/blog" className="text-gold-ink">თმის მოვლა</Link>
      <Link href="/about" className="font-medium text-oxblood underline decoration-gold/50 underline-offset-4">ავტორი — THAMRA</Link>
      <time dateTime={published}>{date}</time>
      <span>დაახლოებით {minutes} წუთის საკითხავი</span>
    </div>
  );
}
