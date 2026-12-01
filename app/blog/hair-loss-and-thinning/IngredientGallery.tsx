import Image from "next/image";
import { ChevronDown } from "lucide-react";

const ingredients = [
  { id: "nano-collagen", name: "ნანო-კოლაგენი", amount: "3 000 მგ", description: "კოლაგენის ცილის მცირე პეპტიდები. ფორმულის ერთ-ერთი მთავარი კომპონენტი." },
  { id: "keratin", name: "კერატინი HNS", amount: "500 მგ", description: "ცილა, რომლისგანაც თმის ღერი ძირითადად შედგება." },
  { id: "biotin", name: "ბიოტინი Lustriva®", description: "ფორმულაში გამოყენებული დაპატენტებული ბიოტინი, რომელიც თმის სიმკვრივის მხარდასაჭერადაა შერჩეული." },
  { id: "vitamin-c", name: "ლიპოსომური ვიტამინი C", description: "ვიტამინი C ლიპიდურ გარსში. ვიტამინი C მონაწილეობს ორგანიზმში კოლაგენის წარმოქმნაში." },
  { id: "vitamin-d3", name: "ვიტამინი D3", description: "ფორმულაში შემავალი ცხიმში ხსნადი ვიტამინი." },
  { id: "hyaluronic-acid", name: "ჰიალურონის მჟავა", description: "წყლის შემაკავებელი ნივთიერება, რომელიც ფორმულაში თმის ტენიანობისა და ბზინვარების მხარდასაჭერადაა შეტანილი." },
  { id: "zinc", name: "თუთია", description: "ფორმულაში გამოყენებული მინერალი თმის ძირების მხარდასაჭერად." },
  { id: "vitamin-b5", name: "ვიტამინი B5", description: "პანტოთენის მჟავა, ფორმულის ერთ-ერთი B ჯგუფის ვიტამინი." },
  { id: "l-theanine", name: "L-თიანინი", description: "ამინომჟავა, რომელიც ჩაის ფოთლებშიც გვხვდება და ამ ფორმულაში სტრესის მიმართულებისთვისაა შერჩეული." },
];

const imageFolder = "/blog/nano-ingredients";

export default function IngredientGallery() {
  return (
    <section aria-labelledby="ingredient-gallery-title" id="ingredients" className="scroll-mt-28 space-y-5">
      <details className="group rounded-lg border border-gold/30 bg-cream">
        <summary id="ingredient-gallery-title" className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-4 py-4 font-display text-lg text-oxblood focus-visible:outline focus-visible:outline-oxblood [&::-webkit-details-marker]:hidden">
          <span>ნახე სრული შემადგენლობა</span>
          <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 group-open:rotate-180" />
        </summary>
        <ul className="grid gap-4 border-t border-gold/25 p-3 sm:p-4 sm:grid-cols-2">
          {ingredients.map(({ id, name, amount, description }) => (
            <li key={id} id={`ingredient-${id}`} className="scroll-mt-28 overflow-hidden rounded-lg border border-gold/25 bg-cream">
              <Image src={`${imageFolder}/${id}-clean.webp`} alt="" width={1122} height={1402} quality={94}
                sizes="(min-width: 1170px) 352px, (min-width: 1024px) calc((100vw - 380px) / 2), (min-width: 640px) calc((100vw - 96px) / 2), calc(100vw - 40px)"
                className="h-auto w-full" />
              <div className="px-4 py-4">
                <h4 className="font-display text-lg leading-snug text-oxblood">{name}</h4>
                {amount && <p className="mt-1 text-sm text-gold-ink">{amount}</p>}
                <p className="mt-2 text-sm leading-relaxed text-read sm:text-base">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
