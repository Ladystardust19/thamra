import BlogConsultation from "../BlogConsultation";
import FormulaDetails from "./FormulaDetails";
import VenicePrograms from "./VenicePrograms";
import Image from "next/image";
import Link from "next/link";
import { FlowerLotusIcon, BrainIcon, BowlFoodIcon, ScissorsIcon, DropIcon, CrownIcon, ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import JsonLd from "@/components/JsonLd";
import RelatedBlogs from "../RelatedBlogs";
import { pageMetadata, SITE_URL, WOMEN_HAIR_LOSS_ARTICLE } from "@/lib/seo";
import { womenHairLossArticle } from "../article-details";
const {title,description,cover}=womenHairLossArticle;
const page=pageMetadata(WOMEN_HAIR_LOSS_ARTICLE,title,description,cover);
export const metadata={...page,openGraph:{...page.openGraph,type:"article" as const}};
const sectionHeader = "!mt-16 flex scroll-mt-28 items-center gap-4 border-t border-gold/40 pt-8 sm:!mt-20";
const sectionHeading = "min-w-0 font-display text-2xl font-bold leading-snug text-oxblood sm:text-3xl";

export default function WomenHairLossPage(){
return <main className="bg-cream px-5 pb-20 pt-28 sm:pt-32">
<JsonLd data={{"@context":"https://schema.org","@type":"BlogPosting",headline:title,description,url:SITE_URL+WOMEN_HAIR_LOSS_ARTICLE,mainEntityOfPage:SITE_URL+WOMEN_HAIR_LOSS_ARTICLE,inLanguage:"ka",author:{"@type":"Organization",name:"THAMRA",url:SITE_URL},publisher:{"@type":"Organization",name:"THAMRA","@id":SITE_URL+"/#organization"}}} />
<article className="mx-auto max-w-3xl space-y-8 font-body text-[17px] leading-[1.9] text-read sm:text-lg [&>header+p]:!mt-5">
<h1 className="max-w-[20ch] font-display font-normal text-[clamp(2.3rem,5vw,3.7rem)] leading-[1.2] text-oxblood">{title}</h1>
<figure className="!my-10 overflow-hidden rounded-2xl">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/blog/women-hair-loss/hero-1200.webp" srcSet="/blog/women-hair-loss/hero-480.webp 480w, /blog/women-hair-loss/hero-768.webp 768w, /blog/women-hair-loss/hero-1200.webp 1122w" sizes="(max-width:808px) calc(100vw - 40px),768px" width={1122} height={1402} alt="თმის ცვენა ქალებში" fetchPriority="high" decoding="async" className="h-auto w-full" /></figure>
<nav aria-label="ბლოგის სარჩევი" className="!my-9 flex flex-wrap gap-3">{[["cause-1","ჰორმონები"],["cause-2","სტრესი"],["cause-3","კვება"],["cause-4","დაზიანება"],["nano-formula","Nano Collagen"],["venice-formula","Venice"],["courses","აირჩიე კურსი"]].map(([id,label])=><a key={id} href={"#"+id} className="rounded-full border border-gold/30 bg-paper px-4 py-3 text-sm text-oxblood transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2">{label}</a>)}</nav>
<p>თმის ცვენა ქალებში ბევრად უფრო ფართო და მრავალმხრივი თემაა, ვიდრე ერთი კონკრეტული ვიტამინის ნაკლებობა. ქალის ორგანიზმი მუდმივად გადის ბიოლოგიურ, ჰორმონალურ და ემოციურ ცვლილებებს, თმა კი ამ პროცესებზე პირველი რეაგირებს.</p>
<p>კლინიკური მონაცემებით, დღეში 50-დან 100-მდე ღერის დაკარგვა სრულიად ბუნებრივი განახლების ნაწილია. მაგრამ როცა სავარცხელზე დარჩენილი თმა ყოველდღიურად იმატებს, ხოლო თმის საერთო მოცულობა თვალსაჩინოდ მცირდება, სხეული კონკრეტულ სიგნალს გვიგზავნის.</p>
<p>კლინიკური კვლევები აჩვენებს, რომ ქალებში თმის შეთხელებას თითქმის ყოველთვის ოთხი ძირითადი ფაქტორი იწვევს:</p>
<header id="cause-1" className={sectionHeader}><span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/25 bg-paper text-oxblood"><FlowerLotusIcon weight="duotone" size={32} /></span><h2 className={sectionHeading}>1. ჰორმონალური გარდაქმნები</h2></header>
<p>ესტროგენები იცავენ თმის ფოლიკულს და ახანგრძლივებენ ღერის სიცოცხლის ციკლს. როდესაც მათი დონე იცვლება, თმა მგრძნობიარე ხდება. ეს განსაკუთრებით თვალსაჩინოა ორი პერიოდის დროს: როცა იწყება <Link href="/blog/postpartum-hair-loss" className="font-medium text-oxblood underline decoration-gold underline-offset-4">თმის ცვენა ორსულობის შემდგომ</Link> და მაშინ, როცა შეინიშნება <Link href="/blog/menopause-hair-volume" className="font-medium text-oxblood underline decoration-gold underline-offset-4">თმის შეთხელება მენოპაუზის დროს</Link>.</p>
<header id="cause-2" className={sectionHeader}><span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/25 bg-paper text-oxblood"><BrainIcon weight="duotone" size={32} /></span><h2 className={sectionHeading}>2. ნერვული სისტემის გადატვირთვა</h2></header>
<p>ხანგრძლივი დაძაბულობა, უძილობა და მუდმივი პასუხისმგებლობა ზრდის კორტიზოლის დონეს. კორტიზოლი ავიწროებს კაპილარებს თმის ბოლქვის გარშემო, რის გამოც ბოლქვს საკვები აღარ მიეწოდება. სწორედ ასე ყალიბდება <Link href="/blog/stress-hair-loss" className="font-medium text-oxblood underline decoration-gold underline-offset-4">სტრესით გამოწვეული თმის ცვენა</Link>, რომელიც ხშირად გადაღლიდან ორი-სამი თვის შემდეგ იჩენს თავს.</p>
<header id="cause-3" className={sectionHeader}><span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/25 bg-paper text-oxblood"><BowlFoodIcon weight="duotone" size={32} /></span><h2 className={sectionHeading}>3. კვებითი დეფიციტი და წონის სწრაფი კლება</h2></header>
<p>თმის ბოლქვი სხეულის ერთ-ერთი ყველაზე სწრაფად მომუშავე ნაწილია, რომელსაც უწყვეტად სჭირდება ამინომჟავები, თუთია, D ვიტამინი და B ჯგუფის ელემენტები. მკაცრი დიეტების ან სწრაფი გახდომის დროს (მაგალითად, როცა ფიქსირდება <Link href="/blog/ozempic-hair-loss" className="font-medium text-oxblood underline decoration-gold underline-offset-4">თმის ცვენა ოზემპიკის დროს</Link>), ორგანიზმი ზოგავს რესურსს და თმის კვებას დროებით აჩერებს.</p>
<header id="cause-4" className={sectionHeader}><span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-gold/25 bg-paper text-oxblood"><ScissorsIcon weight="duotone" size={32} /></span><h2 className={sectionHeading}>4. სტრუქტურული და ქიმიური დაზიანება</h2></header>
<p>ხშირი გაღიავება, შეღებვა და მაღალი ტემპერატურა არღვევს თმის ღერის დამცავ გარსს. ამ დროს იწყება <Link href="/blog/bleached-hair-care" className="font-medium text-oxblood underline decoration-gold underline-offset-4">შეღებილი თმის მტვრევადობა</Link>, ღერი შუა გზაში წყდება და თმა კარგავს საერთო სიმკვრივეს.</p>
<figure className="!my-10 mx-auto max-w-[600px]"><Image src="/blog/women-hair-loss/hair-shaft.webp" width={1200} height={1200} alt="თმის ღერის გლუვი და დაზიანებული ზედაპირი" unoptimized className="h-auto w-full rounded-2xl" /><figcaption className="mt-4 text-center text-sm leading-relaxed text-read"><em>თმის ღერის გლუვი და დაზიანებული ზედაპირის ილუსტრაცია.</em></figcaption></figure>
<p>ქალების უმეტესობა ცდილობს პრობლემის მოგვარებას ერთი კონკრეტული საშუალებით: სვამს მხოლოდ ბიოტინს ან იყენებს ცვენის საწინააღმდეგო შამპუნს. მაგრამ რადგან თმის ცვენა ქალებში ერთდროულად რამდენიმე მექანიზმს უკავშირდება, ცალმხრივი მიდგომა ხშირად უშედეგოა.</p>
<p>გარეგანი მოვლა მხოლოდ ღერის ზედაპირს აუმჯობესებს, ჩვეულებრივი აბების დიდი ნაწილი კი საჭმლის მომნელებელ სისტემაში იშლება და თმის ბოლქვამდე ვერ აღწევს.</p>
<p>სწორედ ამიტომ, THAMRA-ს გუნდმა (ბიოქიმიკოს ანდრეს ვან რიეზენთან, ნევროლოგ ლაშა ჯაყელთან და გინეკოლოგ მაია სიდამონიშვილთან თანამშრომლობით) შევქმენით ორი მიზანმიმართული ფორმულა ქალის ცხოვრების სხვადასხვა ეტაპისთვის.</p>
<header id="nano-formula" className={sectionHeader}>
  <DropIcon aria-hidden="true" weight="duotone" size={36} className="shrink-0 text-oxblood" />
  <h2 className={sectionHeading}>THAMRA Nano Collagen Hair Active Da-1</h2>
</header>
<figure className="!my-10 mx-auto max-w-[440px]"><Image src="/blog/women-hair-loss/nano-collagen-drink.webp" width={1122} height={1402} alt="THAMRA Nano Collagen-ის შეფუთვა და სასმელი" unoptimized className="h-auto w-full rounded-2xl" /></figure>
<p>თუ შენი თმის ცვენა უკავშირდება გადაღლას, უძილობას, წონის კლებას, ორსულობის შემდგომ პერიოდს ან შეღებვით გამოწვეულ სისუსტეს, ეს ყოველდღიური სასმელი კომპლექსი ოთხი მიმართულებით მუშაობს:</p>
<FormulaDetails formula="nano" />
<header id="venice-formula" className={sectionHeader}>
  <FlowerLotusIcon aria-hidden="true" weight="duotone" size={36} className="shrink-0 text-oxblood" />
  <h2 className={sectionHeading}>THAMRA Venice Hair Elixir</h2>
</header>
<figure className="!my-10 mx-auto max-w-[440px]"><Image src="/blog/women-hair-loss/venice-hair-elixir.webp" width={1122} height={1402} alt="THAMRA Venice Hair Elixir" unoptimized className="h-auto w-full rounded-2xl" /></figure>
<p>თუ თმის შეთხელება და მოცულობის კარგვა ჰორმონალურ ცვლილებებს უკავშირდება, ორგანიზმს სჭირდება სპეციალიზებული, ჰორმონალურ ბალანსზე მორგებული მხარდაჭერა:</p>
<FormulaDetails formula="venice" />
<header className={sectionHeader}><h2 className={sectionHeading}>როდის ჩანს ცვლილება?</h2></header>
<figure id="course-results" className="!mb-12 !mt-6 scroll-mt-28"><Image src="/blog/women-hair-loss/course-comparison.webp" width={1184} height={717} alt="თმის შედარება თამრას კურსის დაწყებამდე და სამი თვის შემდეგ" unoptimized className="h-auto w-full rounded-2xl" /><figcaption className="mt-4 text-center text-sm leading-relaxed text-read"><em>თამრას კურსის დაწყებამდე | თამრას კურსის 3 თვის შემდეგ</em></figcaption></figure>
<p>თმის ბოლქვის სრულ განახლებასა და ახალი, მკვრივი ღერების ამოსვლას 12 კვირა სჭირდება. პირველ 3–4 კვირაში მცირდება ცვენა და თმა უფრო ელასტიური ხდება, ხოლო სრული 3-თვიანი კურსის გავლის შემდეგ სარკეში უკვე თვალსაჩინოა რეალური სიმკვრივე და მოცულობა.</p>
<div id="courses" className="!my-12 grid scroll-mt-28 gap-5 md:grid-cols-2"><section className="flex flex-col rounded-2xl bg-oxblood p-6 text-cream-soft sm:p-8"><CrownIcon aria-hidden="true" weight="duotone" size={30} className="mb-5" /><h2 className="mb-5 font-display text-2xl leading-snug">THAMRA Nano Collagen Hair Active Da-1 (სრული 3-თვიანი კურსი)</h2>
<p className="mb-5 text-base leading-[1.85]">3 შეფუთვა · 90 პორცია</p>
<p className="mb-5 text-base leading-[1.85]">ახალი, სქელი თმის ამოსვლას 12 კვირა სჭირდება. 3-თვიანი კურსით თმას ბოლომდე აღადგენ, ძველ მოცულობას დაიბრუნებ და ზოგავ 67,5 ₾-ს (-25%).</p>
<ul className="!my-7 space-y-5 ">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">სრული 12 კვირა თმის გასასქელებლად.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">სულ 2,25 ₾ დღეში.</li>
</ul>
<p className="mb-5 text-base leading-[1.85]"><del className="mr-3 text-lg opacity-70">270 ₾</del> 202,5 ₾</p>
<Link href="/checkout?plan=nano-collagen-3m" className="mt-auto flex min-h-14 items-center justify-between gap-3 rounded-lg border border-current px-4 py-3 text-base">შეუკვეთე 3-თვიანი კურსი<ArrowUpRightIcon aria-hidden="true" size={20} /></Link>
</section><section className="flex flex-col rounded-2xl border border-gold/30 bg-paper p-6 sm:p-8"><DropIcon aria-hidden="true" weight="duotone" size={30} className="mb-5 text-oxblood" /><h2 className="mb-5 font-display text-2xl leading-snug text-oxblood">THAMRA Nano Collagen Hair Active Da-1</h2>
<p className="mb-5 text-base leading-[1.85]">1 შეფუთვა · 30 პორცია</p>
<p className="mb-5 text-base leading-[1.85]">პირველი ნაბიჯისთვის, როცა გინდა ცვენის შემცირება, თმის დარბილება და ბუნებრივი ბზინვარების დაბრუნება.</p>
<ul className="!my-7 space-y-5 ">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">30 დღე თმის ძირების გასაძლიერებლად.</li>
</ul>
<p className="mb-5 text-base leading-[1.85]">90 ₾ (3 ₾ დღეში)</p>
<Link href="/checkout?plan=nano-collagen" className="mt-auto flex min-h-14 items-center justify-between gap-3 rounded-lg border border-current px-4 py-3 text-base">შეუკვეთე 1-თვიანი კურსი<ArrowUpRightIcon aria-hidden="true" size={20} /></Link>
</section></div><VenicePrograms />
<ul className="!my-7 space-y-5 rounded-xl border border-gold/25 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">1. National Center for Biotechnology Information (NCBI / PubMed Central) · Do you have hair loss or hair shedding? (დღიური ნორმისა და თმის ცვენის განმასხვავებელი კლინიკური კრიტერიუმები).</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">2. National Library of Medicine (NLM) · Evaluation and diagnosis of hair loss in women (ქალებში თმის ცვენის ოთხი ძირითადი მიზეზის მიმოხილვა).</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-2 block text-lg font-bold text-oxblood">3. Journal of Clinical and Aesthetic Dermatology · The Role of Vitamins and Minerals in Hair Loss:</strong> A Review (ნუტრიციული დეფიციტების, D3 ვიტამინისა და თუთიის გავლენა თმის ბოლქვის ფუნქციონირებაზე).</li>
</ul>
<BlogConsultation />
</article><RelatedBlogs path={WOMEN_HAIR_LOSS_ARTICLE} /></main>;
}