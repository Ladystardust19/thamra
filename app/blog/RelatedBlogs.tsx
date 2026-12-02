import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { blogArticles } from "./article-details";
import { SITE_URL } from "@/lib/seo";

export default function RelatedBlogs({ path }: { path: string }) {
  const current = blogArticles.find((article) => article.path === path)!;
  return (
    <nav aria-label="სხვა ბლოგები" className="mx-auto max-w-3xl px-5 py-12">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "მთავარი", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "ბლოგი", item: SITE_URL + "/blog" },
          { "@type": "ListItem", position: 3, name: current.title, item: SITE_URL + path },
        ],
      }} />
      <p className="mb-4 text-xl text-oxblood">ასევე წაიკითხე</p>
      {blogArticles.filter((article) => article.path !== path).map((article) => (
        <Link key={article.path} href={article.path} className="block border-t border-gold/20 py-4 text-read underline underline-offset-4">{article.title}</Link>
      ))}
    </nav>
  );
}
