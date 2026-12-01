import { ArrowDown, Minus } from "lucide-react";

export default function AbsorptionComparison() {
  return (
    <figure aria-labelledby="absorption-comparison-title" className="overflow-hidden rounded-xl border border-gold/30 bg-cream">
      <figcaption id="absorption-comparison-title" className="px-4 py-5 text-center font-display text-xl leading-snug text-oxblood sm:text-2xl">
        როგორ განსხვავდება შეწოვა?
      </figcaption>

      <div className="grid grid-cols-2 border-t border-gold/25 text-center">
        <div className="grid grid-rows-subgrid row-span-4 bg-paper px-2.5 pb-4 sm:px-5 sm:pb-6">
          <h3 className="flex items-center justify-center border-b border-gold/25 py-4 font-display text-sm leading-snug text-oxblood sm:text-xl">
            ჩვეულებრივი კოლაგენი და აბები
          </h3>
          <div className="pt-4 sm:pt-6">
            <div aria-hidden="true" className="flex h-9 items-center justify-center gap-1.5 sm:gap-2">
              <span className="h-6 w-6 rounded-full bg-oxblood/65 sm:h-8 sm:w-8" />
              <span className="h-6 w-6 rounded-full bg-oxblood/65 sm:h-8 sm:w-8" />
              <span className="h-6 w-6 rounded-full bg-oxblood/65 sm:h-8 sm:w-8" />
            </div>
            <p className="mt-2 text-sm font-semibold leading-snug text-oxblood sm:text-base">დიდი ნაწილაკები</p>
          </div>
          <ArrowDown aria-hidden="true" className="mx-auto my-3 h-5 w-5 text-gold-ink" strokeWidth={1.5} />
          <div className="rounded-lg border border-gold/30 bg-cream px-2 py-3">
            <div aria-hidden="true" className="mx-auto mb-2 grid h-9 w-9 place-items-center rounded-full border border-dashed border-oxblood/50 text-oxblood">
              <Minus className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <p className="text-sm leading-snug text-read sm:text-base">უმეტესობა შეწოვისას იკარგება</p>
          </div>
        </div>

        <div className="grid grid-rows-subgrid row-span-4 bg-oxblood px-2.5 pb-4 text-cream-soft sm:px-5 sm:pb-6">
          <h3 className="flex items-center justify-center border-b border-cream-soft/25 py-4 font-display text-sm leading-snug sm:text-xl">
            THAMRA ნანო და ლიპოსომური ტექნოლოგია
          </h3>
          <div className="pt-4 sm:pt-6">
            <div aria-hidden="true" className="flex h-9 items-center justify-center">
              <div className="grid grid-cols-3 gap-1.5">
                {Array.from({ length: 6 }, (_, index) => (
                  <span key={index} className="h-1.5 w-1.5 rounded-full bg-gold sm:h-2 sm:w-2" />
                ))}
              </div>
            </div>
            <p className="mt-2 text-sm font-semibold leading-snug sm:text-base">მიკრონაწილაკები</p>
          </div>
          <ArrowDown aria-hidden="true" className="mx-auto my-3 h-5 w-5 text-gold" strokeWidth={1.5} />
          <div className="rounded-lg border border-gold/50 bg-white/10 px-2 py-3">
            <div aria-hidden="true" className="mx-auto mb-2 grid h-9 w-9 place-items-center">
              <span className="relative mt-2 h-6 w-5 rounded-b-full border border-t-0 border-gold">
                <span className="absolute bottom-1 left-1/2 h-7 w-0.5 -translate-x-1/2 rounded-full bg-gold" />
                <span className="absolute bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-gold" />
              </span>
            </div>
            <p className="text-sm leading-snug sm:text-base">სრულად აღწევს თმის ბოლქვამდე</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
