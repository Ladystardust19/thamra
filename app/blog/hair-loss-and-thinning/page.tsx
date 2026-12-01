import AbsorptionComparison from "./AbsorptionComparison";
import FormulaBenefits from "./FormulaBenefits";
import IngredientGallery from "./IngredientGallery";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { BUNDLE_3M_ID, CATALOG_ID } from "@/lib/nanoCollagen";
import { getProduct } from "@/lib/products";
import { HAIR_LOSS_ARTICLE, MENOPAUSE_HAIR_ARTICLE, pageMetadata, SITE_URL } from "@/lib/seo";
import { hairLossArticle } from "../article-details";

const { title, description, cover } = hairLossArticle;
const searchTitle = "თმის ცვენა და შეთხელება | THAMRA";
const shareImage = "/blog/hair-loss-and-thinning-16x9.webp";
const articleImages = [shareImage, "/blog/hair-loss-and-thinning-4x3.webp", "/blog/hair-loss-and-thinning-1x1.webp"];
const page = pageMetadata(HAIR_LOSS_ARTICLE, searchTitle, description, shareImage);
export const metadata = { ...page, openGraph: { ...page.openGraph, type: "article" as const } };

const sections = [
  ["absorption", "რას სვამ და როგორ შეიწოვება"],
  ["existing-hair", "ახალი და არსებული ღერები"],
  ["stress", "ყოველდღიური სტრესი"],
  ["care", "სამი მარტივი ნაბიჯი"],
  ["formula", "THAMRA-ს ფორმულა"],
  ["ingredients", "ნახე სრული შემადგენლობა"],
  ["courses", "აირჩიე კურსი"],
];

const plans = [
  {
    id: BUNDLE_3M_ID,
    title: "სრული 3-თვიანი კურსი",
    quantity: "3 შეფუთვა · 90 პორცია",
    summary: "თმის ბოლქვს სრული აღდგენისა და ახალი, მკვრივი ღერების ჩამოსაყალიბებლად 12 კვირა სჭირდება. 3-თვიანი კურსის არჩევისას თმას სრულყოფილად აწვდი ყველა საჭირო კომპონენტს და იღებ მაქსიმალურ, მყარ შედეგს.",
    action: "შეუკვეთე 3-თვიანი სრული კურსი",
  },
  {
    id: CATALOG_ID,
    title: "1-თვიანი საწყისი კურსი",
    quantity: "1 შეფუთვა · 30 პორცია",
    summary: "თუ გსურს, ჯერ გამოსცადო პროდუქტი, შეაფასო კენკრის არომატი და დაინახო პირველი ცვლილებები: შემცირებული ცვენა და თმის სირბილე.",
    action: "შეუკვეთე 1-თვიანი კურსი",
  },
];

const heading = "font-display text-[clamp(1.55rem,3.4vw,2.35rem)] leading-tight text-oxblood";
const section = "scroll-mt-28 space-y-5 border-t border-gold/20 pt-9";
const price = new Intl.NumberFormat("ka-GE", { maximumFractionDigits: 2 });

function ArticlePhoto({ src, alt, width, height, quality = 88 }: { src: string; alt: string; width: number; height: number; quality?: number }) {
  return (
    <figure className={`mx-auto overflow-hidden rounded-sm border border-gold/20 ${height > width ? "max-w-[400px]" : ""}`}>
      <Image src={src} alt={alt} width={width} height={height} quality={quality}
        sizes={height > width ? "(max-width: 440px) calc(100vw - 40px), 400px" : "(min-width: 1100px) 720px, 100vw"}
        className="h-auto w-full" />
    </figure>
  );
}

