import Link from "next/link";
import { ArrowUpRight, Orbit, Sprout, Truck } from "lucide-react";
import { getProduct } from "@/lib/products";
const plans = [
  {
    "id": "nano-collagen-3m",
    "title": "სრული 3-თვიანი კურსი",
    "quantity": "3 შეფუთვა · 90 პორცია",
    "purpose": "თმის სრული ტრანსფორმაციისთვის.",
    "summary": "თმის ბოლქვს სრული აღდგენისა და ახალი, მკვრივი ღერების ჩამოსაყალიბებლად 12 კვირა სჭირდება. 3-თვიანი კურსის არჩევისას თმას სრულყოფილად აწვდი ყველა საჭირო კომპონენტს და იღებ მაქსიმალურ, მყარ შედეგს.",
    "button": "შეუკვეთე 3-თვიანი კურსი"
  },
  {
    "id": "nano-collagen",
    "title": "1-თვიანი საწყისი კურსი",
    "quantity": "1 შეფუთვა · 30 პორცია",
    "purpose": "პირველი ნაბიჯისთვის",
    "summary": "თუ გსურს, ჯერ გამოსცადო პროდუქტი, შეაფასო კენკრის არომატი და დაინახო პირველი ცვლილებები: შემცირებული ცვენა და თმის სირბილე.",
    "button": "შეუკვეთე 1-თვიანი კურსი"
  }
];
export default function CourseChoice() {
return <section aria-labelledby="course-choice" className="!my-14 border-t border-gold/30 pt-12">
<header className="mb-8 space-y-4"><h2 id="course-choice" className="font-display text-3xl leading-snug text-oxblood sm:text-4xl">დაიწყე შენი თმის აღდგენა დღესვე</h2>
<p className="text-base leading-relaxed">აირჩიე შენთვის სასურველი კურსი და გადადი შესაკვეთად.</p></header>
<div className="grid gap-5 md:grid-cols-2">{plans.map((plan,index)=>{
const featured=index===0, Icon=featured?Orbit:Sprout;
return <div key={plan.id} className={"flex flex-col rounded-2xl border p-6 sm:p-7 "+(featured?"border-oxblood bg-oxblood text-cream-soft":"border-gold/30 bg-white/50 text-read")}>
<Icon aria-hidden="true" strokeWidth={1} className="mb-6 h-10 w-10" />
{featured && <p className="mb-3 text-sm">რეკომენდებული არჩევანი</p>}
<h3 className="font-display text-2xl leading-snug">{plan.title}</h3>
<p className="mt-4 text-base">{plan.quantity}</p><p className="mt-1 text-base">{plan.purpose}</p>
<p className="mt-5 flex-1 text-base leading-[1.85]">{plan.summary}</p>
<p className="mb-5 mt-7 text-4xl">{new Intl.NumberFormat("ka-GE").format(getProduct(plan.id)!.price)} <span style={{fontFamily:"LariSerif"}}>₾</span></p>
<Link href={"/checkout?plan="+plan.id} className={"flex min-h-14 items-center justify-between gap-3 rounded-lg px-4 py-4 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 "+(featured?"bg-cream-soft text-oxblood hover:bg-white":"bg-oxblood text-cream-soft hover:opacity-90")}>
{plan.button}<ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" /></Link></div>;
})}</div>
<p className="mt-5 flex items-center justify-center gap-3 text-sm text-read"><Truck aria-hidden="true" strokeWidth={1.3} className="h-5 w-5" />უფასო მიწოდება მთელ საქართველოში</p>
</section>;
}