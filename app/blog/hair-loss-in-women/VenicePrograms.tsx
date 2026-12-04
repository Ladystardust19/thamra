import Link from "next/link";
import { CrownIcon, PlantIcon, ArrowUpRightIcon, CheckIcon } from "@phosphor-icons/react/ssr";

export default function VenicePrograms() {
  return (
    <section id="venice-programs" aria-labelledby="venice-programs-title" className="!my-14 scroll-mt-28 border-t border-gold/30 pt-10">
      <h2 id="venice-programs-title" className="font-display text-3xl leading-snug text-oxblood">აირჩიე ჰორმონალური თმის ცვენის აღდგენის პროგრამა</h2>
      <p className="mb-8 mt-5 text-base leading-[1.9]">ჰორმონალური ცვლილებების პერიოდში თმის ბოლქვის ჰორმონალურ ბალანსსა და ახალი, სქელი ღერების ჩამოყალიბებას სტაბილური დრო სჭირდება. სწორედ ამიტომ, <strong>THAMRA VENICE HAIR ELIXIR</strong>-ის სრული 6-თვიანი პროგრამა ქალებს საშუალებას აძლევს, გაიარონ აღდგენის ყველა ეტაპი (მშვიდი ძილიდან ახალი მოცულობის დაბრუნებამდე).</p>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col rounded-2xl bg-oxblood p-6 text-cream-soft sm:p-8">
          <div className="mb-5 flex items-center gap-3 text-sm"><CrownIcon aria-hidden="true" weight="light" size={26} />რეკომენდებული არჩევანი</div>
          <h3 className="font-display text-2xl leading-snug">6-თვიანი სრული პროგრამა</h3>
          <p className="mt-3 text-sm leading-relaxed">6 შეფუთვა · სრული ჰორმონალური და უჯრედული აღდგენა</p>
          <ul className="mb-8 mt-6 space-y-4 text-base leading-relaxed">
            <li className="flex gap-3"><CheckIcon aria-hidden="true" className="mt-1 shrink-0" size={18} /><span><strong>სრული 6-თვიანი ციკლი</strong> თმის გასასქელებლად და მოცულობის დასაბრუნებლად.</span></li>
            <li className="flex gap-3"><CheckIcon aria-hidden="true" className="mt-1 shrink-0" size={18} /><span><strong>სულ ≈ 125 ₾ თვეში</strong> (დაახლოებით 4,15 ₾ დღეში).</span></li>
            <li className="flex gap-3"><CheckIcon aria-hidden="true" className="mt-1 shrink-0" size={18} /><span><strong>უფასო მიწოდება</strong> მთელ საქართველოში.</span></li>
          </ul>
          <div className="mb-5 mt-auto pt-7"><p className="flex flex-wrap items-baseline gap-3"><del className="text-lg opacity-70">894 ₾</del><strong className="text-4xl font-normal">749 ₾</strong></p><p className="mt-2 text-sm font-medium">ზოგავ 145 ₾-ს</p></div>
          <Link href="/product" className="flex min-h-14 items-center justify-between gap-3 rounded-lg bg-cream-soft px-4 py-4 text-base text-oxblood transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">დაიწყე 6-თვიანი სრული პროგრამა<ArrowUpRightIcon aria-hidden="true" className="shrink-0" size={20} /></Link>
        </div>
        <div className="flex flex-col rounded-2xl border border-gold/30 bg-paper p-6 sm:p-8">
          <PlantIcon aria-hidden="true" weight="light" className="mb-5 text-oxblood" size={30} />
          <h3 className="font-display text-2xl leading-snug text-oxblood">30-დღიანი საწყისი პროგრამა</h3>
          <p className="mt-3 text-sm">1 შეფუთვა · პირველი ნაბიჯისთვის</p>
          <p className="mb-5 mt-auto pt-7"><strong className="text-4xl font-normal text-oxblood">149 ₾</strong> <em className="ml-2 text-sm">(≈ 4,95 ₾ დღეში)</em></p>
          <Link href="/product" className="flex min-h-14 items-center justify-between gap-3 rounded-lg bg-oxblood px-4 py-4 text-base text-cream-soft hover:bg-oxblood-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">შეუკვეთე 30-დღიანი პროგრამა<ArrowUpRightIcon aria-hidden="true" className="shrink-0" size={20} /></Link>
        </div>
      </div>
      
    </section>
  );
}