export default function HairLossArticle() {
  const url = new URL(HAIR_LOSS_ARTICLE, SITE_URL).href;

  return (
    <main className="bg-cream">
      <article>
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: title,
          description,
          url,
          mainEntityOfPage: url,
          image: articleImages.map((image) => new URL(image, SITE_URL).href),
          inLanguage: "ka",
          author: { "@type": "Organization", name: "THAMRA", url: SITE_URL },
          publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "THAMRA" },
        }} />
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "მთავარი", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "ბლოგი", item: `${SITE_URL}/blog` },
            { "@type": "ListItem", position: 3, name: "თმის ცვენა და შეთხელება", item: url },
          ],
        }} />
        <header className="mx-auto grid max-w-[1320px] gap-8 px-5 pb-12 pt-28 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pb-16 lg:pt-32">
          <div>
            <nav aria-label="გვერდის მდებარეობა" className="mb-5 text-sm text-gold-ink">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="underline underline-offset-4">მთავარი</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/blog" className="underline underline-offset-4">ბლოგი</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">თმის ცვენა და შეთხელება</li>
              </ol>
            </nav>
            <h1 className="font-display text-[clamp(1.9rem,3.75vw,3.5rem)] leading-[1.15] text-oxblood">{title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-read">
              თმის შეთხელება იშვიათად იწყება ერთ დღეში.<br />
              ჯერ ამჩნევ, რომ თმა მალე კარგავს ფორმას. მერე ხვდები, რომ ბოლოები ზედმეტად თხელი გახდა. ბოლოს კი სარკეში საკუთარ თავს ეკითხები: „სად წავიდა ჩემი ძველი მოცულობა?“
            </p>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-oxblood">
            <Image src={cover} alt="ქალი შინდისფერ ფონზე თმას ხელით იწევს" fill priority quality={88}
              sizes="(min-width: 1024px) 43vw, 100vw" className="object-cover object-[center_42%]" />
          </div>
        </header>

        <div className="border-y border-gold/20 bg-paper">
          <div className="mx-auto grid max-w-[1170px] gap-10 px-5 py-12 sm:px-10 lg:grid-cols-[220px_minmax(0,720px)] lg:gap-16 lg:py-16">
            <nav aria-label="სტატიის სარჩევი" className="self-start border border-gold/20 bg-cream p-5 lg:sticky lg:top-28 lg:border-x-0 lg:border-b-0 lg:bg-transparent lg:px-0">
              <p className="mb-3 font-display text-lg text-oxblood">სარჩევი</p>
              <ul className="space-y-2 text-sm text-read">
                {sections.map(([id, label]) => <li key={id}><a className="inline-block py-1 underline decoration-gold/60 underline-offset-4" href={`#${id}`}>{label}</a></li>)}
              </ul>
            </nav>
            <div className="min-w-0 space-y-10 text-[1.05rem] leading-[1.9] text-read sm:text-[1.125rem]">
              <div className="space-y-5">
                <p>ბუნებრივია, როცა ამას ამჩნევ, მაშინვე მოქმედებაზე გადადიხარ.</p>
                <p>ყიდულობ თმის ვიტამინებს, ცდი სხვადასხვა გამამკვრივებელ შამპუნს, დადიხარ მეზოთერაპიაზე ან სხვა პროცედურებზე.</p>
                <p>მაგრამ თვეების შემდეგ ხვდები, რომ ძველი სისქე მაინც არ დაბრუნდა.</p>
                <p>ეს იმიტომ არ ხდება, რომ არასაკმარისად ცდილობ. უბრალოდ, თმის ღერს გასასქელებლად ხშირად სულ სხვა ტიპის ზრუნვა სჭირდება.</p>
              </div>

              <section id="absorption" className={section}>
                <h2 className={heading}>მიზეზი №1: დანამატის ფორმას მნიშვნელობა აქვს</h2>
                <p>როცა თმის დანამატს არჩევ, ეტიკეტზე დააკვირდი, რა ფორმითაა ინგრედიენტები. მაგალითად, ჰიდროლიზებული კოლაგენის მიღების შემდეგ მკვლევრებმა ადამიანების სისხლში კოლაგენის მცირე პეპტიდები აღმოაჩინეს. <a href="https://pubmed.ncbi.nlm.nih.gov/16076145/" className="text-oxblood underline decoration-gold underline-offset-4">ნახე კვლევა</a>.</p>
                <AbsorptionComparison />
              </section>

              <section id="existing-hair" className={section}>
                <h2 className={heading}>მიზეზი №2: ყველა მხოლოდ ახალ თმაზე ფიქრობს, არსებულს კი ივიწყებს</h2>
                <p>როცა თმა გვითხელდება, ორი რამ გვჭირდება:</p>
                <ol className="list-decimal space-y-2 pl-6 marker:text-gold-ink">
                  <li>ახალი ღერების ამოსვლა.</li>
                  <li><strong>უკვე არსებული ღერების გასქელება.</strong></li>
                </ol>
                <p>წარმოიდგინე: ახალი თმის ამოსვლასა და გაზრდას თვეები სჭირდება. მაგრამ თუ უკვე არსებულ თმას შიგნიდან შეავსებ და გაამკვრივებ, მოცულობა ბევრად სწრაფად ბრუნდება.</p>
                <p>სტანდარტული ვიტამინები ამ მეორე ნაწილს საერთოდ ვერ ეხებიან. ამიტომ თმა ისევ თხელი, უსიცოცხლო და მტვრევადი რჩება.</p>
                <Link href={MENOPAUSE_HAIR_ARTICLE} className="inline-block text-oxblood underline decoration-gold underline-offset-4">ასევე წაიკითხე, რატომ კარგავს თმა მოცულობას მენოპაუზის დროს</Link>
              </section>

              <section id="stress" className={section}>
                <h2 className={heading}>მიზეზი №3: ყოველდღიური სტრესი, რომელსაც ვერც ამჩნევ</h2>
                <p>შეიძლება ფიქრობ, რომ განსაკუთრებულს არაფერს ნერვიულობ. მაგრამ გადაღლა, უძილობა, ქალაქის რიტმი და მუდმივი დაძაბულობა ორგანიზმისთვის სტრესია.</p>
                <p>როცა სხეული სტრესშია, ის მთელ ენერგიას გულს, ტვინსა და სასიცოცხლო ორგანოებს ახმარს. თმა კი მისთვის „ფუფუნებაა“. ამიტომ ორგანიზმი თმის კვებას უბრალოდ აჩერებს.</p>
              </section>

              <section id="care" className={section}>
                <h2 className={heading}>3 მარტივი ნაბიჯი, რომელიც თმას სიცოცხლეს დაუბრუნებს</h2>
                <p>თუ გინდა, რომ თმის ცვენა შეჩერდეს და მოცულობა დაბრუნდეს, იმოქმედე სამი მიმართულებით:</p>
                <ul className="list-disc space-y-3 pl-6 marker:text-gold-ink">
                  <li><strong>დაამატე რაციონში სრულფასოვანი ცილა:</strong> თმა ცილისგან შედგება. კვერცხი, თევზი, ხაჭო და პარკოსნები შენი თმის მთავარი საწვავია.</li>
                  <li><strong>მოუფრთხილდი თავის კანს:</strong> დაბანისას თითის ბალიშებით მსუბუქად დაიმასაჟე თავის კანი. ეს სისხლის მიმოქცევას აუმჯობესებს და ძირებს „აღვიძებს“.</li>
                  <li><strong>მიაწოდე თმას უჯრედული კვება შიგნიდან:</strong> ისეთი ბიო-აქტიური ნივთიერებები, რომლებიც პირდაპირ თმის სტრუქტურას აშენებს.</li>
                </ul>
                <ArticlePhoto src="/blog/nano-collagen-drink-and-pouch.webp" alt="THAMRA Nano Collagen-ის შინდისფერი შეფუთვა და კენკრის სასმელი" width={1254} height={1254} quality={94} />
              </section>

              <section id="formula" className={section}>
                <h2 className={heading}>რატომ ირჩევენ ქალები THAMRA Nano Collagen Hair Active Da-1-ს?</h2>
                <p>სწორედ ამ სამი პრობლემის გადასაჭრელად შეიქმნა <Link href="/product/nano-collagen" className="font-semibold text-oxblood underline decoration-gold underline-offset-4">THAMRA Nano Collagen Hair Active Da-1</Link>. ეს არის ყოველდღიური სასმელი კომპლექსი, რომელიც თმას ერთდროულად კვებავს, ასქელებს და იცავს.</p>
                <FormulaBenefits />
                <IngredientGallery />
                <p>და რაც ყველაზე სასიამოვნოა, ეს არ არის აბების მთელი მუჭა. დღეში მხოლოდ ერთხელ, ჭიქა წყალში გახსნი ერთ საზომ კოვზს და მიირთმევ კენკრის არომატულ სასმელს.</p>
                <p>პირველ ცვლილებას (შემცირებულ ცვენასა და სირბილეს) ქალები უკვე <strong>მე-3–4 კვირას</strong> გრძნობენ. სრული ტრანსფორმაციისთვის კი 3-თვიანი კურსია საჭირო.</p>
                <ArticlePhoto src="/blog/thamra-before-and-after.webp" alt="თმის ხაზის შედარება THAMRA-ს გამოყენებამდე და ექვსი თვის შემდეგ" width={1122} height={1402} />
              </section>
            </div>
          </div>
        </div>

        <section id="courses" className="mx-auto max-w-[1060px] scroll-mt-24 px-5 py-14 sm:px-10 sm:py-20">
          <h2 className={`${heading} text-center`}>დაიწყე შენი თმის აღდგენა დღესვე</h2>
          <p className="mb-8 mt-3 text-center text-read">აირჩიე შენთვის სასურველი კურსი და გადადი შესაკვეთად.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {plans.map(({ id, title, quantity, summary, action }) => {
              const product = getProduct(id);
              if (!product) return null;
              const featured = id === BUNDLE_3M_ID;
              return (
                <div key={id} className={`flex flex-col rounded-sm border p-6 sm:p-8 ${featured ? "border-oxblood bg-oxblood text-cream-soft" : "border-gold/30 bg-paper text-read"}`}>
                  <p className="text-sm">{quantity}{featured && " · რეკომენდებული არჩევანი"}</p>
                  <h3 className="mt-2 font-display text-2xl">{title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed">{summary}</p>
                  <p className="mb-4 mt-6 text-3xl">{price.format(product.price)} <span style={{ fontFamily: "LariSerif" }}>₾</span></p>
                  <Link href={`/checkout?plan=${id}`} className={`rounded-sm border px-4 py-3 text-center ${featured ? "border-cream-soft bg-cream-soft text-oxblood hover:bg-white" : "border-oxblood text-oxblood hover:bg-oxblood hover:text-cream-soft"}`}>{action}</Link>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-center text-sm text-read">უფასო მიწოდება მთელ საქართველოში</p>
          <p className="mx-auto mt-8 max-w-xl text-center text-read">გაქვს შეკითხვა და გირჩევნია ჯერ გავისაუბროთ? <a href="https://www.facebook.com/profile.php?id=61591199567325" className="text-oxblood underline decoration-gold underline-offset-4">მოგვწერე პირად შეტყობინებაში</a> სიტყვა <strong>„თმა“</strong> და სიამოვნებით გაგიწევთ ინდივიდუალურ კონსულტაციას.</p>
        </section>
      </article>
    </main>
  );
}
