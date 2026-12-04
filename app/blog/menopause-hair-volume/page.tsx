import BlogMeta from "../BlogMeta";
import BlogConsultation from "../BlogConsultation";
import RelatedBlogs from "../RelatedBlogs";
import Image from "next/image";
import Link from "next/link";
import { title, description, cover } from "../article-details";
import JsonLd from "@/components/JsonLd";
import { BUNDLE_3M_ID, CATALOG_ID } from "@/lib/nanoCollagen";
import { getProduct } from "@/lib/products";
import { HAIR_LOSS_ARTICLE, MENOPAUSE_HAIR_ARTICLE, pageMetadata, SITE_URL } from "@/lib/seo";

const productPath = "/product/nano-collagen";
const checkout = (id: string) => `/checkout?plan=${id}`;

const sections = [
  { id: "thinner-strands", label: "რატომ წვრილდება თმის ღერი" },
  { id: "other-changes", label: "კიდევ სამი ცვლილება" },
  { id: "external-care", label: "შამპუნი და ნიღაბი" },
  { id: "hair-needs", label: "რა სჭირდება თმას" },
  { id: "morning-ritual", label: "რიტუალი, რომელიც თმის აღდგენას ერთ სასმელში აერთიანებს" },
  { id: "when-to-expect-results", label: "როდის დაინახავ შედეგს" },
  { id: "choose-a-course", label: "აირჩიე კურსი" },
];

const plans = [
  {
    id: BUNDLE_3M_ID,
    title: "სრული 3-თვიანი კურსი",
    quantity: "3 შეფუთვა · 90 პორცია",
    summary:
      "თმის ბოლქვს სრული აღდგენისა და ახალი, მკვრივი ღერების ჩამოსაყალიბებლად 12 კვირა სჭირდება. 3-თვიანი კურსის არჩევისას თმას სრულყოფილად აწვდი ყველა საჭირო კომპონენტს და იღებ მაქსიმალურ, მყარ შედეგს.",
    action: "შეუკვეთე 3-თვიანი სრული კურსი",
    featured: true,
  },
  {
    id: CATALOG_ID,
    title: "1-თვიანი საწყისი კურსი",
    quantity: "1 შეფუთვა · 30 პორცია",
    summary:
      "თუ გსურს, ჯერ გამოსცადო პროდუქტი, შეაფასო კენკრის არომატი და დაინახო პირველი ცვლილებები — შემცირებული ცვენა და თმის სირბილე.",
    action: "შეუკვეთე 1-თვიანი კურსი",
    featured: false,
  },
];

const summaryMetadata = pageMetadata(MENOPAUSE_HAIR_ARTICLE, title, description, cover);
export const metadata = {
  ...summaryMetadata,
  openGraph: { ...summaryMetadata.openGraph, type: "article" as const },
};

const heading = "font-display font-bold text-[clamp(1.55rem,3.4vw,2.35rem)] leading-[1.22] text-oxblood";
const section = "scroll-mt-28 space-y-5 border-t border-gold/20 pt-9";
const priceFormatter = new Intl.NumberFormat("ka-GE", { maximumFractionDigits: 2 });

export default function MenopauseHairVolumePage() {
  const url = new URL(MENOPAUSE_HAIR_ARTICLE, SITE_URL).href;

  return (
    <main className="bg-cream">
      <article className="blog-reading ">
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: title,
          description,
          url,
          mainEntityOfPage: url,
          image: new URL(cover, SITE_URL).href,
          inLanguage: "ka",
          author: { "@type": "Organization", name: "THAMRA", url: SITE_URL },
          publisher: { "@id": `${SITE_URL}/#organization`, "@type": "Organization", name: "THAMRA" },
        }} />

        <header className="mx-auto grid max-w-[1320px] gap-8 px-5 pb-12 pt-28 sm:px-10 sm:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-16">
          <div className="max-w-[40rem]">
            <h1 className="font-display text-[clamp(1.95rem,4.25vw,4rem)] leading-[1.13] text-oxblood font-normal">
              {title}
            </h1>
