import Image from "next/image";
import Link from "next/link";
import { HAIR_LOSS_ARTICLE, MENOPAUSE_HAIR_ARTICLE, pageMetadata } from "@/lib/seo";
import { cover, description, title, hairLossArticle } from "./article-details";

export const metadata = pageMetadata("/blog", "ბლოგი | THAMRA", "წაიკითხე THAMRA-ს სტატიები თმის მოვლაზე.", cover);

const articles = [
  { path: HAIR_LOSS_ARTICLE, ...hairLossArticle },
  { path: MENOPAUSE_HAIR_ARTICLE, cover, description, title },
];

export default function BlogPage() {
  return (
    <main className="bg-cream px-5 pb-20 pt-28 sm:px-10 sm:pt-32">
      <div className="mx-auto max-w-[1100px]">
        <h1 className="mb-9 font-display text-4xl text-oxblood sm:text-5xl">ბლოგი</h1>
        {articles.map(({ path, cover, description, title }) => (
          <article key={path} className="border-t border-gold/20 py-6 last:border-b sm:py-8">
            <Link href={path} className="group grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-center md:gap-10">
              <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-surface">
                <Image
                  src={cover}
                  alt=""
                  fill
                  priority={path === HAIR_LOSS_ARTICLE}
                  quality={85}
                  sizes="(min-width: 1180px) 424px, (min-width: 768px) 40vw, (min-width: 640px) calc(100vw - 80px), calc(100vw - 40px)"
                  className="object-cover object-[center_55%]"
                />
              </div>
              <div>
                <h2 className="font-display text-[clamp(1.55rem,3.5vw,2.5rem)] leading-tight text-oxblood group-hover:underline group-hover:decoration-gold group-hover:underline-offset-4">
                  {title}
                </h2>
                <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-read">{description}</p>
                <span className="mt-5 inline-block text-sm text-oxblood underline decoration-gold underline-offset-4">წაიკითხე სტატია <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
