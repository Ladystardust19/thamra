import { Plus, Atom } from "lucide-react";
const ingredients = [
  {
    "name": "ნანოკოლაგენის პეპტიდები (3 000 მგ)",
    "body": "მიკრონაწილაკებად დაშლილი ცილა, რომელსაც ორგანიზმი სრულად ითვისებს. მშობიარობის შემდეგ ის ავსებს ორგანიზმში შემცირებულ კოლაგენის მარაგს, ამაგრებს თმის ძირებს და საფეთქლებთან ახალი, ძლიერი ღერების ამოსვლას ეხმარება."
  },
  {
    "name": "ჰიდროლიზებული კერატინი HNS (500 მგ)",
    "body": "ბიოაქტიური ცილა, რომელიც უშუალოდ თმის ღერის სტრუქტურას აშენებს. ის ამცირებს მშობიარობის შემდგომ ინტენსიურ ცვენას, ავსებს დაზიანებულ უბნებს და თითოეულ ღერს სიმტკიცეს მატებს."
  },
  {
    "name": "დაპატენტებული ბიოტინი Lustriva® (200 მკგ)",
    "body": "ბიოტინისა და სილიციუმის კლინიკურად დადასტურებული ფორმა. ის ასქელებს უკვე არსებულ თმას, რის შედეგადაც საფეთქლებთან შეთხელებული ადგილები ივსება და თმას ძველი მოცულობა უბრუნდება."
  },
  {
    "name": "ლიპოსომური ვიტამინი D3 (25 მკგ) და ლიპოსომური ვიტამინი C (75 მგ)",
    "body": "დაცულ ლიპოსომურ გარსში მოთავსებული ვიტამინები უჯრედებამდე დანაკარგის გარეშე აღწევს. D3 აღვიძებს მიძინებულ თმის ბოლქვებს, ხოლო ვიტამინი C აორმაგებს ნანოკოლაგენის ათვისებას და გამოფიტულ ორგანიზმს ენერგიას მატებს."
  },
  {
    "name": "სუფთა ელემენტური თუთია (15 მგ) და ვიტამინი B5 (28 მგ)",
    "body": "აუცილებელი მიკროელემენტები თმის ფოლიკულის სიჯანსაღისთვის. თუთია აჩერებს ცვენას და აჩქარებს რეგენერაციას, ვიტამინი B5 კი იცავს თმას მტვრევადობისგან."
  },
  {
    "name": "ჰიალურონის მჟავა (120 მგ)",
    "body": "ტენიანობის შემანარჩუნებელი ბუნებრივი კომპონენტი. ის აქრობს მშობიარობის შემდეგ გაჩენილ სიმშრალეს, არბილებს თმას და ბუნებრივ ბზინვარებას უბრუნებს."
  },
  {
    "name": "L-თიანინი (200 მგ)",
    "body": "მწვანე ჩაის ბუნებრივი ამინომჟავა. უძილო ღამეებისა და მუდმივი დაძაბულობის ფონზე ის ამშვიდებს ნერვულ სისტემას ძილიანობის გარეშე და იცავს თმის ძირებს სტრესით გამოწვეული შეთხელებისგან."
  }
];
export default function IngredientNotes() {
return <div className="!my-8 divide-y divide-gold/20 rounded-2xl border border-gold/25 bg-white/40 px-5 sm:px-8">
{ingredients.map(({name, body}) => {
const split = body.indexOf(". ");
return <details key={name} className="group py-6">
<summary className="flex cursor-pointer list-none items-start gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oxblood sm:gap-4 [&::-webkit-details-marker]:hidden">
<Atom aria-hidden="true" strokeWidth={1.2} className="mt-1 h-7 w-7 shrink-0 text-gold-ink" />
<span className="flex-1 space-y-3"><span className="block font-display text-xl leading-snug text-oxblood sm:text-2xl">{name.split(/(\([^)]*\))/).map((part, index) => part.startsWith("(") ? <span key={index} className="inline-block font-body text-sm font-normal text-gold-ink">{part}</span> : <span key={index}>{part}</span>)}</span>
<span className="block text-base leading-[1.8] text-read">{body.slice(0,split+1)}</span>
<span className="block text-sm text-gold-ink group-open:hidden">წაიკითხე ვრცლად</span></span>
<Plus aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-oxblood transition-transform group-open:rotate-45" />
</summary><p className="ml-11 mt-4 border-l border-gold/30 pl-4 text-base leading-[1.85]">{body.slice(split+2)}</p>
</details>})}</div>;
}