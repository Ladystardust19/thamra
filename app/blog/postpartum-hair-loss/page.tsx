import BlogMeta from "../BlogMeta";
import BlogConsultation from "../BlogConsultation";
import IngredientNotes from "./IngredientNotes";
import CourseChoice from "./CourseChoice";
import HairCycleSection from "./HairCycleSection";
import RelatedBlogs from "../RelatedBlogs";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { postpartumArticle } from "../article-details";

const { title, description, cover, path } = postpartumArticle;
const page = pageMetadata(path, "მშობიარობის შემდეგ თმის ცვენა | THAMRA", description, cover);
export const metadata = { ...page, openGraph: { ...page.openGraph, type: "article" as const } };

export default function PostpartumHairLossPage() {
  return (
    <main className="bg-cream px-5 pb-20 pt-28 sm:pt-32">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description, image: SITE_URL + cover, mainEntityOfPage: SITE_URL + path, inLanguage: "ka", url: SITE_URL + path, author: { "@type": "Organization", name: "THAMRA", url: SITE_URL }, publisher: { "@type": "Organization", name: "THAMRA", "@id": SITE_URL + "/#organization" } }} />
      <article className="blog-reading mx-auto max-w-3xl space-y-6 font-body text-[17px] leading-[1.9] text-read sm:text-lg [&>p]:mx-auto [&>p]:max-w-[42rem]">
        <header className="mb-8 space-y-4">
          <h1 className="max-w-[18ch] font-display text-[clamp(2.1rem,5vw,3.4rem)] leading-[1.18] text-oxblood scroll-mt-28 [text-wrap:balance] font-normal">{title}</h1>
