import { ArrowDown, ArrowRight, Brain, Heart, Utensils } from "lucide-react";

const stages = [
  { title: "მცირდება მადა და ცილების მიღება", detail: "ნაკლები „საშენი მასალა“", Icon: Utensils },
  { title: "ორგანიზმი ენერგიას ზოგავს", detail: "ენერგია სასიცოცხლო ორგანოებს ხმარდება", Icon: Heart },
  { title: "თმა გადადის მოსვენების ფაზაში", detail: "ცვენა 2–4 თვის შემდეგ ხდება შესამჩნევი" },
];

export default function HairStressVisual() {
  return (
    <figure className="!my-10 overflow-hidden rounded-2xl border border-gold/30 bg-paper">
      <ol className="grid md:grid-cols-3">
        {stages.map(({ title, detail, Icon }, index) => (
          <li key={title} className="relative border-b border-gold/20 p-6 last:border-0 md:border-b-0 md:border-r">
            <div aria-hidden="true" className="relative mb-6 flex h-44 items-center justify-center rounded-xl bg-cream">
              {Icon ? (
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-gold/50 bg-paper shadow-sm">
                  <Icon strokeWidth={1} className="h-12 w-12 text-oxblood" />
                  {index === 1 && <Brain strokeWidth={1.2} className="absolute -right-2 top-0 h-9 w-9 rounded-full bg-paper p-1 text-gold-ink" />}
                  {index === 0 && <span className="absolute bottom-2 text-xl text-gold-ink">↓</span>}
                </div>
              ) : (
                <div className="relative h-40 w-full overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 h-16 rounded-t-xl border-t border-[#c49c83] bg-[#e6cbbc]" />
                  {[0, 1, 2].map((hair) => (
                    <div key={hair} className="absolute bottom-4 h-12 w-7 rounded-b-full border border-[#bf967e] bg-[#f7e8dc]" style={{ left: (20 + hair * 25) + "%" }}>
                      <div className="absolute bottom-2 left-3 h-20 w-[3px] rounded-full bg-oxblood" style={hair === 1 ? { bottom: 65, transform: "rotate(18deg)" } : { opacity: 0.45 }} />
                      <div className="absolute bottom-2 left-[9px] h-3 w-2 rounded-full bg-oxblood/60" />
                    </div>
                  ))}
                  <span className="absolute right-3 top-1 text-2xl text-oxblood">↑</span>
                </div>
              )}
            </div>
            <h3 className="font-display text-xl leading-snug text-oxblood">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-read">{detail}</p>
            {index < 2 && <><ArrowRight aria-hidden="true" className="absolute -right-3 top-24 z-10 hidden h-6 w-6 rounded-full bg-paper text-gold-ink md:block" /><ArrowDown aria-hidden="true" className="mx-auto mt-5 h-5 w-5 text-gold-ink md:hidden" /></>}
          </li>
        ))}
      </ol>
      <figcaption className="border-t border-gold/20 px-6 py-4 text-sm leading-relaxed text-read">კვების ცვლილებიდან თმის ცვენამდე — პროცესის სქემატური გამოსახულება.</figcaption>
    </figure>
  );
}
