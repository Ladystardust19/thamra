import Image from "next/image";
import { ChevronDown } from "lucide-react";

const formulas = {
  nano: [
    {
      title: "ნანო-კოლაგენი და კერატინი HNS",
      benefit: "ნუტრიციული ბაზის შევსება",
      description: "3,000 მგ ნანოკოლაგენის პეპტიდები და 500 მგ ხსნადი კერატინი HNS დაშლილია მცირე მოლეკულებად, რის გამოც სრულად გადადის სისხლში და თმის ბოლქვს ახალი ღერების ასაშენებლად საჭირო ცილებით ამარაგებს.",
      images: ["/blog/nano-ingredients/nano-collagen-clean.webp", "/blog/nano-ingredients/keratin-clean.webp"],
    },
    {
      title: "L-თეანინი",
      benefit: "ნერვული სისტემის დაცვა",
      description: "200 მგ L-თეანინი ამშვიდებს დაძაბულობას ძილიანობის გარეშე, ხსნის კაპილარების სპაზმს და უზრუნველყოფს, რომ საკვები ნივთიერებები დაუბრკოლებლად მივიდეს ფოლიკულამდე.",
      images: ["/blog/nano-ingredients/l-theanine-clean.webp"],
    },
    {
      title: "ბიოტინი Lustriva®, ჰიალურონის მჟავა და B5",
      benefit: "ღერის სიმკვრივისა და დიამეტრის ზრდა",
      description: "200 მკგ დაპატენტებული ბიოტინი Lustriva® ზრდის თითოეული ღერის სისქეს, ხოლო 120 მგ ჰიალურონის მჟავა და 28 მგ ვიტამინი B5 ატენიანებს თმას და იცავს ბოლოებს გადატეხვისგან.",
      images: ["/blog/nano-ingredients/biotin-clean.webp", "/blog/nano-ingredients/hyaluronic-acid-clean.webp", "/blog/nano-ingredients/vitamin-b5-clean.webp"],
    },
    {
      title: "ლიპოსომური D3, ლიპოსომური C და თუთია",
      benefit: "უჯრედული შეწოვის სიზუსტე",
      description: "ლიპოსომური ვიტამინი D3 (25 მკგ), ლიპოსომური ვიტამინი C (75 მგ) და 15 მგ სუფთა თუთია დაცული ფორმით აღწევს ბოლქვამდე და ასტიმულირებს თმის განახლების ბუნებრივ ფაზას.",
      images: ["/blog/nano-ingredients/vitamin-d3-clean.webp", "/blog/nano-ingredients/vitamin-c-clean.webp", "/blog/nano-ingredients/zinc-clean.webp"],
    },
  ],
  venice: [
    {
      title: "ჯუჯა პალმა",
      benefit: "ფოლიკულის დაცვა ჰორმონალური მგრძნობელობისგან",
      description: "ფორმულაში შემავალი ჯუჯა პალმა (სო პალმეტო) მუშაობს როგორც ბუნებრივი ფარი და იცავს თმის ბოლქვს იმ ჰორმონალური ფაქტორებისგან, რომლებიც მენოპაუზის დროს თმის გათხელებას იწვევს.",
      images: ["/ingredients/saw-palmetto.webp"],
    },
    {
      title: "მაკა, ტოკოტრიენოლები და თერაკურმინი",
      benefit: "შინაგანი ბალანსი და ენერგია",
      description: "მაკა, ტოკოტრიენოლის კომპლექსი და თერაკურმინი ეხმარება ორგანიზმს ასაკობრივ გარდაქმნებთან ადაპტაციაში და ამცირებს ფოლიკულის გარშემო არსებულ მიკროანთებას.",
      images: ["/ingredients/maca.webp", "/ingredients/tocotrienols.webp", "/ingredients/theracurmin.webp"],
    },
    {
      title: "ზღვის პეპტიდები, ჰიალურონი და ფუკოიდანი",
      benefit: "სიმკვრივისა და სისავსის დაბრუნება",
      description: "ზღვის პეპტიდების კომპლექსი, ჰიალურონი და ფუკოიდანი კვებავს და ატენიანებს თმას ფესვიდან ღერის ბოლომდე, რის შედეგადაც თმა იბრუნებს დაკარგულ მოცულობასა და სიცოცხლისუნარიანობას.",
      images: ["/ingredients/marine-collagen.webp", "/ingredients/hyaluronic-acid.webp", "/ingredients/fucoidan.webp"],
    },
  ],
};

export default function FormulaDetails({ formula }: { formula: keyof typeof formulas }) {
  const headingId = `${formula}-composition`;

  return (
    <section aria-labelledby={headingId}>
      <h3 id={headingId} className="mb-4 font-display text-xl font-bold text-oxblood">
        შემადგენლობა
      </h3>
      <div className="grid items-start gap-5 sm:grid-cols-2">
        {formulas[formula].map(({ title, benefit, description, images }) => (
          <details key={title} name={headingId} className="group min-w-0 rounded-2xl border border-gold/30 bg-paper open:border-gold-ink/50">
            <summary className="block cursor-pointer list-none rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="flex aspect-[2/1] gap-px overflow-hidden rounded-t-2xl bg-surface">
                {images.map((src) => (
                  <span key={src} className="relative min-w-0 flex-1">
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes={images.length === 1
                        ? "(min-width: 808px) 374px, (min-width: 640px) 46vw, 94vw"
                        : "(min-width: 808px) 187px, (min-width: 640px) 23vw, 47vw"}
                      quality={90}
                      className="object-cover"
                    />
                  </span>
                ))}
              </span>
              <span className="flex min-h-28 items-center justify-between gap-4 px-5 py-4">
                <span>
                  <span className="block text-base font-bold leading-snug text-oxblood sm:text-lg">{title}</span>
                  <span className="mt-2 block text-xs font-medium text-gold-ink">
                    <span className="group-open:hidden">ნახე აღწერა</span>
                    <span className="hidden group-open:inline">დაკეცე აღწერა</span>
                  </span>
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/40 text-oxblood">
                  <ChevronDown aria-hidden="true" className="h-4 w-4 group-open:rotate-180" />
                </span>
              </span>
            </summary>
            <div className="border-t border-gold/25 px-5 py-4 text-base leading-relaxed">
              <p className="mb-2 font-bold text-oxblood">{benefit}</p>
              <p>{description}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