<BlogMeta slug="postpartum-hair-loss" />
          <p className="max-w-[38rem] text-xl leading-[1.65] text-read">{description}</p>
        </header>
        <figure className="mx-auto max-w-2xl"><Image src="/blog/postpartum/mother-and-child.webp" width={1536} height={1024} alt="დედა შვილთან ერთად" priority className="h-auto w-full rounded-sm"  quality={90}  sizes="(max-width:808px) calc(100vw - 40px),768px" /></figure>
        <nav aria-label="ბლოგის სარჩევი" className="!my-8 border-y border-gold/25 py-5">
          <p className="mb-3 text-sm font-medium text-oxblood">ამ ბლოგში</p>
          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm leading-relaxed">
            <a href="#hair-cycle-title" className="underline decoration-gold/60 underline-offset-4">თმის ციკლი</a>
            <a href="#care-steps" className="underline decoration-gold/60 underline-offset-4">მოვლის 3 ნაბიჯი</a>
            <a href="#formula" className="underline decoration-gold/60 underline-offset-4">აქტიური კომპონენტები</a>
            <a href="#course-choice" className="underline decoration-gold/60 underline-offset-4">აირჩიე კურსი</a>
          </div>
        </nav>
        <p>ორსულობის დროს თმა ხშირად ისეთი სავსე და ბზინვარეა, როგორც არასდროს. ბევრ ქალს ჰგონია, რომ ეს სისქე სულ ასე დარჩება.</p>
        <p>მაგრამ მშობიარობიდან სამი ან ოთხი თვე გადის და ერთ დღესაც სიტუაცია სრულიად იცვლება.</p>
        <p>დაბანისას ყველგან თმას ხედავ — უფრო მეტს, ვიდრე ოდესმე გინახავს. ბალიშზეც, ტანსაცმელზეც, იატაკზეც.</p>
        <p>საფეთქლებთანაც თმა თითქოს უკან იწევს და პატარა ცარიელი ადგილები ჩნდება.</p>
        <p>პირველი რეაქცია ყოველთვის შიშია. გგონია, რომ შეიძლება თმა სრულიად დაკარგო.</p>
        <p>მაგრამ მინდა დაგამშვიდო. შენი თმა არ ქრება, ის უბრალოდ ჩვეულ მდგომარეობას უბრუნდება.</p>
        <HairCycleSection />
        <h2 className="!mt-14 border-t border-gold/20 pt-8 font-display text-[1.65rem] leading-[1.4] text-oxblood sm:text-[2rem] scroll-mt-28 [text-wrap:balance] font-bold" id="why-volume">მაგრამ რატომ უჭირს თმას ძველი მოცულობის დაბრუნება?</h2>
        <p>თავად ცვენა დროებითია, მაგრამ მთავარი გამოწვევა ის არის, როგორი თმა ამოვა მის ადგილას, როდესაც თმის რიტმი ჩვეულ რეჟიმს დაუბრუნდება.</p>
        <p>მშობიარობისა და ბავშვზე ზრუნვის პირველ თვეებში ქალის ორგანიზმი გამოფიტულია:</p>
        <ul className="mx-auto max-w-[42rem] list-disc space-y-3 pl-6 marker:text-gold-ink">
          <li className="pl-2">მთელი რესურსი ბავშვის კვებასა და აღდგენას ხმარდება.</li>
          <li className="pl-2">ძილი დარღვეულია, გადაღლა და სტრესი კი ყოველდღიურობის ნაწილია.</li>
          <li className="pl-2">ორგანიზმს აკლია „საშენი მასალა“ (ცილები, შეწოვადი კოლაგენი, მინერალები, ვიტამინები).</li>
        </ul>
        <p>ასეთ დროს თმის ბოლქვს აღარ ჰყოფნის ენერგია. ახალი ღერები კი იზრდება, მაგრამ უფრო და უფრო თხელი და სუსტია. ძველი სისქე და მოცულობა კი ვეღარ ბრუნდება…</p>
        <h2 className="!mt-14 border-t border-gold/20 pt-8 font-display text-[1.65rem] leading-[1.4] text-oxblood sm:text-[2rem] scroll-mt-28 [text-wrap:balance] font-bold" id="care-steps">3 რამ, რაც ახლა ყველაზე მეტად დაგეხმარება</h2>
        <p>ამ ეტაპზე არ გჭირდება რთული და დამღლელი რუტინა. ახალბედა დედას ამის დრო უბრალოდ არ აქვს. მაგრამ თუ ამ სამ ნაბიჯს გადადგამ, შენი თმის მდგომარეობა აუცილებლად გაუმჯობესდება და თან 3-ჯერ უფრო სწრაფად.</p>
        <ol aria-label="თმის მოვლის სამი ნაბიჯი" className="!my-8 space-y-4 sm:!my-10">
            <li className="relative grid gap-4 rounded-2xl border border-gold/20 bg-white/50 p-6 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:p-8">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-display text-xl text-oxblood">1</span>
              <div className="space-y-4">
                <h3 className="font-display text-[1.35rem] leading-snug text-oxblood sm:text-2xl font-bold">არ გადატვირთო თმა მძიმე ზეთებითა და ნიღბებით</h3>
                <p className="text-[1.05rem] leading-[1.85]">როცა ძირები სუსტია, მძიმე საშუალებები თმას კიდევ უფრო ამძიმებს და ცვენას აჩქარებს.</p>
                <p className="border-l-2 border-gold/60 pl-4 text-[1.05rem] font-medium leading-[1.8] text-oxblood">აირჩიე მსუბუქი მოვლა.</p>
              </div>
            </li>
            <li className="relative grid gap-4 rounded-2xl border border-gold/20 bg-white/50 p-6 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:p-8">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-display text-xl text-oxblood">2</span>
              <div className="space-y-4">
                <h3 className="font-display text-[1.35rem] leading-snug text-oxblood sm:text-2xl font-bold">იყავი ფრთხილი თმის შეკვრისას</h3>
                <p className="text-[1.05rem] leading-[1.85]">დედების უმეტესობა თმას მჭიდროდ იკრავს, რომ ბავშვს ხელი არ შეუშალოს. მჭიდრო შეკვრა კი საფეთქლებთან ძირებს კიდევ უფრო ასუსტებს.</p>
                <p className="border-l-2 border-gold/60 pl-4 text-[1.05rem] font-medium leading-[1.8] text-oxblood">გამოიყენე რბილი სამაგრი და თმა თავისუფლად დაიჭირე.</p>
              </div>
            </li>
            <li className="relative grid gap-4 rounded-2xl border border-gold/20 bg-white/50 p-6 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:p-8">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-display text-xl text-oxblood">3</span>
              <div className="space-y-4">
                <h3 className="font-display text-[1.35rem] leading-snug text-oxblood sm:text-2xl font-bold">შეავსე ორგანიზმის მარაგი შიგნიდან</h3>
                <p className="text-[1.05rem] leading-[1.85]">იმისთვის, რომ საფეთქლებთან სწრაფად ამოვიდეს ახალი, ძლიერი თმა და არსებული ღერებიც გამკვრივდეს, ბოლქვს პირდაპირი, სწრაფად შეწოვადი კვება სჭირდება.</p>
                
              </div>
            </li>
        </ol>
        <h2 className="!mt-14 border-t border-gold/20 pt-8 font-display text-[1.65rem] leading-[1.4] text-oxblood sm:text-[2rem] scroll-mt-28 [text-wrap:balance] font-bold" id="formula">როგორ დაგეხმარება THAMRA Nano Collagen Hair Active DA-1?</h2>
        <p>როდესაც პატარა გყავს, არც დრო გაქვს და არც ენერგია, ცალ-ცალკე არჩიო, რა აკლია შენს თმას და როგორ შეივსო დეფიციტები.</p>
        <p>THAMRA Nano Collagen Hair Active DA-1 ერთ უგემრიელეს სასმელში აერთიანებს ყველა იმ ბუნებრივ ვიტამინს, მინერალსა და სწრაფად შეწოვად საშენ ცილას, რომელიც მშობიარობის შემდეგ შენი თმის სრული აღდგენისთვის გჭირდება.</p>
        <figure className="!my-10 mx-auto max-w-[400px]"><Image src="/blog/postpartum/drinking-thamra.webp" width={941} height={1671} alt="THAMRA-ს სასმელი" className="h-auto w-full rounded-sm"  quality={90}  sizes="(max-width:808px) calc(100vw - 40px),768px" /></figure>
        <p>ნახე, როგორ მუშაობს თითოეული კომპონენტი დედობის პირველ თვეებში:</p>
        <IngredientNotes />
        <figure className="mx-auto max-w-2xl"><div className="relative overflow-hidden rounded-sm" style={{ aspectRatio: "905 / 1151" }}><Image src="/blog/postpartum/six-month-progress.webp" width={941} height={1671} alt="თმის მდგომარეობა მიღებამდე და ექვსი თვის შემდეგ" className="absolute h-auto max-w-none" style={{ width: "103.978%", left: "-1.989%", top: "-22.589%" }}  quality={90}  sizes="(max-width:808px) calc(100vw - 40px),768px" /></div><figcaption className="mt-3 text-sm text-read">THAMRA ნანო-კოლაგენის ჰეარ აქტივის მიღებიდან 6 თვის შემდეგ.</figcaption></figure>
        <p>პირველ ცვლილებას, როცა დაბანისას ნაკლები თმა გრჩება ხელში, უკვე მე-3–4 კვირას შეამჩნევ.</p>
        <p>თმის სრულად შესავსებად და ძველი მოცულობის დასაბრუნებლად კი 3–6-თვიანი კურსია საჭირო.</p>
        <CourseChoice />
      <BlogConsultation />
</article>
    <RelatedBlogs path="/blog/postpartum-hair-loss" />
    </main>
  );
}
