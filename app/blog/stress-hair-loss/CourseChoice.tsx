import Link from "next/link";
import { ArrowUpRight, Check, Crown, Sprout, Truck } from "lucide-react";
import { getProduct } from "@/lib/products";
import { BUNDLE_3M_ID, CATALOG_ID } from "@/lib/nanoCollagen";

const formatPrice = (value: number) => new Intl.NumberFormat("ka-GE", { maximumFractionDigits: 2 }).format(value);

export default function CourseChoice() {
  const monthlyPrice = getProduct(CATALOG_ID)!.price;
  const coursePrice = getProduct(BUNDLE_3M_ID)!.price;
  const regularPrice = monthlyPrice * 3;
  const saving = regularPrice - coursePrice;
  const discount = Math.round(saving / regularPrice * 100);
  const plans = [
    {
      id: BUNDLE_3M_ID,
      title: "სრული 3-თვიანი კურსი",
      quantity: "3 შეფუთვა · 90 პორცია",
      summary: "ახალი, სქელი თმის ამოსვლას 12 კვირა სჭირდება. 3-თვიანი კურსით თმას ბოლომდე აღადგენ, ძველ მოცულობას დაიბრუნებ და",
      benefits: ["სრული 12 კვირა თმის გასასქელებლად.", "სულ " + formatPrice(coursePrice / 90) + " ₾ დღეში."],
      price: coursePrice,
      action: "შეუკვეთე 3-თვიანი კურსი",
    },
    {
      id: CATALOG_ID,
      title: "1-თვიანი საწყისი კურსი",
      quantity: "1 შეფუთვა · 30 პორცია",
      summary: "პირველი ნაბიჯისთვის, როცა გინდა ცვენის შემცირება, თმის დარბილება და ბუნებრივი ბზინვარების დაბრუნება.",
      benefits: ["30 დღე თმის ძირების გასაძლიერებლად."],
      price: monthlyPrice,
      action: "შეუკვეთე 1-თვიანი კურსი",
    },
  ];

  return (
    <section aria-labelledby="course-choice" className="!my-14 border-t border-gold/30 pt-12">
      <header className="mb-8 space-y-4">
        <h2 id="course-choice" className="scroll-mt-28 font-display text-3xl leading-snug text-oxblood sm:text-4xl font-bold">აირჩიე კურსი და დაიბრუნე სავსე თმა</h2>
        <p className="text-base leading-relaxed">აირჩიე შენთვის სასურველი კურსი.</p>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        {plans.map((plan, index) => {
          const featured = index === 0;
          const Icon = featured ? Crown : Sprout;
          return (
            <div key={plan.id} className={"flex flex-col rounded-2xl border p-6 sm:p-7 " + (featured ? "border-oxblood bg-oxblood text-cream-soft shadow-[0_16px_45px_-28px_#60232f]" : "border-gold/30 bg-white/50 text-read")}>
              <div className="mb-6 flex min-h-7 items-center gap-3">
                <Icon aria-hidden="true" strokeWidth={1.2} className="h-6 w-6 shrink-0" />
                {featured && <p className="text-sm">რეკომენდებული არჩევანი</p>}
              </div>
              <h3 className="font-display text-2xl leading-snug font-bold">{plan.title}</h3>
              <p className="mt-3 text-sm">{plan.quantity}</p>
              <p className="mt-6 text-base leading-[1.85]">
                {plan.summary}
                {featured && <> <strong className="font-semibold">ზოგავ {formatPrice(saving)} ₾-ს (-{discount}%).</strong></>}
              </p>
              <ul className="mb-8 mt-6 space-y-3">
                {plan.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-base leading-relaxed">
                    <Check aria-hidden="true" strokeWidth={1.4} className="mt-1 h-4 w-4 shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto border-t border-current/20 pt-6">
                <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-2">
                  {featured && <del className="text-lg opacity-70">{formatPrice(regularPrice)} ₾</del>}
                  <p className="text-4xl tracking-tight">{formatPrice(plan.price)} <span style={{ fontFamily: "LariSerif" }}>₾</span></p>
                  {!featured && <span className="text-sm">({formatPrice(monthlyPrice / 30)} ₾ დღეში)</span>}
                </div>
                <Link href={"/checkout?plan=" + plan.id} className={"flex min-h-14 items-center justify-between gap-3 rounded-lg px-4 py-4 text-base transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 " + (featured ? "bg-cream-soft text-oxblood hover:bg-white" : "bg-oxblood text-cream-soft hover:bg-oxblood/90")}>
                  {plan.action}<ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-5 flex items-center justify-center gap-3 text-sm text-read">
        <Truck aria-hidden="true" strokeWidth={1.3} className="h-5 w-5" />უფასო მიწოდება მთელ საქართველოში
      </p>
    </section>
  );
}
