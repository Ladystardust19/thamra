import HairCycleSection from "./HairCycleSection";
import RelatedBlogs from "../RelatedBlogs";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { BUNDLE_3M_ID, CATALOG_ID } from "@/lib/nanoCollagen";
import { getProduct } from "@/lib/products";
import { postpartumArticle } from "../article-details";

const { title, description, cover, path } = postpartumArticle;
const page = pageMetadata(path, "მშობიარობის შემდეგ თმის ცვენა | THAMRA", description, cover);
export const metadata = { ...page, openGraph: { ...page.openGraph, type: "article" as const } };

export default function PostpartumHairLossPage() {
  return (
    <main className="bg-cream px-5 pb-20 pt-28 sm:pt-32">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description, image: SITE_URL + cover, mainEntityOfPage: SITE_URL + path, inLanguage: "ka", url: SITE_URL + path, author: { "@type": "Organization", name: "THAMRA", url: SITE_URL }, publisher: { "@type": "Organization", name: "THAMRA", "@id": SITE_URL + "/#organization" } }} />
      <article className="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-read">
        <header className="mb-8 space-y-4">
          <h1 className="font-display text-4xl leading-tight text-oxblood sm:text-5xl">{title}</h1>
          <p>{description}</p>
        </header>
        <figure className="mx-auto max-w-2xl"><Image src="/blog/postpartum/mother-and-child.webp" width={1536} height={1024} alt="დედა შვილთან ერთად" unoptimized priority className="h-auto w-full rounded-sm" /></figure>
        <p>ორსულობის დროს თმა ხშირად ისეთი სავსე და ბზინვარეა, როგორც არასდროს. ბევრ ქალს ჰგონია, რომ ეს სისქე სულ ასე დარჩება.</p>
        <p>მაგრამ, შემდეგ გადის მშობიარობიდან სამი ან ოთხი თვე და ერთ დღესაც სიტუაცია სრულიად იცვლება.</p>
        <p>დაბანისას ყველგან თმას ხედავ, და უფრო მეტია ვიდრე ოდესმე გინახავს.</p>
        <p>ბალიშზეც, ტანსაცმელზეც, იატაკზეც.</p>
        <p>საფეთქლებთანაც თმა თითქოს უკან იწევს და პატარა ცარიელი ადგილები ჩნდება.</p>
        <p>პირველი რეაქცია ყოველთვის შიშია.</p>
        <p>გგონია, რომ შეიძლება თმა სრულიად დაკარგო.</p>
        <p>მაგრამ მინდა დაგამშვიდო. შენი თმა არ ქრება, ის უბრალოდ ჩვეულ მდგომარეობას უბრუნდება.</p>
        <HairCycleSection />
        <h2 className="pt-6 font-display text-2xl leading-snug text-oxblood sm:text-3xl">მაგრამ რატომ უჭირს თმას ძველი მოცულობის დაბრუნება?</h2>
        <p>თავად ცვენა დროებითია, მაგრამ მთავარი გამოწვევა ის არის, როგორი თმა ამოვა მის ადგილას, როდესაც თმის რიტმი ჩვეულ რეჟიმს დაუბრუნდება.</p>
        <p>მშობიარობისა და ბავშვზე ზრუნვის პირველ თვეებში ქალის ორგანიზმი გამოფიტულია:</p>
        <p>მთელი რესურსი ბავშვის კვებასა და აღდგენას ხმარდება.</p>
        <p>ძილი დარღვეულია, გადაღლა და სტრესი კი ყოველდღიურობის ნაწილია.</p>
        <p>ორგანიზმს აკლია „საშენი მასალა“ (ცილები, შეწოვადი კოლაგენი, მინერალები, ვიტამინები).</p>
        <p>ასეთ დროს თმის ბოლქვს აღარ ჰყოფნის ენერგია. ახალი ღერები კი იზრდება, მაგრამ უფრო და უფრო თხელი და სუსტი, ძველი სისქე და მოცულობა კი ვეღარ ბრუნდება…</p>
        <h2 className="pt-6 font-display text-2xl leading-snug text-oxblood sm:text-3xl">3 რამ, რაც ახლა ყველაზე მეტად დაგეხმარება</h2>
        <p>ამ ეტაპზე არ გჭირდება რთული და დამღლელი რუტინა. ახალბედა დედას ამის დრო უბრალოდ არ აქვს. მაგრამ თუ ამ სამ ნაბიჯს გადადგამ, შენი თმის მდგომარეობა აუცილებლად გაუმჯობესდება და თან 3-ჯერ უფრო სწრაფად.</p>
        <ol aria-label="თმის მოვლის სამი ნაბიჯი" className="!my-8 space-y-4 sm:!my-10">
            <li className="relative grid gap-4 rounded-2xl border border-gold/20 bg-white/50 p-6 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:p-8">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-display text-xl text-oxblood">1</span>
              <div className="space-y-4">
                <h3 className="font-display text-[1.35rem] leading-snug text-oxblood sm:text-2xl">არ გადატვირთო თმა მძიმე ზეთებითა და ნიღბებით</h3>
                <p className="text-[1.05rem] leading-[1.85]">როცა ძირები სუსტია, მძიმე საშუალებები თმას კიდევ უფრო ამძიმებს და ცვენას აჩქარებს.</p>
                <p className="border-l-2 border-gold/60 pl-4 text-[1.05rem] font-medium leading-[1.8] text-oxblood">აირჩიე მსუბუქი მოვლა.</p>
              </div>
            </li>
            <li className="relative grid gap-4 rounded-2xl border border-gold/20 bg-white/50 p-6 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:p-8">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-display text-xl text-oxblood">2</span>
              <div className="space-y-4">
                <h3 className="font-display text-[1.35rem] leading-snug text-oxblood sm:text-2xl">იყავი ფრთხილი თმის შეკვრისას</h3>
                <p className="text-[1.05rem] leading-[1.85]">დედების უმეტესობა თმას მჭიდროდ იკრავს, რომ ბავშვს ხელი არ შეუშალოს. მჭიდრო შეკვრა კი საფეთქლებთან ძირებს კიდევ უფრო ასუსტებს.</p>
                <p className="border-l-2 border-gold/60 pl-4 text-[1.05rem] font-medium leading-[1.8] text-oxblood">გამოიყენე რბილი სამაგრი და თმა თავისუფლად დაიჭირე.</p>
              </div>
            </li>
            <li className="relative grid gap-4 rounded-2xl border border-gold/20 bg-white/50 p-6 sm:grid-cols-[3rem_1fr] sm:gap-6 sm:p-8">
              <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 font-display text-xl text-oxblood">3</span>
              <div className="space-y-4">
                <h3 className="font-display text-[1.35rem] leading-snug text-oxblood sm:text-2xl">შეავსე ორგანიზმის მარაგი შიგნიდან</h3>
                <p className="text-[1.05rem] leading-[1.85]">იმისთვის, რომ საფეთქლებთან სწრაფად ამოვიდეს ახალი, ძლიერი თმა და არსებული ღერებიც გამკვრივდეს, ბოლქვს პირდაპირი, სწრაფად შეწოვადი კვება სჭირდება.</p>
                
              </div>
            </li>
        </ol>
        <h2 className="pt-6 font-display text-2xl leading-snug text-oxblood sm:text-3xl">როგორ დაგეხმარება THAMRA Nano Collagen Hair Active Da-1?</h2>
        <p>როდესაც პატარა გყავს, არც დრო გაქვს და არც ენერგია, ცალ-ცალკე არჩიო, რა აკლია შენს თმას და როგორ შეივსო დეფიციტები.</p>
        <p>THAMRA Nano Collagen Hair Active Da-1 ერთ უგემრიელეს სასმელში აერთიანებს ყველა იმ ბუნებრივ ვიტამინს, მინერალს და საშენ მაღალშეწოვად ცილას, რომელიც მშობიარობის შემდეგ შენი თმის სრული აღდგენისთვის გჭირდება.</p>
        <figure className="mx-auto max-w-2xl"><Image src="/blog/postpartum/drinking-thamra.webp" width={941} height={1671} alt="THAMRA-ს სასმელი" unoptimized className="h-auto w-full rounded-sm" /></figure>
        <p>ნახე, როგორ მუშაობს თითოეული კომპონენტი დედობის პირველ თვეებში:</p>
        <p>ნანოკოლაგენის პეპტიდები (3,000 მგ): მიკრო-ნაწილაკებად დაშლილი ცილა, რომელსაც ორგანიზმი სრულად ითვისებს. მშობიარობის შემდეგ ის ავსებს ორგანიზმში შემცირებულ კოლაგენის მარაგს, ამაგრებს თმის ძირებს და საფეთქლებთან ახალი, ძლიერი ღერების ამოსვლას ეხმარება.</p>
        <p>ჰიდროლიზებული კერატინი HNS (500 მგ): ბიო-აქტიური ცილა, რომელიც უშუალოდ თმის ღერის სტრუქტურას აშენებს. ის ამცირებს მშობიარობის შემდგომ ინტენსიურ ცვენას, ავსებს დაზიანებულ უბნებს და თითოეულ ღერს სიმტკიცეს მატებს.</p>
        <p>დაპატენტებული ბიოტინი Lustriva® (200 მკგ): ბიოტინისა და სილიციუმის კლინიკურად დადასტურებული ფორმა. ის ასქელებს უკვე არსებულ თმას, რის შედეგადაც საფეთქლებთან შეთხელებული ადგილები ივსება და თმას ძველი მოცულობა უბრუნდება.</p>
        <p>ლიპოსომური ვიტამინი D3 (25 მკგ) და ლიპოსომური ვიტამინი C (75 მგ): დაცულ ლიპოსომურ გარსში მოთავსებული ვიტამინები უჯრედებამდე დანაკარგის გარეშე აღწევს. D3 აღვიძებს მიძინებულ თმის ბოლქვებს, ხოლო ვიტამინი C აორმაგებს ნანოკოლაგენის ათვისებას და გამოფიტულ ორგანიზმს ენერგიას მატებს.</p>
        <p>სუფთა ელემენტური თუთია (15 მგ) და ვიტამინი B5 (28 მგ): აუცილებელი მიკროელემენტები თმის ფოლიკულის სიჯანსაღისთვის. თუთია აჩერებს ცვენას და აჩქარებს რეგენერაციას, ვიტამინი B5 კი იცავს თმას მტვრევადობისგან.</p>
        <p>ჰიალურონის მჟავა (120 მგ): ტენიანობის შემანარჩუნებელი ბუნებრივი კომპონენტი. ის აქრობს მშობიარობის შემდეგ გაჩენილ სიმშრალეს, არბილებს თმას და ბუნებრივ ბზინვარებას უბრუნებს.</p>
        <p>L-თიანინი (200 მგ): მწვანე ჩაის ბუნებრივი ამინომჟავა. უძილო ღამეებისა და მუდმივი დაძაბულობის ფონზე ის ამშვიდებს ნერვულ სისტემას ძილიანობის გარეშე და იცავს თმის ძირებს სტრესით გამოწვეული შეთხელებისგან.</p>
        <figure className="mx-auto max-w-2xl"><div className="relative overflow-hidden rounded-sm" style={{ aspectRatio: "905 / 1151" }}><Image src="/blog/postpartum/six-month-progress.webp" width={941} height={1671} alt="თმის მდგომარეობა მიღებამდე და ექვსი თვის შემდეგ" unoptimized className="absolute h-auto max-w-none" style={{ width: "103.978%", left: "-1.989%", top: "-22.589%" }} /></div><figcaption className="mt-3 text-sm text-read">THAMRA ნანო-კოლაგენის ჰეარ აქტივის მიღებიდან 6 თვის შემდეგ.</figcaption></figure>
        <p>პირველ ცვლილებას, როცა დაბანისას ნაკლები თმა გრჩება ხელში, უკვე მე-3–4 კვირას შეამჩნევ.</p>
        <p>თმის სრულად შესავსებად და ძველი მოცულობის დასაბრუნებლად კი 3-6 თვიანი კურსია საჭირო.</p>
        <h2 className="pt-6 font-display text-2xl leading-snug text-oxblood sm:text-3xl">დაიწყე შენი თმის აღდგენა დღესვე</h2>
        <p>აირჩიე შენთვის სასურველი კურსი და გადადი შესაკვეთად:</p>
        <h3 className="pt-6 font-display text-2xl leading-snug text-oxblood sm:text-3xl">✨ სრული 3-თვიანი კურსი (რეკომენდებული არჩევანი)</h3>
        <p>3 შეფუთვა (90 პორცია) სრული ტრანსფორმაციისთვის</p>
        <p>თმის ბოლქვს სრული აღდგენისა და ახალი, მკვრივი ღერების ჩამოსაყალიბებლად 12 კვირა სჭირდება. 3-თვიანი კურსის არჩევისას თმას სრულყოფილად აწვდი ყველა საჭირო კომპონენტს და იღებ მაქსიმალურ, მყარ შედეგს.</p>
        <p className="font-semibold">ფასი: {getProduct(BUNDLE_3M_ID)!.price} ₾</p>
        <Link className="inline-flex rounded-sm bg-oxblood px-6 py-3 text-white" href={`/checkout?plan=${BUNDLE_3M_ID}`}>👉 შეუკვეთე 3-თვიანი სრული კურსი აქ</Link>
        <h3 className="pt-6 font-display text-2xl leading-snug text-oxblood sm:text-3xl">🌿 1-თვიანი საწყისი კურსი</h3>
        <p>1 შეფუთვა (30 პორცია) პირველი ნაბიჯისთვის</p>
        <p>თუ გსურს, ჯერ გამოსცადო პროდუქტი, შეაფასო კენკრის არომატი და დაინახო პირველი ცვლილებები: შემცირებული ცვენა და თმის სირბილე.</p>
        <p className="font-semibold">ფასი: {getProduct(CATALOG_ID)!.price} ₾</p>
        <Link className="inline-flex rounded-sm bg-oxblood px-6 py-3 text-white" href={`/checkout?plan=${CATALOG_ID}`}>👉 შეუკვეთე 1-თვიანი კურსი აქ</Link>
      </article>
    <RelatedBlogs path="/blog/postpartum-hair-loss" />
    </main>
  );
}
