const stages = [
  { title: "ორსულობა", phase: "თმის შეკავება", detail: "მეტი ღერი რჩება ზრდის ფაზაში.", lengths: [104, 124, 110] },
  { title: "მშობიარობიდან 3–6 თვე", phase: "ცვენის ფაზა", detail: "შეკავებული ღერები ცვენას იწყებს.", lengths: [76, 124, 72] },
  { title: "აღდგენა", phase: "ახალი ღერების ზრდა", detail: "ფოლიკულიდან ახალი თმა იზრდება.", lengths: [42, 62, 46] },
];

export default function HairCycleSection() {
  return (
    <section aria-labelledby="hair-cycle-title" className="!my-12 space-y-8 border-y border-gold/25 py-10 sm:!my-16 sm:py-12">
      <header className="space-y-3">
        <h2 id="hair-cycle-title" className="scroll-mt-28 font-display text-3xl leading-snug text-oxblood sm:text-4xl font-bold">რა ხდება სინამდვილეში?</h2>
        <p className="text-read">ყველაფერი ძალიან მარტივი ასახსნელია.</p>
      </header>
      <div className="space-y-5 leading-[1.85]">
        <p>ორსულობის ცხრა თვის განმავლობაში ქალის ორგანიზმში ჰორმონების დონე ძალიან მაღალია. <strong className="font-semibold text-oxblood">ეს ჰორმონები თმას „იჭერენ“ და არ აძლევენ ცვენის საშუალებას.</strong></p>
        <p>ის ღერებიც კი, რომლებიც ჩვეულებრივ დროს ყოველდღიურად უნდა დაგცვენოდა, ადგილზე რჩება. სწორედ ამიტომ ხდება თმა ორსულობისას ასეთი სქელი.</p>
        <p>მშობიარობის შემდეგ ჰორმონები ისევ ჩვეულ ნიშნულს უბრუნდება. შესაბამისად, ის თმა, რომელიც ცხრა თვე „შეკავებული“ იყო, <strong className="font-semibold text-oxblood">ერთდროულად იწყებს ცვენას.</strong></p>
      </div>
      <figure>
        <ol aria-label="თმის ციკლის სამი ეტაპი" className="grid gap-5 md:grid-cols-3 md:gap-3">
          {stages.map((stage, index) => (
            <li key={stage.title} className="overflow-hidden rounded-2xl border border-gold/20 bg-white/50">
              <div aria-hidden="true" className="relative h-56 overflow-hidden bg-gradient-to-b from-white/10 to-[#ede1d6]">
                <div className="absolute inset-x-0 bottom-0 h-[72px] border-t border-[#cba78f] bg-[#e5cbbb]/70" />
                <div className="absolute inset-x-7 bottom-[30px] flex justify-around">
                  {stage.lengths.map((length, hair) => (
                    <div key={hair} className="relative h-[36px] w-[24px] rounded-b-full border border-[#b18a74] bg-[#f7ede5]">
                      <div className="absolute bottom-[7px] left-1/2 w-[5px] -translate-x-1/2 rounded-full bg-oxblood" style={{ height: length, ...(index === 1 && hair === 1 ? { bottom: 85, transform: "rotate(14deg)" } : {}) }} />
                      <div className="absolute bottom-[4px] left-1/2 h-[12px] w-[9px] -translate-x-1/2 rounded-full bg-oxblood/80" />
                      {index === 2 && <div className="absolute -left-2 bottom-[52px] text-xl text-oxblood">↑</div>}
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2 px-5 pb-6 pt-5">
                <p className="text-sm text-gold-ink">{stage.title}</p>
                <h3 className="font-display text-xl leading-snug text-oxblood font-bold">{stage.phase}</h3>
                <p className="text-base leading-relaxed">{stage.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <figcaption className="mt-3 text-sm leading-relaxed text-read">თმის ციკლის სქემატური გამოსახულება</figcaption>
      </figure>
      <p className="border-l-2 border-gold pl-5 font-display text-xl leading-[1.7] text-oxblood sm:pl-7 sm:text-2xl">ანუ შენ არ კარგავ იმაზე მეტ თმას, ვიდრე უნდა დაგეკარგა. უბრალოდ, ეს პროცესი ერთბაშად დაიძრა…</p>
    </section>
  );
}
