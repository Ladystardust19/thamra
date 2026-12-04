import BlogConsultation from "../BlogConsultation";
import { DropIcon, LightningIcon, PlantIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { Crown, Sprout, ArrowUpRight } from "lucide-react";
import ForestVisual from "./ForestVisual";
import JsonLd from "@/components/JsonLd";
import RelatedBlogs from "../RelatedBlogs";
import { pageMetadata, SITE_URL, THICKER_HAIR_ARTICLE } from "@/lib/seo";
import { thickerHairArticle } from "../article-details";
const {title,description,cover}=thickerHairArticle;
const page=pageMetadata(THICKER_HAIR_ARTICLE,title,description,cover);
export const metadata={...page,openGraph:{...page.openGraph,type:"article" as const}};
export default function ThickerHairPage(){
return <main className="bg-cream px-5 pb-20 pt-28 sm:pt-32">
<JsonLd data={{"@context":"https://schema.org","@type":"BlogPosting",headline:title,description,image:SITE_URL+cover,url:SITE_URL+THICKER_HAIR_ARTICLE,mainEntityOfPage:SITE_URL+THICKER_HAIR_ARTICLE,inLanguage:"ka",author:{"@type":"Organization",name:"THAMRA",url:SITE_URL},publisher:{"@type":"Organization",name:"THAMRA","@id":SITE_URL+"/#organization"}}} />
<article className="mx-auto max-w-3xl space-y-7 font-body text-[17px] leading-[1.9] text-read sm:text-lg [&>p]:mx-auto [&>p]:max-w-[42rem]">
<h1 className="max-w-[20ch] font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.2] text-oxblood">{title}</h1>
<figure className="!my-10 overflow-hidden rounded-2xl">{/* eslint-disable-next-line @next/next/no-img-element */}
<img src="/blog/hair-thickening/hero-1200.webp" srcSet="/blog/hair-thickening/hero-480.webp 480w, /blog/hair-thickening/hero-768.webp 768w, /blog/hair-thickening/hero-1200.webp 1200w, /blog/hair-thickening/hero-1600.webp 1600w" sizes="(max-width: 808px) calc(100vw - 40px), 768px" width={1600} height={2000} alt="თმის სიხშირე და ძირები ახლო კადრში" fetchPriority="high" decoding="async" className="h-auto w-full" /></figure>
<nav aria-label="ბლოგის სარჩევი" className="!my-8 flex flex-wrap gap-3">
{[["stage-1","გარემოს აღდგენა"],["stage-2","ბოლქვის გააქტიურება"],["stage-3","ღერის გასქელება"],["courses","აირჩიე კურსი"],["sources","კვლევები"]].map(([id,label])=><a key={id} href={"#"+id} className="rounded-full border border-gold/30 bg-paper px-4 py-3 text-sm text-oxblood hover:bg-white">{label}</a>)}
</nav>
<p className="">როცა თმის გახშირებაზე ვფიქრობთ, უმეტესობას ერთი სურათი გვიდგას თვალწინ: თავზე ახალი, პატარა თმების („ანტენების“) ამოსვლა. მაგრამ თუ ტრიქოლოგიურ კვლევებს ჩავუღრმავდებით, აღმოვაჩენთ ერთ საინტერესო ფაქტს, რომელზეც იშვიათად საუბრობენ.</p>
<p className="">ადამიანს დაბადებიდან განსაზღვრული რაოდენობის თმის ფოლიკული (კანის სიღრმეში არსებული პატარა „ბუდე“, საიდანაც თმა იზრდება) აქვს. ჩვენ ვერ შევქმნით ახალ ფოლიკულებს იქ, სადაც ისინი ბუნებრივად არ არსებობს. სამაგიეროდ, შეგვიძლია გავაკეთოთ ორი რამ, რაც ვიზუალურად და ხელის შეხებით თმას ორჯერ უფრო ხშირს გახდის:</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/25 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">1. გავაღვიძოთ „მძინარე“ ფოლიკულები:</strong> თავის კანზე ბევრი ფოლიკული დროებით გაჩერებულია და ახალ ღერს აღარ უშვებს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">2. გავაფართოოთ უკვე არსებული ღერის დიამეტრი:</strong> თუ თითოეული ღერი სისქეში თუნდაც 15%-ით მოიმატებს, მთლიანი თმის მოცულობა საგრძნობლად იზრდება.</li>
</ul>
<p className="!my-10 border-l-2 border-gold pl-5 font-display text-xl leading-[1.8] text-oxblood sm:text-2xl">წარმოიდგინე ტყე. ტყე მაშინ კი არ არის ხშირი, როცა იქ სუსტი, წვრილი ყლორტები ამოდის, არამედ მაშინ, როცა ნიადაგი ნოყიერია და თითოეული ხე მსხვილი და ძლიერი იზრდება.</p>
<p className="">თუ წლებია ცდილობ თმის გახშირებას, მაგრამ შედეგი დროებითია, მიზეზი ხშირად სამ ყოველდღიურ ფაქტორში იმალება:</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/25 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">„გამომშრალი ნიადაგი“ ფოლიკულის გარშემო:</strong> თმის ფოლიკული მოთავსებულია კანის ღრმა ფენაში, დერმაში, რომელიც კოლაგენისა და ჰიალურონის ბადისგან შედგება. როცა ეს ბადე თხელდება და შრება, ფოლიკულს აღარ აქვს საყრდენი, ის იკუმშება და მისგან მხოლოდ თხელი, სუსტი ღერი ამოდის.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">ბოლქვის კვების შესუსტება:</strong> ფოლიკულის ყველაზე ქვედა ნაწილი, თმის ბოლქვი (სადაც უჯრედები მრავლდება), უწვრილესი კაპილარებით იკვებება. გადაღლის, უძილობისა და დაძაბულობის დროს ეს კაპილარები ვიწროვდება. ბოლქვს აღარ მიეწოდება საკვები და ფოლიკული ახალი ღერის ამოყვანას აჩერებს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">შენების მასალის დეფიციტი:</strong> თმის ღერის გასამსხვილებლად ბოლქვს სჭირდება სპეციფიკური ამინომჟავები და მინერალები. ჩვეულებრივი საკვებიდან და სტანდარტული აბებიდან ეს ნივთიერებები ხშირად ბოლომდე ვერ შეიწოვება.</li>
</ul>
<ForestVisual />
<p className="">სანამ შიდა კვებაზე გადავალთ, სამი მარტივი ჩვევა დაგეხმარება, რომ თავის კანს სუნთქვის საშუალება მისცე:</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/25 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">გაათავისუფლე ფოლიკულის ფორები:</strong> კვირაში ერთხელ გამოიყენე თავის კანის სპეციალური გამწმენდი ან რბილი სკრაბი. სტაილინგის საშუალებები და ცხიმის ნარჩენები ხშირად ახშობს ფოლიკულის გამოსასვლელს და აფერხებს ახალი ღერების ამოსვლას.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">შეცვალე თმის გაყოფის ხაზი:</strong> თუ წლების განმავლობაში თმას ზუსტად ერთსა და იმავე ადგილას იყოფ, იმ ზონაში ფოლიკულები სუსტდება და მზის სხივებისგანაც მეტად ზიანდება. პერიოდულად შეცვალე გამყოფი ხაზი, რომ ძირებმა დაისვენოს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">მიეცი ბოლქვს სწორი „საწვავი“:</strong> გარეგანი სტიმულაცია მხოლოდ მაშინ მუშაობს, როცა სისხლის მიმოქცევით თმის ბოლქვამდე საკმარისი რაოდენობით მიდის საშენი ცილები და ვიტამინები.</li>
</ul>
<figure id="drink" className="!my-12 mx-auto max-w-[440px] scroll-mt-28"><Image src="/blog/hair-thickening/morning-drink.webp" width={1122} height={1402} alt="THAMRA Nano Collagen-ის სასმელი" quality={90} sizes="(max-width:480px) calc(100vw - 40px),440px" className="h-auto w-full rounded-2xl" /></figure>
<p className="">როდესაც კანადელ ბიოქიმიკოს ანდრეს ვან რიეზენთან და ნევროლოგ ლაშა ჯაყელთან ერთად THAMRA Nano Collagen Hair Active Da-1-ს ვქმნიდით, მიზნად დავისახეთ, რომ თმის გახშირების პროცესი ერთიან ბიოლოგიურ სისტემად გვექცია.</p>
<p className="">ნაცვლად იმისა, რომ ცალ-ცალკე ვიტამინები გესვა, ფორმულა სამ თანმიმდევრულ ეტაპად მუშაობს:</p>
<div id="stage-1" className="!mt-14 scroll-mt-28 border-t border-gold/30 pt-8"><div aria-hidden="true" className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-paper text-oxblood"><DropIcon weight="duotone" size={34} /></div><div aria-hidden="true" className="mb-6 flex gap-3"><Image src="/blog/nano-ingredients/nano-collagen-clean.webp" width={1122} height={1402} alt="" sizes="96px" className="h-28 w-24 rounded-xl border border-gold/20 object-cover" /><Image src="/blog/nano-ingredients/hyaluronic-acid-clean.webp" width={1122} height={1402} alt="" sizes="96px" className="h-28 w-24 rounded-xl border border-gold/20 object-cover" /><Image src="/blog/nano-ingredients/l-theanine-clean.webp" width={1122} height={1402} alt="" sizes="96px" className="h-28 w-24 rounded-xl border border-gold/20 object-cover" /></div><h2 className="font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">ეტაპი 1: ფოლიკულის გარშემო არსებული „ნიადაგის“ აღდგენა</h2></div>
<p className="">პირველ რიგში, საჭიროა იმ გარემოს გაჯანსაღება, სადაც თმის ფოლიკულია მოთავსებული. 3,000 მგ ნანოკოლაგენის პეპტიდები (რომლებიც მიკრო-ზომებამდეა დაშლილი სრული შეწოვისთვის) და 120 მგ ჰიალურონის მჟავა აღადგენს კანის შიდა ელასტიურობასა და ტენიანობას. პარალელურად, 200 მგ L-თეანინი ამშვიდებს ნერვულ სისტემას და ხსნის კაპილარების სტრესულ შევიწროებას, რომ საკვები ნივთიერებები დაუბრკოლებლად მივიდეს ბოლქვამდე.</p>
<div id="stage-2" className="!mt-14 scroll-mt-28 border-t border-gold/30 pt-8"><div aria-hidden="true" className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-paper text-oxblood"><LightningIcon weight="duotone" size={34} /></div><div aria-hidden="true" className="mb-6 flex gap-3"><Image src="/blog/nano-ingredients/vitamin-d3-clean.webp" width={1122} height={1402} alt="" sizes="96px" className="h-28 w-24 rounded-xl border border-gold/20 object-cover" /><Image src="/blog/nano-ingredients/vitamin-c-clean.webp" width={1122} height={1402} alt="" sizes="96px" className="h-28 w-24 rounded-xl border border-gold/20 object-cover" /><Image src="/blog/nano-ingredients/zinc-clean.webp" width={1122} height={1402} alt="" sizes="96px" className="h-28 w-24 rounded-xl border border-gold/20 object-cover" /></div><h2 className="font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">ეტაპი 2: თმის ბოლქვის გააქტიურება</h2></div>
<p className="">როცა გზა გახსნილია, საქმეში ერთვება უჯრედული სტიმულატორები, რომლებიც უშუალოდ ბოლქვზე მოქმედებენ. ლიპოსომური ვიტამინი D3 (25 მკგ) და ლიპოსომური ვიტამინი C (75 მგ) სპეციალურ დამცავ გარსშია მოთავსებული, რის გამოც დანაკარგის გარეშე აღწევს უჯრედებამდე. D3 რთავს ახალი ღერების ამოსვლის ფაზას, 15 მგ სუფთა თუთია კი უზრუნველყოფს ბოლქვის უჯრედების სწრაფ დაყოფას.</p>
<div id="stage-3" className="!mt-14 scroll-mt-28 border-t border-gold/30 pt-8"><div aria-hidden="true" className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-paper text-oxblood"><PlantIcon weight="duotone" size={34} /></div><div aria-hidden="true" className="mb-6 flex gap-3"><Image src="/blog/nano-ingredients/keratin-clean.webp" width={1122} height={1402} alt="" sizes="96px" className="h-28 w-24 rounded-xl border border-gold/20 object-cover" /><Image src="/blog/nano-ingredients/biotin-clean.webp" width={1122} height={1402} alt="" sizes="96px" className="h-28 w-24 rounded-xl border border-gold/20 object-cover" /><Image src="/blog/nano-ingredients/vitamin-b5-clean.webp" width={1122} height={1402} alt="" sizes="96px" className="h-28 w-24 rounded-xl border border-gold/20 object-cover" /></div><h2 className="font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">ეტაპი 3: თითოეული ღერის გასქელება და გამაგრება</h2></div>
<p className="">იმისთვის, რომ ამოსული და უკვე არსებული თმა მსხვილი და სავსე იყოს, ფორმულაში გაერთიანებულია 500 მგ ხსნადი კერატინი HNS, 200 მკგ დაპატენტებული ბიოტინი Lustriva® (ბიოტინისა და სილიციუმის კლინიკურად შესწავლილი ნაერთი, რომელიც ზრდის ღერის სისქეს) და 28 მგ ვიტამინი B5. შედეგად, თმა იძენს სიმძიმეს, აღარ იმუხტება და ვიზუალურად ბევრად ხშირი ხდება.</p>
<p className="">ეს პროცესი დღეში მხოლოდ 30 წამს ითხოვს: ჭიქა წყალში გახსნი ერთ საზომ კოვზს და სვამ.</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/25 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">პირველ 3–4 კვირაში შეამჩნევ, რომ დაბანისას ნაკლები თმა გცვივა, ხოლო თმის ძირები უფრო მკვრივი და ცოცხალია.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">მე-2 და მე-3 თვეს კი, როცა მიძინებული ფოლიკულებიდან ახალი ღერები წამოიზრდება, ხოლო ძველი ღერები დიამეტრში შეივსება, სარკეშიც და ხელის შეხებითაც იგრძნობ ნამდვილ, ბუნებრივ სიხშირეს.</li>
</ul>
<div id="courses" className="!my-12 grid scroll-mt-28 gap-5 md:grid-cols-2"><section className="flex flex-col rounded-2xl bg-oxblood p-6 text-cream-soft sm:p-8"><h2 className="mb-6 flex items-center gap-3 font-display text-2xl"><Crown aria-hidden="true" strokeWidth={1.2} className="h-6 w-6 shrink-0" />სრული 3-თვიანი კურსი</h2>
<p className="mb-5 text-base leading-[1.85]">3 შეფუთვა · 90 პორცია</p>
<p className="mb-5 text-base leading-[1.85]">ახალი, სქელი თმის ამოსვლას 12 კვირა სჭირდება. 3-თვიანი კურსით თმას ბოლომდე აღადგენ, ძველ მოცულობას დაიბრუნებ და ზოგავ 67,5 ₾-ს (-25%).</p>
<ul className="!my-7 space-y-5 ">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">სრული 12 კვირა თმის გასახშირებლად და გასასქელებლად.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">სულ 2,25 ₾ დღეში.</li>
</ul>
<p className="mb-5 text-base leading-[1.85]"><del className="mr-3 text-lg opacity-70">270 ₾</del> 202,5 ₾</p>
<Link href="/checkout?plan=nano-collagen-3m" className="mt-auto flex min-h-14 items-center justify-between gap-3 rounded-lg border border-current px-4 py-3 text-base">შეუკვეთე 3-თვიანი კურსი<ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" /></Link>
</section><section className="flex flex-col rounded-2xl border border-gold/30 bg-paper p-6 sm:p-8"><Sprout aria-hidden="true" className="mb-6 h-7 w-7 text-oxblood" />
<p className="mb-5 text-base leading-[1.85]">1 შეფუთვა · 30 პორცია</p>
<p className="mb-5 text-base leading-[1.85]">პირველი ნაბიჯისთვის, როცა გინდა ცვენის შემცირება, თმის დარბილება და ბუნებრივი ბზინვარების დაბრუნება.</p>
<ul className="!my-7 space-y-5 ">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">30 დღე თმის ძირების გასაძლიერებლად.</li>
</ul>
<p className="mb-5 text-base leading-[1.85]">90 ₾ (3 ₾ დღეში)</p>
<Link href="/checkout?plan=nano-collagen" className="mt-auto flex min-h-14 items-center justify-between gap-3 rounded-lg border border-current px-4 py-3 text-base">შეუკვეთე 1-თვიანი კურსი<ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" /></Link>
</section></div>
<div id="sources" className="scroll-mt-28" />
<ul className="!my-7 space-y-5 rounded-xl border border-gold/25 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]">1. Archives of Dermatological Research · A Randomized, Double-Blind, Placebo-Controlled Study Evaluating the Efficacy of an Oral Supplement Containing Inositol-Stabilized Arginine Silicate and Magnesium Biotinate (Lustriva®) on Hair Growth and Quality (ბიოტინისა და სილიციუმის კომპლექსის კლინიკური კვლევა თმის ღერის დიამეტრსა და სიმკვრივეზე).</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">2. Journal of Investigative Dermatology · Aging and Hair Follicle Miniaturization:</strong> The Role of Extracellular Matrix and Collagen (თმის ფოლიკულის გარშემო არსებული კოლაგენის სტრუქტურის როლი თმის სისქის შენარჩუნებაში).</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.9]"><strong className="mb-3 block text-lg font-medium text-oxblood">3. Journal of Clinical and Aesthetic Dermatology · The Role of Vitamins and Minerals in Hair Loss:</strong> A Review (D3 ვიტამინისა და თუთიის გავლენა თმის ბოლქვის აქტივაციასა და სიხშირეზე).</li>
</ul>
<BlogConsultation />
</article><RelatedBlogs path={THICKER_HAIR_ARTICLE} /></main>;
}