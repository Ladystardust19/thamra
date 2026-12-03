import Image from "next/image";
import Link from "next/link";
import { Crown, Sprout, ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import RelatedBlogs from "../RelatedBlogs";
import { pageMetadata, SITE_URL, HAIR_GROWTH_ARTICLE } from "@/lib/seo";
import { hairGrowthArticle } from "../article-details";
const { title, description, cover } = hairGrowthArticle;
const page = pageMetadata(HAIR_GROWTH_ARTICLE,title,description,cover);
export const metadata = {...page,openGraph:{...page.openGraph,type:"article" as const}};
export default function HairGrowthPage(){
return <main className="bg-cream px-5 pb-20 pt-28 sm:pt-32">
<JsonLd data={{"@context":"https://schema.org","@type":"BlogPosting",headline:title,description,image:SITE_URL+cover,url:SITE_URL+HAIR_GROWTH_ARTICLE,mainEntityOfPage:SITE_URL+HAIR_GROWTH_ARTICLE,inLanguage:"ka",author:{"@type":"Organization",name:"THAMRA",url:SITE_URL},publisher:{"@type":"Organization",name:"THAMRA","@id":SITE_URL+"/#organization"}}} />
<article className="mx-auto max-w-3xl space-y-6 font-body text-[17px] leading-[1.9] text-read sm:text-lg [&>p]:mx-auto [&>p]:max-w-[42rem]">
<h1 className="font-display text-[clamp(2rem,5vw,3.3rem)] leading-[1.2] text-oxblood [text-wrap:balance]">{title}</h1>
<figure className="!my-10"><Image src="/blog/hair-growth/hero.webp" alt="ქალი საკუთარ თმას აკვირდება" width={6691} height={4461} sizes="(max-width:768px) 100vw,768px" className="h-auto w-full rounded-xl" priority /></figure>
<nav aria-label="ბლოგის სარჩევი" className="!my-8 rounded-xl border border-gold/25 bg-paper p-5"><p className="mb-4 text-sm">ამ ბლოგში</p><ul className="space-y-3 text-sm"><li><a href="#section-1" className="underline decoration-gold underline-offset-4">როგორ მუშაობს თმის „შიდა საათი“</a></li><li><a href="#section-2" className="underline decoration-gold underline-offset-4">რატომ გვეჩვენება, რომ თმა საერთოდ აღარ იზრდება</a></li><li><a href="#section-3" className="underline decoration-gold underline-offset-4">3 მარტივი რამ, რაც თმას ზრდაში ეხმარება</a></li><li><a href="#section-4" className="underline decoration-gold underline-offset-4">როგორ ეხმარება THAMRA Nano Collagen Hair Active Da-1 თმას</a></li><li><a href="#section-5" className="underline decoration-gold underline-offset-4">რა ხდება 12 კვირის განმავლობაში</a></li><li><a href="#section-6" className="underline decoration-gold underline-offset-4">დაიწყე თმის 12-კვირიანი აღდგენის პროგრამა</a></li><li><a href="#section-7" className="underline decoration-gold underline-offset-4">გამოყენებული სამეცნიერო წყაროები:</a></li></ul></nav>
<p className="">ამერიკის დერმატოლოგიის აკადემიის მონაცემებით, ადამიანის თმა საშუალოდ <strong className="font-semibold">თვეში 1-დან 1.5 სანტიმეტრამდე</strong> იზრდება. მთელი წლის განმავლობაში ეს დაახლოებით 12-15 სანტიმეტრია.</p>
<p className="">ერთი შეხედვით, ყველაფერი მარტივადაა. მაგრამ ხშირად გადის თვეები, თმის ძირებს კი იღებავ და ამჩნევ, რომ იზრდება, მაგრამ მთლიანი სიგრძე თითქოს ერთ ადგილას გაიყინა.</p>
<p className="">რატომ ხდება ასე და რატომ სჭირდება თმის შეცვლას ყოველთვის რამდენიმე თვე? მოდი, სულ მარტივად ავხსნათ.</p>
<h2 id="section-1" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">როგორ მუშაობს თმის „შიდა საათი“</h2>
<p className="">წარმოიდგინე, რომ თავის კანზე დაახლოებით 100 000 პატარა მცენარე გაქვს დარგული. თითოეულ მათგანს თავისი განრიგი აქვს და სამ ეტაპს გადის:</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/20 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">ზრდის დრო:</strong> ეს ყველაზე გრძელი ეტაპია და წლობით გრძელდება. ამ დროს თმის ძირი ცოცხალია, იკვებება და თმა ყოველდღე პატარა ნაბიჯებით მიიწევს წინ.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">დასვენების მომზადება:</strong> დაახლოებით ორი კვირა თმა ჩერდება და ისვენებს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">განახლების დრო:</strong> ეს ეტაპი ზუსტად <strong className="font-semibold">სამი თვე (90 დღე)</strong> გრძელდება. ამ დროს ძველი, დასუსტებული ღერი თავის ადგილს უთმობს ახალს, კანის სიღრმეში კი ახალი ღერი იწყებს მომზადებას ამოსასვლელად.</li>
</ul>
<p className="">სწორედ ეს სამი თვეა მთავარი გასაღები. როცა თმისთვის რაიმე სასარგებლოს იწყებ, პირველ კვირას სარკეში ცვლილებას ვერ დაინახავ, რადგან ახალ ღერს კანის ზედაპირამდე ამოსასვლელად ზუსტად 12 კვირა სჭირდება.</p>
<ol aria-label="თმის ზრდის კალენდარი" className="!my-10 grid gap-4 sm:grid-cols-3"><li className="rounded-xl border border-gold/30 bg-paper p-5"><p className="text-sm text-gold-ink">1 თვე</p><div aria-hidden="true" className="my-5 flex h-24 items-end gap-2"><span className="w-1 rounded-full bg-oxblood" style={{height:"25px"}} /><span className="w-1 rounded-full bg-oxblood" style={{height:"28px"}} /><span className="w-1 rounded-full bg-oxblood" style={{height:"31px"}} /></div><p className="text-3xl text-oxblood">1–1.5 სმ</p><p className="mt-3 text-sm leading-relaxed">ძირების გამაგრება</p></li><li className="rounded-xl border border-gold/30 bg-paper p-5"><p className="text-sm text-gold-ink">3 თვე</p><div aria-hidden="true" className="my-5 flex h-24 items-end gap-2"><span className="w-1 rounded-full bg-oxblood" style={{height:"50px"}} /><span className="w-1 rounded-full bg-oxblood" style={{height:"53px"}} /><span className="w-1 rounded-full bg-oxblood" style={{height:"56px"}} /></div><p className="text-3xl text-oxblood">3–4.5 სმ</p><p className="mt-3 text-sm leading-relaxed">ახალი ღერების ამოსვლა და სისქის მატება</p></li><li className="rounded-xl border border-gold/30 bg-paper p-5"><p className="text-sm text-gold-ink">1 წელი</p><div aria-hidden="true" className="my-5 flex h-24 items-end gap-2"><span className="w-1 rounded-full bg-oxblood" style={{height:"90px"}} /><span className="w-1 rounded-full bg-oxblood" style={{height:"93px"}} /><span className="w-1 rounded-full bg-oxblood" style={{height:"96px"}} /></div><p className="text-3xl text-oxblood">12–15 სმ</p><p className="mt-3 text-sm leading-relaxed"></p></li></ol>
<h2 id="section-2" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">რატომ გვეჩვენება, რომ თმა საერთოდ აღარ იზრდება</h2>
<p className="">თუ თმა ძირებიდან ყოველთვე იზრდება, სად ქრება ეს სანტიმეტრები? ამის სამი მარტივი მიზეზი არსებობს:</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/20 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">თმა ბოლოებში ტყდება:</strong> თუ თმა გამომშრალია, შეღებილია ან ხშირად ისწორებ, ის ბოლოებში ზუსტად იმდენივეთი ტყდება, რამდენითაც ძირებიდან იზრდება. ამიტომ სიგრძე იგივე რჩება.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">დაღლილობა და სტრესი:</strong> როცა ცუდად გძინავს ან ბევრს ნერვიულობ, სხეული ენერგიას ზოგავს. ის მთელ ძალას გულსა და ტვინს ახმარს, თმას კი ეუბნება, რომ ცოტა ხნით დაისვენოს. ამ დროს თმა ზრდას აჩერებს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">„საშენი მასალის“ ნაკლებობა:</strong> თმა ცილისგან შენდება, როგორც სახლი აგურებისგან. როცა ორგანიზმს აკლია სწორი ცილა და ვიტამინები, ახალი ღერი სუსტი და თხელი ამოდის.</li>
</ul>
<h2 id="section-3" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">3 მარტივი რამ, რაც თმას ზრდაში ეხმარება</h2>
<p className="">ჩვენ ვერ ვაიძულებთ თმას, რომ ორჯერ უფრო სწრაფად გაიზარდოს, მაგრამ შეგვიძლია შევუქმნათ საუკეთესო პირობები:</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/20 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">მშვიდი ძილი:</strong> სწორედ ძილის დროს აღიდგენს სხეული ძალებს და უგზავნის თმის ძირებს ზრდის სიგნალს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">თავის კანის მსუბუქი მასაჟი:</strong> თმის ძირები საკვებს სისხლის მიმოქცევით იღებს. ყოველდღე სულ ორი-სამი წუთით თითებით მსუბუქი მასაჟი ძირებს „აღვიძებს“.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">სწორი კვება შიგნიდან:</strong> იმისთვის, რომ ახალი ღერი იყოს სქელი და არ გადატყდეს შუა გზაში, მას შიგნიდან სჭირდება ისეთი ვიტამინები და ცილები, რომლებსაც სხეული მარტივად შეითვისებს.</li>
</ul>
<figure className="!my-10 mx-auto max-w-[440px]"><Image src="/blog/ozempic/morning-ritual.webp" alt="THAMRA-ს სასმელის დილის რიტუალი" width={1080} height={1350} sizes="440px" className="h-auto w-full rounded-xl" /></figure>
<h2 id="section-4" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">როგორ ეხმარება THAMRA Nano Collagen Hair Active Da-1 თმას</h2>
<p className=""><strong className="font-semibold">THAMRA Nano Collagen Hair Active Da-1</strong> კანადელ ბიოქიმიკოს ანდრეს ვან რიეზენთან და ნევროლოგ ლაშა ჯაყელთან ერთად შეიქმნა იმისთვის, რომ თმის ძირებს მიეცეს ყველაფერი, რაც ზრდისა და სიმტკიცისთვის სჭირდება:</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/20 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">ნანოკოლაგენი (3,000 მგ) და კერატინი HNS (500 მგ):</strong> ეს ორი ცილა თმის მთავარი საშენი მასალაა. ისინი იმდენად პატარა ნაწილაკებად არის დაშლილი, რომ ორგანიზმი სრულად ითვისებს და ახალ ღერებს თავიდანვე სქელსა და ძლიერს აშენებს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">ლიპოსომური ვიტამინი D3 (25 მკგ) და ვიტამინი C (75 მგ):</strong> ვიტამინები მოთავსებულია სპეციალურ დამცავ გარსში, რომ გზაში არ დაიკარგოს და პირდაპირ თმის ძირებამდე მივიდეს. D3 ეხმარება მიძინებულ ძირებს გაღვიძებაში, ვიტამინი C კი კოლაგენის შეწოვას აძლიერებს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">ბიოტინი Lustriva® (200 მკგ):</strong> განსაკუთრებული ფორმა, რომელიც უკვე ამოსულ თმას ამკვრივებს და სისავსეს უბრუნებს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">ჰიალურონის მჟავა (120 მგ) და ვიტამინი B5 (28 მგ):</strong> აკავებს წყალს თმის ღერში, რომ ბოლოები აღარ გამოშრეს და აღარ გადატყდეს. ასე თმა სიგრძეს ინარჩუნებს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">L-თეანინი (200 მგ) და თუთია (15 მგ):</strong> L-თეანინი ამშვიდებს ნერვულ სისტემას ძილიანობის გარეშე, რომ სტრესმა თმის ზრდა არ შეაჩეროს, თუთია კი ძირებს ამაგრებს.</li>
</ul>
<figure id="hair-growth-results" className="!my-10 scroll-mt-28"><div className="overflow-hidden rounded-xl" style={{aspectRatio:"1122 / 1199"}}><Image src="/blog/hair-growth/three-month-comparison.webp" width={1122} height={1402} alt="თმის შედარება კურსის დაწყებამდე და სამი თვის შემდეგ" unoptimized className="h-auto w-full" /></div><figcaption className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center text-sm text-oxblood sm:text-base"><strong className="font-medium">კურსის დაწყებამდე</strong><span aria-hidden="true" className="text-gold-ink">|</span><strong className="font-medium">3 თვის შემდეგ</strong></figcaption></figure>
<h2 id="section-5" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">რა ხდება 12 კვირის განმავლობაში</h2>
<p className="">დღეში ერთხელ, ჭიქა წყალში გახსნი ერთ საზომ კოვზს და 30 წამში ასრულებ ამ მარტივ ჩვევას.</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/20 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">პირველ 3–4 კვირაში</strong> თმა უფრო რბილი და მტკიცე ხდება, ვარცხნისას კი ბევრად ნაკლები ღერი ტყდება.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">12 კვირის (3 თვის) ბოლოს</strong> კი, როცა თმის განახლების ციკლი სრულდება, სარკეში უკვე კარგად ჩანს ახალი ღერებიც და მომატებული სიგრძეც.</li>
</ul>
<h2 id="section-6" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">დაიწყე თმის 12-კვირიანი აღდგენის პროგრამა</h2>
<div className="!my-8 grid gap-5 md:grid-cols-2"><section className="flex flex-col rounded-2xl bg-oxblood p-6 text-cream-soft sm:p-8"><div className="mb-5 flex items-center gap-3"><Crown aria-hidden="true" strokeWidth={1.2} className="h-6 w-6" /><h3 className="text-sm">რეკომენდებული არჩევანი</h3></div>
<p className="mb-5 text-base leading-[1.85]"><strong className="font-semibold">სრული 3-თვიანი კურსი</strong></p>
<p className="mb-5 text-base leading-[1.85]">3 შეფუთვა · 90 პორცია</p>
<p className="mb-5 text-base leading-[1.85]">ახალი, სქელი თმის ამოსვლას 12 კვირა სჭირდება. 3-თვიანი კურსით თმას ბოლომდე აღადგენ, ძველ მოცულობას დაიბრუნებ და <strong className="font-semibold">ზოგავ 67,5 ₾-ს (-25%)</strong>.</p>
<ul className="!my-7 space-y-5 ">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">სრული 12 კვირა</strong> თმის გასასქელებლად და სიგრძის გასაზრდელად.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">სულ 2,25 ₾ დღეში.</strong></li>
</ul>
<p className="mb-5 text-base leading-[1.85]"><del className="mr-2 text-lg opacity-70">270 ₾</del> <strong className="font-semibold">202,5 ₾</strong></p>
<Link href="/checkout?plan=nano-collagen-3m" className="mt-auto flex min-h-14 items-center justify-between gap-3 rounded-lg border border-current px-4 py-3 text-base"><strong className="font-semibold">შეუკვეთე 3-თვიანი კურსი</strong><ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" /></Link>
</section><section className="flex flex-col rounded-2xl border border-gold/30 bg-paper p-6 sm:p-8"><h3 className="mb-5 flex items-center gap-3 font-display text-2xl text-oxblood"><Sprout aria-hidden="true" strokeWidth={1.2} className="h-6 w-6 shrink-0" />1-თვიანი საწყისი კურსი</h3>
<p className="mb-5 text-base leading-[1.85]">1 შეფუთვა · 30 პორცია</p>
<p className="mb-5 text-base leading-[1.85]">პირველი ნაბიჯისთვის, როცა გინდა ცვენის შემცირება, თმის დარბილება და ბუნებრივი ბზინვარების დაბრუნება.</p>
<ul className="!my-7 space-y-5 ">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">30 დღე</strong> თმის ძირების გასაძლიერებლად.</li>
</ul>
<p className="mb-5 text-base leading-[1.85]"><strong className="font-semibold">90 ₾</strong> <em>(3 ₾ დღეში)</em></p>
<Link href="/checkout?plan=nano-collagen" className="mt-auto flex min-h-14 items-center justify-between gap-3 rounded-lg border border-current px-4 py-3 text-base"><strong className="font-semibold">შეუკვეთე 1-თვიანი კურსი</strong><ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" /></Link>
</section></div>
<h2 id="section-7" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-2xl leading-[1.4] text-oxblood sm:text-3xl">გამოყენებული სამეცნიერო წყაროები:</h2>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/20 bg-paper p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">American Academy of Dermatology (AAD)</strong> · <em>How fast does hair grow?</em> (თმის ზრდის საშუალო ტემპისა და ფაქტორების მიმოხილვა).</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">National Center for Biotechnology Information (NCBI / PubMed Central)</strong> · <em>Integrative and Mechanistic Approach to the Hair Growth Cycle and Hair Loss</em> (თმის სასიცოცხლო ციკლის ხანგრძლივობისა და მექანიზმების კვლევა, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9917549/" className="underline underline-offset-4">PMC9917549</a>).</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold">Journal of the American Medical Association (JAMA)</strong> · <a href="https://jamanetwork.com/journals/jama/article-abstract/2776865" className="underline underline-offset-4"><em>Diagnosis and Treatment of Nonscarring Hair Loss in Primary Care</em></a> (თმის ცვენის, ნუტრიციული დეფიციტებისა და თმის ციკლის აღდგენის კლინიკური გზამკვლევი, 2021).</li>
</ul>
</article><RelatedBlogs path={HAIR_GROWTH_ARTICLE} /></main>;
}