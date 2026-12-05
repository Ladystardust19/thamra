import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const milestones = [
  {
    time: "7 დღეში",
    points: [
      "იკლებს ყოველდღიური სტრესი, თმის ცვენის ერთ-ერთი მთავარი მიზეზი. თმის ღეროვანი უჯრედები ღრმა ძილის სტიმულაციით იწყებენ აღდგენას.",
      "თავის კანი მშვიდდება და კარგავს დაჭიმულობის შეგრძნებას.",
    ],
  },
  {
    time: "2 კვირაში",
    points: [
      "ქრება სკალპის სიმშრალე და აქერცვლა, კანი ხდება უფრო ელასტიური და ცოცხალი.",
      "ფრჩხილები აღარ იშლება და აღარ ტყდება მარტივად.",
    ],
  },
  {
    time: "4 კვირაში",
    points: [
      "თმის ცვენა მცირდება 16.9% პროცენტით, დაახლოებით 500 ღერით ნაკლებ თმას კარგავ. თმის ძირებთან ჩნდება უფრო სქელი ღერები.",
    ],
  },
  {
    time: "3 თვეში",
    points: [
      "თხელ ადგილებში იზრდება ახალი თმა. ვარცხნილობა ხდება უფრო სავსე და მოცულობითი. ყოველდღიური ცვენა უბრუნდება ნორმალურ მაჩვენებელს.",
    ],
  },
];

export default function NanoBenefitsTimeline() {
  return (
    <section aria-labelledby="nano-benefits-title" className="overflow-hidden bg-cream px-5 py-20 sm:px-10 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <header className="mx-auto mb-12 max-w-[800px] text-center lg:mb-20">
            <p className="mb-5 font-body text-sm tracking-[0.12em] text-oxblood sm:text-base">Nano-Collagen Hair Active</p>
            <h2 id="nano-benefits-title" className="font-display text-[32px] leading-[1.3] text-oxblood sm:text-[44px] lg:text-[54px]">
              ბენეფიტები, რომლებსაც სულ რაღაც <span className="whitespace-nowrap">7 დღეში გრძნობ</span>
            </h2>
          </header>
        </Reveal>

        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <ol className="relative ml-2 border-l border-oxblood/20 lg:ml-3">
            {milestones.map(({ time, points }, index) => (
              <li key={time} className="relative pb-10 pl-7 last:pb-0 sm:pb-12 sm:pl-9">
                <span aria-hidden="true" className="absolute -left-[5px] top-[15px] h-[9px] w-[9px] rounded-full bg-oxblood ring-[5px] ring-cream" />
                <Reveal delay={index * 60}>
                  <h3 className="mb-5 inline-flex rounded-full bg-oxblood px-5 py-2 font-body text-[15px] font-medium leading-none text-cream sm:text-base">{time}</h3>
                  <ul className="space-y-3 font-body text-[17px] leading-[1.8] text-read sm:text-[18px]">
                    {points.map((point) => (
                      <li key={point} className="relative pl-4 before:absolute before:left-0 before:top-[14px] before:h-[3px] before:w-[3px] before:rounded-full before:bg-oxblood/60">{point}</li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="lg:sticky lg:top-28">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] sm:rounded-[32px]">
                <Image src="/nano-collagen/closing-ritual-portrait.webp" alt="THAMRA Nano-Collagen — შენი ყოველდღიური სილამაზის რიტუალი" fill sizes="(min-width: 1024px) 540px, (min-width: 640px) 80vw, 100vw" className="object-cover" />
              </div>
              <div className="mt-4 grid grid-cols-[1.25fr_1fr] gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                  <Image src="/nano-collagen/ritual-stirring-berry-drink.webp" alt="ნანო-კოლაგენის კენკრის სასმლის მომზადება" fill sizes="(min-width: 1024px) 290px, 55vw" className="object-cover" />
                </div>
                <Link href="/product/nano-collagen" className="flex flex-col justify-between rounded-[20px] bg-oxblood p-5 text-cream transition-colors hover:bg-oxblood/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oxblood sm:p-6">
                  <span className="font-body text-xs leading-relaxed tracking-wide sm:text-sm">Nano-Collagen<br />Hair Active</span>
                  <span className="mt-6 font-body text-sm underline decoration-cream/40 underline-offset-4 sm:text-base">გაიცანი ფორმულა</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
