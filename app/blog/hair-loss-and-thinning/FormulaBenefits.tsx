import Image from "next/image";
import { Layers3, ShieldCheck, Sparkles, Sprout } from "lucide-react";

const benefits = [
  {
    text: "ამაგრებს თმის ძირებს და აჩერებს ცვენას.",
    ingredient: "ნანო-კოლაგენი",
    icon: Sprout,
    position: "sm:col-start-1 sm:row-start-1",
    connector: "after:left-full",
  },
  {
    text: "ასქელებს თითოეულ ღერს და აბრუნებს მოცულობას.",
    ingredient: "კერატინი HNS და Lustriva®",
    icon: Layers3,
    position: "sm:col-start-3 sm:row-start-1",
    connector: "after:right-full",
  },
  {
    text: "აქრობს სიმშრალეს და მატებს ბუნებრივ ბზინვარებას.",
    ingredient: "ჰიალურონის მჟავა",
    icon: Sparkles,
    position: "sm:col-start-1 sm:row-start-2",
    connector: "after:left-full",
  },
  {
    text: "იცავს თმას სტრესით გამოწვეული შეთხელებისგან.",
    ingredient: "L-თეანინი",
    icon: ShieldCheck,
    position: "sm:col-start-3 sm:row-start-2",
    connector: "after:right-full",
  },
];

export default function FormulaBenefits() {
  return (
    <figure aria-labelledby="formula-benefits-title" className="rounded-xl border border-gold/30 bg-cream p-3 sm:p-5">
      <figcaption id="formula-benefits-title" className="mb-5 pt-2 text-center font-display text-xl leading-snug text-oxblood sm:mb-6 sm:text-2xl">
        THAMRA-ს ფორმულის ოთხი სარგებელი
      </figcaption>

      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-[1fr_1.15fr_1fr] sm:gap-x-3 sm:gap-y-3">
        <div className="relative col-span-full mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-lg bg-oxblood sm:col-span-1 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:aspect-auto sm:max-w-none">
          <Image
            src="/blog/nano-collagen-benefits-drink.webp"
            alt="ქალი THAMRA-ს კენკრის სასმელს სვამს"
            fill
            sizes="(min-width: 1170px) 250px, (min-width: 640px) 33vw, (min-width: 360px) 320px, calc(100vw - 64px)"
            quality={94}
            className="object-cover object-center"
          />
        </div>

        {benefits.map(({ text, ingredient, icon: Icon, position, connector }) => (
          <div
            key={ingredient}
            className={`relative flex flex-col rounded-lg border border-gold/30 bg-paper p-3 after:absolute after:top-1/2 after:hidden after:h-px after:w-3 after:bg-gold sm:after:block ${position} ${connector}`}
          >
            <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-oxblood/10 text-oxblood">
              <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
            </div>
            <p className="text-xs font-semibold leading-snug text-gold-ink sm:text-sm">{ingredient}</p>
            <p className="mt-1.5 text-sm leading-snug text-oxblood">{text}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