<BlogMeta slug="menopause-hair-volume" />
            <p className="mt-6 max-w-[31rem] text-[1.075rem] leading-[1.85] text-read">
              თმის ცვლილება 45 წლის შემდეგ, რომელსაც ბევრი ქალი ამჩნევს, მაგრამ ვერ ხსნის რატომ.
            </p>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-surface sm:aspect-[3/2] lg:aspect-[5/4]">
            <Image
              src={cover}
              alt="ქალი სარკესთან თმის გაყოფის ხაზს აკვირდება"
              fill
              priority
              quality={85}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover object-[center_55%]"
            />
          </div>
        </header>

        <div className="border-y border-gold/20 bg-paper">
          <div className="mx-auto grid max-w-[1170px] gap-10 px-5 py-12 sm:px-10 lg:grid-cols-[220px_minmax(0,720px)] lg:gap-16 lg:py-16">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <nav aria-label="სტატიის სარჩევი" className="rounded-sm border border-gold/25 bg-cream p-5 lg:border-x-0 lg:border-b-0 lg:bg-transparent lg:px-0">
                <p className="mb-3 font-display text-lg text-oxblood">სარჩევი</p>
                <ul className="grid gap-2 text-[0.875rem] leading-relaxed text-read sm:grid-cols-2 lg:grid-cols-1">
                  {sections.map(({ id, label }) => (
                    <li key={id}>
                      <a href={`#${id}`} className="inline-block py-1 underline decoration-gold/50 underline-offset-4 hover:text-oxblood">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0 space-y-10 text-[1.05rem] leading-[1.9] text-read sm:text-[1.125rem]">
              <div className="space-y-5">
                <p>თითქოს თმის დავარცხნისას იმდენი თმა არ გცვივა. არც ბალიშზე ხედავ საგანგაშო რაოდენობის ღერებს. მაგრამ ერთ დილას სარკეში იყურები, თმას იკრავ და ხვდები, <strong>ნაწნავი ან კუდი თითქოს განახევრდა</strong>. თმა აღარ დგას ძირებთან ძველებურად და აღარც ის სიმძიმე და სისავსე აქვს, რომელიც ასე გიყვარდა.</p>
                <p className="border-l-2 border-gold pl-5 font-display text-[1.25rem] leading-[1.6] text-oxblood sm:pl-7 sm:text-[1.5rem]">თუ ეს შეგრძნება შენთვისაც ნაცნობია, დამშვიდდი: არაფერს აკეთებ არასწორად. და არც შენი თმა არ გამქრალა. უბრალოდ, მან ფორმა შეიცვალა.</p>
                <p>მოდი, ყოველგვარი რთული ტერმინების გარეშე გავერკვეთ, რა ხდება სინამდვილეში და როგორ შეგვიძლია თმას ძველი სიცოცხლე დავუბრუნოთ.</p>
              </div>

              <section id="thinner-strands" className={section}>
                <h2 className={heading}>მთავარი საიდუმლო: თმა კი არ ქრება, თითოეული ღერი ვიწროვდება</h2>
                <p>როცა თმის პრობლემებზე ვსაუბრობთ, ყველას პირველ რიგში თმის ცვენა გვახსენდება. მაგრამ მენოპაუზისა და მის წინა პერიოდში სულ სხვა რამ ხდება.</p>
                <p>წარმოიდგინე მსხვილი, ჯანსაღი ძაფი და ძალიან თხელი აბრეშუმის ძაფი. თუ ორივესგან ერთი და იმავე რაოდენობის ძაფებს აიღებ, მსხვილი ძაფების კონა ბევრად სავსე და მოცულობითი იქნება, თხელი კი, ბევრად პატარა.</p>
                <figure className="mx-auto max-w-[360px] overflow-hidden rounded-sm border border-gold/20">
                  <Image
                    src="/blog/thick-and-thin-hair-strands.webp"
                    alt="მსხვილი და წვრილი თმის ღერები გვერდიგვერდ"
                    width={928}
                    height={1152}
                    sizes="(max-width: 400px) calc(100vw - 40px), 360px"
                    quality={90}
                    className="h-auto w-full"
                  />
                </figure>
                <p>ზუსტად იგივე ემართება ჩვენს თმასაც. ამ პერიოდში ორგანიზმში იცვლება ქალური ჰორმონების ბალანსი.</p>
                <p>ეს ჰორმონები წლების განმავლობაში იცავდნენ ჩვენს თმას, აძლევდნენ მას სისქესა და სიმტკიცეს. როდესაც მათი რაოდენობა ბუნებრივად მცირდება, თმის ძირებს ნაკლები ენერგია მიეწოდება. შედეგად, <strong>თითოეული ახალი ღერი იზრდება უფრო თხელი და ნაზი, ვიდრე ადრე იყო</strong>.</p>
                <p>სწორედ ამიტომ გეჩვენება, რომ თმა გათხელდა და თითოეულმა ღერმა დაკარგა თავისი ძველი მოცულობა.</p>
              </section>

              <section id="other-changes" className={section}>
                <h2 className={heading}>კიდევ სამი რამ, რასაც ქალები ამ დროს ამჩნევენ</h2>
                <p>თმის გათხელებასთან ერთად, ხშირად ჩნდება სამი უხილავი ცვლილებაც:</p>
                <ol className="list-decimal space-y-4 pl-6 marker:text-gold-ink">
                  <li><strong>„საშენი მასალის“ ნაკლებობა:</strong> 45 წლის შემდეგ ორგანიზმი ბევრად ნაკლებ კოლაგენს გამოიმუშავებს. კოლაგენი კი თმის ძირებისთვის იგივეა, რაც ნაყოფიერი ნიადაგი მცენარისთვის, მის გარეშე თმას უჭირს ძლიერად და მსხვილად გაზრდა.</li>
                  <li><strong>უჩვეულო სიმშრალე:</strong> თმა, რომელიც ადრე რბილი და დამყოლი იყო, უცებ უხეშდება, ადვილად იმუხტება და ბზინვარებას კარგავს.</li>
                  <li><strong>გადაღლისა და უძილობის კვალი:</strong> ამ პერიოდში ბევრ ქალს ერღვევა ძილი ან მარტივად იღლება. ორგანიზმი ასეთ დროს მთელ ენერგიას სასიცოცხლო ორგანოებს ახმარს, თმა კი მისთვის „მეორეხარისხოვანი“ ხდება.</li>
                </ol>
              </section>

              <section id="external-care" className={section}>
                <h2 className={heading}>რატომ ვერ შველის ამას მხოლოდ კარგი შამპუნი ან ნიღაბი?</h2>
                <p>როდესაც თმა მოცულობას კარგავს, ბუნებრივია, ვცდილობთ უკეთესი შამპუნის, ბალზამის ან ნიღბის შერჩევას. ეს კარგია იმისთვის, რომ თმა გარეგნულად უფრო რბილი და ადვილად დასავარცხნი იყოს.</p>
                <p>მაგრამ შამპუნი და ნიღაბი მხოლოდ იმ თმაზე მოქმედებს, რომელიც უკვე ამოსულია. ისინი ვერ აღწევენ კანის სიღრმეში, სადაც ახალი თმის ღერი იბადება. იმისთვის, რომ ახალი თმა ისევ მსხვილი, მკვრივი და სავსე გაიზარდოს, მას <strong>შიგნიდან კვება</strong> სჭირდება, ზუსტად ისეთი ნივთიერებებით, რომლებსაც ორგანიზმი ამ ასაკში თავად ვეღარ გამოიმუშავებს საკმარისი რაოდენობით.</p>
              </section>

              <section id="hair-needs" className={section}>
                <h2 className={heading}>რა სჭირდება თმას რეალურად, რომ ძველი სისქე დაიბრუნოს?</h2>
                <p>ჩვეულებრივი ვიტამინების უმეტესობა მხოლოდ ერთ რამეზეა გათვლილი, ახალი თმის ამოსვლაზე. მაგრამ თუ ჩვენ გვინდა, რომ თმას <strong>მოცულობა და სიმძიმე</strong> დავუბრუნოთ, ორგანიზმს ერთდროულად ოთხი მიმართულებით უნდა დავეხმაროთ:</p>
                <ul className="space-y-1 border-y border-gold/20">
                  <li className="border-b border-gold/20 py-4"><strong>მივაწოდოთ „საშენი მასალა“ ძირებს:</strong> კოლაგენი და კერატინი, ორი მთავარი ცილა, რომლისგანაც თმა შედგება. ოღონდ ისინი იმდენად მცირე ნაწილაკებად უნდა იყოს დაშლილი, რომ ორგანიზმმა სრულად აითვისოს და არ დაკარგოს.</li>
                  <li className="border-b border-gold/20 py-4"><strong>გავამკვრივოთ უკვე არსებული ღერები:</strong> სპეციალური ბიო-აქტიური ვიტამინები ეხმარება თმის ღერს, რომ შიგნიდან შეივსოს და უფრო მსხვილი გახდეს.</li>
                  <li className="border-b border-gold/20 py-4"><strong>დავუბრუნოთ ტენიანობა:</strong> ჰიალურონის მჟავა აკავებს წყალს თმის ღერში, რის შედეგადაც სიმშრალე ქრება და თმას ბუნებრივი ბზინვარება უბრუნდება.</li>
                  <li className="py-4"><strong>დავამშვიდოთ სტრესის ფონი:</strong> როცა ნერვული სისტემა მშვიდადაა, ორგანიზმი აღარ ზოგავს ენერგიას თმის ხარჯზე.</li>
                </ul>
              </section>

              <section id="morning-ritual" className={section}>
                <h2 className={heading}>რიტუალი, რომელიც თმის აღდგენას ერთ სასმელში აერთიანებს</h2>
                <p>სწორედ ამ პრინციპით შეიქმნა <Link href={productPath} className="font-semibold text-oxblood underline decoration-gold underline-offset-4">THAMRA Nano Collagen Hair Active DA-1</Link> ყოველდღიური სასმელი კომპლექსი ქალებისთვის, რომლებსაც სურთ, საკუთარ თმას ძველი სისქე, სიმკვრივე და ელეგანტურობა დაუბრუნონ.</p>
                <figure className="mx-auto max-w-[380px] overflow-hidden rounded-sm border border-gold/20">
                  <Image
                    src="/blog/nano-collagen-pouch.webp"
                    alt="THAMRA Nano Collagen Hair Active DA-1-ის შინდისფერი შეფუთვა"
                    width={1086}
                    height={1448}
                    sizes="(max-width: 420px) calc(100vw - 40px), 380px"
                    quality={90}
                    className="h-auto w-full"
                  />
                </figure>
                <p>მასში ერთად არის თავმოყრილი ყველაფერი, რაც ქალის თმას 45 წლის შემდეგ სჭირდება: მაქსიმალურად ათვისებადი <strong>ნანო-კოლაგენი</strong>, ბიო-აქტიური <strong>კერატინი HNS</strong>, დაპატენტებული <strong>ბიოტინი ლუსტრივა®</strong> (რომელიც სწორედ არსებული თმის გასქელებაზე მუშაობს), <strong>ლიპოსომური ვიტამინები C და D3</strong>, <strong>ჰიალურონის მჟავა</strong>, <strong>თუთია</strong>, <strong>ვიტამინი B5</strong> და დამამშვიდებელი <strong>L-თიანინი</strong>.</p>
                <figure className="mx-auto max-w-[440px] overflow-hidden rounded-sm border border-gold/20">
                  <Image
                    src="/blog/nano-collagen-drink-powder.webp"
                    alt="საზომი კოვზიდან THAMRA Nano Collagen-ის ფხვნილს ჭიქაში ყრიან"
                    width={928}
                    height={1152}
                    sizes="(max-width: 480px) calc(100vw - 40px), 440px"
                    quality={90}
                    className="h-auto w-full"
                  />
                </figure>
                <p>ყველაზე სასიამოვნო კი ისაა, რომ ეს არ არის აბების მთელი მუჭა. ეს არის ერთი მარტივი დილის ჩვევა: ჭიქა წყალში გახსნი ერთ საზომ კოვზს, მოურევ და კენკრის არომატული, სასიამოვნო სასმელი მზადაა.</p>
                <figure className="overflow-hidden rounded-sm border border-gold/20">
                  <Image
                    src="/blog/nano-collagen-morning-drink.webp"
                    alt="ქალს ხელში THAMRA Nano Collagen-ის კენკრის სასმელი უჭირავს"
                    width={1484}
                    height={1060}
                    sizes="(min-width: 1170px) 720px, (min-width: 1024px) calc(100vw - 364px), (min-width: 640px) calc(100vw - 80px), calc(100vw - 40px)"
                    quality={90}
                    className="h-auto w-full"
                  />
                </figure>
              </section>

              <section id="when-to-expect-results" className={section}>
                <h2 className={heading}>როდის დაინახავ შედეგს?</h2>
                <p>თმას თავისი ბუნებრივი რიტმი აქვს და მას დრო სჭირდება:</p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  <li className="rounded-sm bg-cream p-5"><strong className="block text-oxblood">პირველ 3–4 კვირაში</strong> შეამჩნევ, რომ თმა ბევრად რბილი, დამყოლი და ბზინვარე გახდა, ვარცხნისას კი ნაკლები ღერი გრჩება სავარცხელზე.</li>
                  <li className="rounded-sm bg-cream p-5"><strong className="block text-oxblood">სრული 3-თვიანი კურსის შემდეგ</strong> კი, როცა ახალი, მკვრივი ღერები წამოიზრდება, სარკეში თავად დაინახავ, როგორ დაუბრუნდა თმას ძველი მოცულობა და სისავსე.</li>
                </ul>
                <p>თმის ცვლილება ასაკთან ერთად ბუნებრივი პროცესია, მაგრამ მასთან შეგუება სულაც არ არის აუცილებელი. მიეცი შენს თმას ის ზრუნვა, რომელსაც იმსახურებს, და ის აუცილებლად გიპასუხებს სილამაზით.</p>
              </section>
              <p className="border-t border-gold/20 pt-6">
                <Link href={HAIR_LOSS_ARTICLE} className="text-oxblood underline decoration-gold underline-offset-4">
                  ასევე წაიკითხე თმის ცვენისა და შეთხელების შესახებ
                </Link>
              </p>
            </div>
          </div>
        </div>

        <section id="choose-a-course" className="mx-auto max-w-[1060px] scroll-mt-24 px-5 py-14 sm:px-10 sm:py-20" aria-labelledby="course-title">
          <div className="mb-8 text-center">
            <h2 id="course-title" className={heading}>დაიწყე შენი თმის აღდგენა დღესვე</h2>
            <p className="mt-3 text-read">აირჩიე შენთვის სასურველი კურსი და გადადი შესაკვეთად.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {plans.map(({ id, title: planTitle, quantity, summary, action, featured }) => {
              const product = getProduct(id);
              if (!product) return null;
              return (
                <div key={id} className={`flex flex-col rounded-sm border p-6 sm:p-8 ${featured ? "border-oxblood bg-oxblood text-cream-soft" : "border-gold/30 bg-paper text-read"}`}>
                  <p className={`text-sm ${featured ? "text-cream-soft/85" : "text-gold-ink"}`}>{quantity}{featured && " · რეკომენდებული არჩევანი"}</p>
                  <h3 className={`mt-2 font-display text-[1.55rem] leading-snug ${featured ? "text-cream-soft" : "text-oxblood"}`}>{planTitle}</h3>
                  <p className="mt-3 flex-1 text-[0.975rem] leading-[1.75]">{summary}</p>
                  <p className="mb-4 mt-6 font-body text-[1.75rem] font-normal">{priceFormatter.format(product.price)} <span style={{ fontFamily: "LariSerif" }}>₾</span></p>
                  <Link href={checkout(id)} className={`flex min-h-12 items-center justify-center rounded-sm border px-4 py-3 text-center font-normal transition-colors ${featured ? "border-cream-soft bg-cream-soft text-oxblood hover:bg-white" : "border-oxblood text-oxblood hover:bg-oxblood hover:text-cream-soft"}`}>
                    {action}
                  </Link>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-center text-sm text-read">უფასო მიწოდება მთელ საქართველოში</p>
        </section>
      <BlogConsultation />
</article>
    <RelatedBlogs path="/blog/menopause-hair-volume" />
    </main>
  );
}
