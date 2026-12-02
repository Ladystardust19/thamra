import Image from "next/image";
import { ChevronDown } from "lucide-react";

const ingredients = [
  {
    title: "ჰიდროლიზებული კერატინი HNS (500 მგ)",
    description: "ბიოხელმისაწვდომი კერატინი, რომელიც უშუალოდ თმის ღერის მთავარი საშენი ცილაა. ის აძლიერებს ცილოვან ბმებს, ამცირებს ღერის შუა გზაში გადატეხვას და თმას სიმტკიცეს მატებს.",
    images: ["keratin"],
  },
  {
    title: "ნანო-კოლაგენის პეპტიდები (3,000 მგ)",
    description: "ულტრადაბალ მოლეკულურ წონამდე დაშლილი კოლაგენი ორგანიზმში დანაკარგის გარეშე შეიწოვება. ის კვებავს თმის ფოლიკულს და უზრუნველყოფს, რომ ახალი თმა თავიდანვე სქელი და ჯანსაღი გაიზარდოს.",
    images: ["nano-collagen"],
  },
  {
    title: "ჰიალურონის მჟავა (120 მგ) და ვიტამინი B5 (28 მგ)",
    description: "ორი კომპონენტი, რომელიც ებრძვის გაღიავებით გამოწვეულ ქრონიკულ სიმშრალეს. ჰიალურონის მჟავა აკავებს ტენიანობას უჯრედულ დონეზე, ვიტამინი B5 კი თმას ელასტიურობასა და ბუნებრივ ბზინვარებას უბრუნებს.",
    images: ["hyaluronic-acid", "vitamin-b5"],
  },
  {
    title: "დაპატენტებული ბიოტინი Lustriva® (200 მკგ)",
    description: "ბიოტინისა და სილიციუმის კლინიკურად დადასტურებული ფორმა, რომელიც ამკვრივებს თმის ღერს და უბრუნებს მას დაკარგულ სიმძიმესა და სისავსეს.",
    images: ["biotin"],
  },
  {
    title: "ლიპოსომური ვიტამინი C (75 მგ), ლიპოსომური D3 (25 მკგ) და სუფთა თუთია (15 მგ)",
    description: "დაცულ ლიპოსომურ გარსში მოთავსებული ვიტამინები დანაკარგის გარეშე აღწევს ბოლქვამდე. ვიტამინი C ხელს უწყობს საკუთარი კოლაგენის გამომუშავებას, თუთია კი იცავს ფოლიკულს დაზიანებისგან.",
    images: ["vitamin-c", "vitamin-d3", "zinc"],
  },
  {
    title: "L-თეანინი (200 მგ)",
    description: "ამშვიდებს ნერვულ სისტემას და ქმნის მშვიდ შინაგან გარემოს, სადაც თმის ზრდის ფაზა შეუფერხებლად მიმდინარეობს.",
    images: ["l-theanine"],
  },
];

export default function IngredientDetails() {
  return (
    <section aria-labelledby="bleached-ingredients-title" className="!my-10">
      <div className="mb-4 border-b border-gold/30 pb-3">
        <h3 id="bleached-ingredients-title" className="font-display text-2xl font-bold leading-tight text-oxblood sm:text-3xl">
          შემადგენლობა
        </h3>
      </div>
      <div className="grid items-start gap-3 sm:grid-cols-2 sm:gap-4">
        {ingredients.map(({ title, description, images }) => (
          <details key={title} name="bleached-hair-ingredients" className="group min-w-0 rounded-xl border border-gold/25 bg-paper open:border-gold-ink/50">
            <summary className="block cursor-pointer list-none rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="flex justify-center gap-1.5 rounded-t-xl bg-surface px-2 py-3 sm:gap-2 sm:px-3">
                {images.map((image) => (
                  <Image
                    key={image}
                    src={`/blog/nano-ingredients/${image}-clean.webp`}
                    alt=""
                    width={1122}
                    height={1402}
                    sizes="76px"
                    quality={92}
                    className="h-auto w-[min(26%,76px)] rounded-md"
                  />
                ))}
              </span>
              <span className="flex min-h-[6rem] flex-col justify-between gap-3 px-4 py-3 sm:min-h-[7.5rem]">
                <span className="text-sm font-bold leading-snug text-oxblood sm:text-base">{title}</span>
                <span className="flex items-center justify-between gap-2 border-t border-gold/20 pt-2 text-xs font-medium leading-snug text-gold-ink">
                  <span className="group-open:hidden">ნახე აღწერა</span>
                  <span className="hidden group-open:inline">დაკეცე აღწერა</span>
                  <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0 group-open:rotate-180" />
                </span>
              </span>
            </summary>
            <p className="border-t border-gold/20 px-4 py-3 text-sm leading-relaxed text-read">{description}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
