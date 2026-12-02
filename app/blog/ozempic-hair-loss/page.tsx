import { Crown, Sprout, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import RelatedBlogs from "../RelatedBlogs";
import { pageMetadata, SITE_URL, OZEMPIC_ARTICLE } from "@/lib/seo";
import { ozempicArticle } from "../article-details";
const { title, description, cover } = ozempicArticle;
const page = pageMetadata(OZEMPIC_ARTICLE, title, description, cover);
export const metadata = { ...page, openGraph: { ...page.openGraph, type: "article" as const } };
export default function OzempicHairLossPage() {
return <main className="bg-cream px-5 pb-20 pt-28 sm:pt-32">
<JsonLd data={{"@context":"https://schema.org","@type":"BlogPosting",headline:title,description,image:SITE_URL+cover,url:SITE_URL+OZEMPIC_ARTICLE,mainEntityOfPage:SITE_URL+OZEMPIC_ARTICLE,inLanguage:"ka",author:{"@type":"Organization",name:"THAMRA",url:SITE_URL},publisher:{"@type":"Organization",name:"THAMRA","@id":SITE_URL+"/#organization"}}} />
<article className="mx-auto max-w-3xl space-y-6 font-body text-[17px] leading-[1.9] text-read sm:text-lg [&>p]:mx-auto [&>p]:max-w-[42rem]">
<header className="relative !mb-12 grid items-center gap-8 lg:left-1/2 lg:w-[min(1100px,calc(100vw-80px))] lg:-translate-x-1/2 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
  <h1 className="text-oxblood">
    <span className="mb-5 block font-body text-[15px] font-medium leading-relaxed text-gold-ink sm:text-base">თმის ცვენა ოზემპიკის დროს<span className="sr-only">: </span></span>
    <span className="block max-w-[19ch] font-display text-[clamp(1.9rem,4.2vw,3.25rem)] font-normal leading-[1.25] [text-wrap:balance]">მიზეზები და როგორ შევაჩეროთ ცვენა</span>
  </h1>
  <figure className="mx-auto w-full max-w-[420px]">
    <Image src="/blog/ozempic/hair-thinning.webp" width={1000} height={1500} alt="ქალი თმას აკვირდება" unoptimized priority className="h-auto w-full rounded-xl" />
  </figure>
</header>
<nav aria-label="ბლოგის სარჩევი" className="!my-8 border-y border-gold/25 py-5"><p className="mb-3 text-sm font-medium">ამ ბლოგში</p><ul className="space-y-3 text-sm"><li><a href="#section-1" className="underline decoration-gold/60 underline-offset-4">მთავარი სიმართლე: თმას ოზემპიკი კი არა, სწრაფი კლება აშფოთებს</a></li><li><a href="#section-2" className="underline decoration-gold/60 underline-offset-4">კიდევ ორი ფარული მიზეზი, რასაც ვერც ამჩნევ</a></li><li><a href="#section-3" className="underline decoration-gold/60 underline-offset-4">როგორ დავეხმაროთ თმას ისე, რომ კუჭი არ გადავტვირთოთ?</a></li><li><a href="#section-4" className="underline decoration-gold/60 underline-offset-4">როგორ გამოვიყენოთ სწორად მაქსიმალური შედეგისთვის?</a></li><li><a href="#section-5" className="underline decoration-gold/60 underline-offset-4">დაიცავი და აღადგინე შენი თმა წონის კლების პარალელურად</a></li></ul></nav>
<p className="">ოზემპიკმა და წონის კლების თანამედროვე საშუალებებმა ბევრი ქალის ცხოვრება შეცვალა. სასწორზე სასურველ ციფრებს ხედავ, ტანსაცმელი უკეთ გადგება და ენერგიაც გემატება.</p>
<p className="">მაგრამ დაწყებიდან მესამე ან მეოთხე თვეს ჩნდება ერთი უცნაური და შემაშფოთებელი ცვლილება. ქალები, რომლებმაც ეს გზა გაიარეს, სამ კონკრეტულ სიმპტომს აღწერენ:</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/20 bg-white/40 p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">თმის „შეკუმშვა“ ცვენის გარეშეც კი:</strong> ბევრი ქალი ამბობს, რომ ბალიშზე სულაც არ ხვდებათ ბევრი თმა, მაგრამ ერთ დილას ხვდებიან, რომ კუდი თითქოს განახევრდა, ხოლო საფეთქლებთან და ყურების ზემოთ კანი უფრო შესამჩნევი გახდა.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">შიში თმაზე ხელის გადასმისას:</strong> შხაპის დღეს თმის დაბანა სტრესად იქცევა. ქალები წერენ, რომ თითების თმაში შეცურებისაც კი ეშინიათ, რადგან ყოველი შეხებისას ხელში თმის მთელი კონა რჩებათ.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">თმის ტექსტურის შეცვლა და გამოფიტვა:</strong> თმა, რომელიც ადრე სქელი, მძიმე და ბზინვარე იყო, უცებ ხდება მსუბუქი, უსიცოცხლო და მშრალი. თითოეული ჩამოვარდნილი ღერის ძირში კი სავსე, ჯანსაღი ბოლქვის ნაცვლად პატარა, გამომშრალი წერტილი ჩანს.</li>
</ul>
<p className="!my-8 border-l-2 border-gold pl-5 font-display text-xl leading-relaxed text-oxblood">პირველი, რასაც ამ დროს ფიქრობ, არის: „წამალი თმას მიზიანებს“.</p>
<p className="">სინამდვილეში, საქმე სულ სხვა რამეშია. მოდი, მარტივად გავარკვიოთ, რა ხდება რეალურად და როგორ დაიცვა შენი თმა ისე, რომ წონის კლების პროცესი არ შეწყვიტო.</p>
<h2 id="section-1" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-[1.65rem] leading-[1.4] text-oxblood sm:text-[2rem] [text-wrap:balance]">მთავარი სიმართლე: თმას ოზემპიკი კი არა, სწრაფი კლება აშფოთებს</h2>
<p className="">კვლევები აჩვენებს, რომ თავად პრეპარატი თმის ძირებს არ აზიანებს. მთავარი მიზეზი <strong className="font-semibold text-inherit">წონის სწრაფი კლება და შეცვლილი კვების რეჟიმია</strong>.</p>
<p className="">წარმოიდგინე, რომ შენი ორგანიზმი ერთი დიდი სახლია, რომელსაც ყოველდღიურად სჭირდება ენერგია. როცა წონას სწრაფად იკლებ, სხეული ამას „საგანგებო მდგომარეობად“ აღიქვამს.</p>
<p className="">ასეთ დროს ორგანიზმი იწყებს ეკონომიას: ის მთელ ენერგიას გულს, ტვინსა და სასიცოცხლო ორგანოებს ახმარს. თმა კი მისთვის „არასავალდებულო ფუფუნებაა“. ამიტომ ორგანიზმი თმის ბოლქვებს დროებით „აძინებს“, რომ ენერგია დაზოგოს.</p>
<p className="">სწორედ ამიტომ იწყება ცვენა ოზემპიკის დაწყებიდან 2–4 თვის შემდეგ და არა პირველივე კვირას.</p>
<ol aria-label="თმის ცვენის სამი ეტაპი" className="!my-8 grid gap-4 sm:grid-cols-3"><li className="rounded-xl border border-gold/30 bg-white/50 p-5 text-base leading-relaxed">მცირდება მადა და ცილების მიღება</li><li className="rounded-xl border border-gold/30 bg-white/50 p-5 text-base leading-relaxed">ორგანიზმი ენერგიას ზოგავს</li><li className="rounded-xl border border-gold/30 bg-white/50 p-5 text-base leading-relaxed">თმა გადადის მოსვენების ფაზაში</li></ol>
<h2 id="section-2" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-[1.65rem] leading-[1.4] text-oxblood sm:text-[2rem] [text-wrap:balance]">კიდევ ორი ფარული მიზეზი, რასაც ვერც ამჩნევ</h2>
<p className="">მადის შემცირებასთან ერთად, კვების რაციონში ორი კრიტიკული ცვლილება ხდება:</p>
<ol className="!my-7 list-decimal space-y-5 pl-10 marker:text-gold-ink rounded-xl border border-gold/20 bg-white/40 p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">ცილების მკვეთრი დეფიციტი:</strong> როცა ცოტას ჭამ, პირველ რიგში მცირდება ცილოვანი საკვების მიღება. თმის ღერი კი თითქმის მთლიანად ცილისგან (კერატინისგან) შედგება. როცა ორგანიზმს „საშენი მასალა“ აკლდება, თმა იფიტება და ცვივა.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">ვიტამინებისა და მინერალების ნაკლებობა:</strong> მცირე ულუფებიდან სხეული ვეღარ იღებს საკმარის თუთიას, D ვიტამინსა და B ჯგუფის ვიტამინებს, რომლებიც თმის ძირების გამაგრებაზე არიან პასიხისმგებელნი.</li>
</ol>
<h2 id="section-3" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-[1.65rem] leading-[1.4] text-oxblood sm:text-[2rem] [text-wrap:balance]">როგორ დავეხმაროთ თმას ისე, რომ კუჭი არ გადავტვირთოთ?</h2>
<p className="">როცა მადა ისედაც დაქვეითებულია, დიდი რაოდენობით საკვების მიღება ან მძიმე აბების დალევა რთულია. ამ დროს საუკეთესო გამოსავალია <strong className="font-semibold text-inherit">თხევადი, მაღალშეწოვადი კვება</strong>, რომელიც მცირე მოცულობით აწვდის თმას ყველა საჭირო კომპონენტს.</p>
<p className="">სწორედ ამ პრინციპით მუშაობს <Link href="/product/nano-collagen" className="font-semibold text-oxblood underline decoration-gold underline-offset-4 hover:decoration-oxblood focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">THAMRA Nano Collagen Hair Active Da-1</Link>.</p>
<p className="">ნახე, როგორ პასუხობს ის ოზემპიკის დროს გაჩენილ თითოეულ პრობლემას:</p>
<ul className="!my-7 space-y-5 rounded-xl border border-gold/20 bg-white/40 p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">ავსებს ცილების დეფიციტს მძიმე საკვების გარეშე:</strong> <strong className="font-semibold text-inherit">ნანოკოლაგენის პეპტიდები (3,000 მგ)</strong> და <strong className="font-semibold text-inherit">ჰიდროლიზებული კერატინი HNS (500 მგ)</strong> უკვე მიკრო-ნაწილაკებად არის დაშლილი. ორგანიზმი მათ სრულად ითვისებს, ამაგრებს თმის ძირებს და აჩერებს ცვენას.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">ასქელებს უკვე არსებულ ღერებს:</strong> <strong className="font-semibold text-inherit">დაპატენტებული ბიოტინი Lustriva®</strong> კლინიკურად ამტკიცებს, რომ არსებულ თმას ამკვრივებს და სისქეს მატებს, რის ხარჯზეც მოცულობა ბევრად სწრაფად ბრუნდება.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">იწოვება დანაკარგის გარეშე:</strong> <strong className="font-semibold text-inherit">ლიპოსომური ვიტამინი D3</strong> და <strong className="font-semibold text-inherit">ლიპოსომური ვიტამინი C</strong> მოთავსებულია სპეციალურ დამცავ გარსში. შენელებული მონელების პირობებშიც კი ისინი უჯრედებამდე სრულად აღწევს და არ აღიზიანებს კუჭს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">აქრობს სიმშრალეს და იცავს თმას:</strong> <strong className="font-semibold text-inherit">ჰიალურონის მჟავა (120 მგ)</strong> და <strong className="font-semibold text-inherit">ვიტამინი B5</strong> აკავებს ტენიანობას ღერის შიგნით, ხოლო <strong className="font-semibold text-inherit">სუფთა თუთია (15 მგ)</strong> იცავს ფოლიკულს დაზიანებისგან.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">ამშვიდებს მეტაბოლურ სტრესს:</strong> <strong className="font-semibold text-inherit">L-თეანინი (200 მგ)</strong> ამშვიდებს ნერვულ სისტემას ძილიანობის გარეშე და ეხმარება ორგანიზმს, მშვიდად შეეგუოს წონის კლების პროცესს.</li>
</ul>
<figure className="!my-10 mx-auto max-w-[440px]"><Image src="/blog/ozempic/morning-ritual.webp" width={1080} height={1350} alt="THAMRA-ს დილის რიტუალი" unoptimized className="h-auto w-full rounded-xl" /></figure><figure className="!my-10 mx-auto max-w-[440px]"><Image src="/blog/ozempic/thamra-drink.webp" width={1122} height={1402} alt="THAMRA-ს სასმელი" unoptimized className="h-auto w-full rounded-xl" /></figure>
<h2 id="section-4" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-[1.65rem] leading-[1.4] text-oxblood sm:text-[2rem] [text-wrap:balance]">როგორ გამოვიყენოთ სწორად მაქსიმალური შედეგისთვის?</h2>
<p className="">წონის კლების პერიოდში თმის დაცვა ძალიან მარტივი რიტუალია:</p>
<ol className="!my-7 list-decimal space-y-5 pl-10 marker:text-gold-ink rounded-xl border border-gold/20 bg-white/40 p-5 sm:p-7">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">დღეში ერთხელ, დილით:</strong> გახსენი 1 საზომი კოვზი ჭიქა წყალში. ეს სასმელი არ გადაგიტვირთავს კუჭს და მოგცემს მსუბუქ, სასიამოვნო სტარტს.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">დაამატე წყალი და ცილა:</strong> დღის განმავლობაში ეცადე მიიღო საკმარისი წყალი და თუნდაც მცირე ულუფებით ცილოვანი საკვები (კვერცხი, ხაჭო, თევზი).</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">მიეცი თმას 12 კვირა:</strong> პირველ ცვლილებას (შემცირებულ ცვენასა და სირბილეს) უკვე <strong className="font-semibold text-inherit">მე-3–4 კვირას</strong> იგრძნობ. ახალი, მკვრივი ღერების ამოსასვლელად და ძველი სისქის დასაბრუნებლად კი სრული 3-თვიანი კურსია საჭირო.</li>
</ol>
<h2 id="section-5" className="!mt-14 scroll-mt-28 border-t border-gold/25 pt-8 font-display text-[1.65rem] leading-[1.4] text-oxblood sm:text-[2rem] [text-wrap:balance]">დაიცავი და აღადგინე შენი თმა წონის კლების პარალელურად</h2>
<div className="!my-8 grid gap-5 md:grid-cols-2"><section className="flex flex-col rounded-2xl bg-oxblood p-6 text-cream-soft sm:p-8"><div className="mb-6 flex items-center gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-cream-soft/30"><Crown aria-hidden="true" strokeWidth={1.2} className="h-6 w-6" /></span><h3 className="font-body text-sm leading-relaxed">რეკომენდებული არჩევანი</h3></div>
<p className="mt-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">სრული 3-თვიანი კურსი</strong></p>
<p className="mt-4 text-base leading-[1.85]">3 შეფუთვა · 90 პორცია</p>
<p className="mt-4 text-base leading-[1.85]">ახალი, სქელი თმის ამოსვლას 12 კვირა სჭირდება. 3-თვიანი კურსით თმას ბოლომდე აღადგენ, ძველ მოცულობას დაიბრუნებ და <strong className="font-semibold text-inherit">ზოგავ 67,5 ₾-ს (-25%)</strong>.</p>
<ul className="!my-7 space-y-5 ">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">სრული 12 კვირა</strong> თმის გასასქელებლად.</li>
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">სულ 2,25 ₾ დღეში.</strong></li>
</ul>
<p className="mb-6 mt-4 text-3xl leading-[1.5]"><del className="text-lg opacity-70">270 ₾</del> <strong className="font-semibold text-inherit">202,5 ₾</strong></p>
<Link href="/checkout?plan=nano-collagen-3m" className="mt-auto flex min-h-14 items-center justify-between gap-3 rounded-lg border border-current transition-colors hover:bg-current/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 px-4 py-3 text-center text-base font-medium"><strong className="font-semibold text-inherit">შეუკვეთე 3-თვიანი კურსი</strong><ArrowUpRight aria-hidden="true" strokeWidth={1.4} className="h-5 w-5 shrink-0" /></Link>
</section><section className="flex flex-col rounded-2xl border border-gold/30 bg-white/50 p-6 sm:p-8"><div className="mb-6 flex items-center gap-3 text-oxblood"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40"><Sprout aria-hidden="true" strokeWidth={1.2} className="h-6 w-6" /></span><h3 className="font-display text-2xl leading-snug">1-თვიანი საწყისი კურსი</h3></div>
<p className="mt-4 text-base leading-[1.85]">1 შეფუთვა · 30 პორცია</p>
<p className="mt-4 text-base leading-[1.85]">პირველი ნაბიჯისთვის, როცა გინდა ცვენის შემცირება, თმის დარბილება და ბუნებრივი ბზინვარების დაბრუნება.</p>
<ul className="!my-7 space-y-5 ">
<li className="border-l-2 border-gold/50 pl-4 text-base leading-[1.85]"><strong className="font-semibold text-inherit">30 დღე</strong> თმის ძირების გასაძლიერებლად.</li>
</ul>
<p className="mb-6 mt-4 text-3xl leading-[1.5]"><strong className="font-semibold text-inherit">90 ₾</strong> <em>(3 ₾ დღეში)</em></p>
<Link href="/checkout?plan=nano-collagen" className="mt-auto flex min-h-14 items-center justify-between gap-3 rounded-lg border border-current transition-colors hover:bg-current/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 px-4 py-3 text-center text-base font-medium"><strong className="font-semibold text-inherit">შეუკვეთე 1-თვიანი კურსი</strong><ArrowUpRight aria-hidden="true" strokeWidth={1.4} className="h-5 w-5 shrink-0" /></Link>
</section></div>
<p className=""><em>გაქვს შეკითხვა და გირჩევნია ჯერ გავისაუბროთ? მოგვწერე პირად შეტყობინებაში სიტყვა <strong className="font-semibold text-inherit">„თმა“</strong> და სიამოვნებით გაგიწევთ ინდივიდუალურ კონსულტაციას.</em></p>
</article><RelatedBlogs path={OZEMPIC_ARTICLE} /></main>;
}
