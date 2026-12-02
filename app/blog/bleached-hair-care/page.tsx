import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { bleachedHairArticle } from "../article-details";
import RelatedBlogs from "../RelatedBlogs";
import CourseChoice from "../stress-hair-loss/CourseChoice";

const { path, title, description, cover } = bleachedHairArticle;
const page = pageMetadata(path, title, description, cover);
export const metadata = { ...page, openGraph: { ...page.openGraph, type: "article" as const } };

export default function BleachedHairCarePage() {
  const url = SITE_URL + path;
  return (
    <main className="bg-cream">
      <article className="mx-auto max-w-3xl space-y-5 px-5 pb-14 pt-28 text-base leading-[1.9] text-read sm:px-10 sm:pt-32 sm:text-lg">
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: title,
          description,
          url,
          mainEntityOfPage: url,
          image: SITE_URL + cover,
          inLanguage: "ka",
          author: { "@type": "Organization", name: "THAMRA", url: SITE_URL },
        }} />
        <Link href="/blog" className="text-sm text-gold-ink underline underline-offset-4">← ბლოგი</Link>
        <h1 className="font-display text-[clamp(1.9rem,5vw,3.3rem)] leading-tight text-oxblood font-normal">{title}</h1>
        <Image src={cover} alt="ქალი შეღებილი თმის ბოლოებს აკვირდება" width={1122} height={1402} priority unoptimized className="mx-auto h-auto w-full max-w-[480px] rounded-xl" />
        <p>ხშირად გვგონია, რომ თმის შეღებვით ან გაღიავებით გამოწვეული დაზიანება მხოლოდ გარეგნული პრობლემაა.</p>
        <p>ვფიქრობთ, რომ თუ სწორ ნიღაბს, ზეთს ან სალონურ აღმდგენ პროცედურას ვიპოვით, თმა ისევ დაიბრუნებს ძველ სიმძიმეს და სისქეს.</p>
        <p>მაგრამ რეალობაში ეს პროცესი ბევრად უფრო ღრმად მიდის. ხშირი ქიმიური დამუშავების შემდეგ თმა რადიკალურად იცვლება:</p>
        <ul className="list-disc space-y-3 pl-6 marker:text-gold-ink">
          <li>სველი თმის დავარცხნისას ღერი თითქოს რეზინასავით იწელება და მერე უხმაუროდ წყდება, გაშრობისას კი ტანსაცმელზე სულ პატარა, მოტეხილი ბოლოები რჩება.</li>
          <li>სახის გარშემო, წინა მხარეს, თმა სულ ერთ სიგრძეზე ტყდება და ნიღბების გამოყენების მიუხედავად, გაშრობიდან ორ საათში ისევ უხეში და აფუებულია.</li>
          <li>გაღიავების შემდეგ თმა კარგავს ბუნებრივ სიმძიმეს, ბამბასავით მსუბუქი ხდება, ადვილად იხლართება და ბოლოები მუდმივად იყოფა.</li>
        </ul>
        <Image
          src="/blog/bleached-hair/dry-dyed-ends.webp"
          alt="შეღებილი თმის გამომშრალი და გაყოფილი ბოლოები"
          width={778}
          height={1000}
          unoptimized
          className="mx-auto !my-8 h-auto w-full max-w-[480px] rounded-xl"
        />
        <p>თუ ეს მდგომარეობა შენთვისაც ნაცნობია, პირველ რიგში უნდა იცოდე, რატომ ხდება ეს.</p>
        <p>თმა სინამდვილეში იზრდება. უბრალოდ, მისი აგებულება იმდენად დასუსტებულია, რომ ღერი შუა გზაში ტყდება და სიგრძე წლების განმავლობაში ერთ ნიშნულზე ჩერდება.</p>
        <p>თანამედროვე ტრიქოლოგია თმის ღერს განიხილავს როგორც რთულ ცილოვან არქიტექტურას.</p>
        <h2 className="!mt-10 border-t border-gold/25 pt-7 font-display text-2xl leading-snug text-oxblood font-bold">რა ემართება თმის ღერს გაღიავებისას?</h2>
        <p>გარედან მას ფარავს დამცავი ფენა, კუტიკულა, რომელიც კრამიტივით მჭიდროდ არის დალაგებული.</p>
        <p>მის შიგნით კი მოთავსებულია თმის მთავარი ღერძი, კორტექსი, რომელიც კერატინის ბოჭკოებისა და ბუნებრივი ტენიანობისგან შედგება.</p>
        <p>სწორედ ეს შიდა ბირთვი განსაზღვრავს თმის სიმტკიცეს, წონას და ელასტიურობას.</p>
        <Image
          src="/blog/bleached-hair/hair-shaft-anatomy.webp"
          alt="თმის ღერის აგებულება: კუტიკულა, კორტექსი და მედულა"
          width={1254}
          height={1254}
          unoptimized
          className="mx-auto !my-8 h-auto w-full max-w-[480px] rounded-xl"
        />
        <p>შეღებვის, გაღიავებისა და მაღალი ტემპერატურის რეგულარული გამოყენებისას ეს არქიტექტურა ირღვევა:</p>
        <ul className="list-disc space-y-3 pl-6 marker:text-gold-ink">
          <li><strong>იშლება ცილოვანი ბმები:</strong> საღებავი ხსნის დამცავ ფენას და აღწევს ღერის ბირთვში, სადაც კერატინის ჯაჭვებს აზიანებს. ღერი შიგნიდან ცარიელდება და ფოროვანი ხდება.</li>
          <li><strong>იკარგება ტენიანობის შეკავების უნარი:</strong> გახსნილი კუტიკულა ვეღარ კეტავს წყალს ღერის შიგნით. დაბანიდან რამდენიმე საათში თმა სრულად შრება, კარგავს მოქნილობას და მცირე დაჭიმვისას ტყდება.</li>
          <li><strong>სუსტდება თავის კანის მიკროგარემო:</strong> ქიმიური საღებავები და მუდმივი თერმული სტრესი თავის კანსაც აშრობს, რაც თმის ბოლქვის კვებას აფერხებს.</li>
        </ul>
        <figure className="!my-8">
          <Image
            src="/blog/bleached-hair/hair-shaft-comparison.webp"
            alt="მარცხნივ დაუზიანებელი თმის ღერი, მარჯვნივ გაღიავებით დაზიანებული თმის ღერი"
            width={1774}
            height={887}
            sizes="(min-width: 768px) 688px, calc(100vw - 40px)"
            unoptimized
            className="h-auto w-full rounded-lg border border-gold/20"
          />
          <figcaption className="mt-3 grid grid-cols-2 divide-x divide-gold/40 text-center text-xs italic leading-snug text-read sm:text-sm">
            <span className="block px-2">
              დაუზიანებელი<br />თმის ღერი
            </span>
            {" "}
            <span className="block px-2">
              გაღიავებით დაზიანებული<br />თმის ღერი
            </span>
          </figcaption>
        </figure>
        <h2 className="!mt-10 border-t border-gold/25 pt-7 font-display text-2xl leading-snug text-oxblood font-bold">როგორ მოუარო დაზიანებულ თმას?</h2>
        <p>აღმდგენი ნიღბები, ბალზამები და ზეთები აუცილებელია ყოველდღიური მოვლისთვის, მაგრამ მათ ერთი ბუნებრივი შეზღუდვა აქვთ.</p>
        <p>უკვე გაზრდილი თმის ღერი ბიოლოგიურად მკვდარი ქსოვილია. მას არ აქვს სისხლის მიმოქცევა და თვითაღდგენის უნარი. ნიღაბი მხოლოდ გარედან ქმნის თხელ აპკს, რომელიც მომდევნო დაბანისას ირეცხება.</p>
        <p>იმისთვის, რომ თმამ რეალურად დაიბრუნოს სიმკვრივე და სიგრძე, პროცესი უნდა დაიწყოს იქ, სადაც თმა ცოცხალია: თავის კანის სიღრმეში, თმის ფოლიკულში.</p>
        <p>როდესაც ბოლქვს შიგნიდან ვაწვდით ბიოაქტიურ ცილებსა და ტენიანობის შემანარჩუნებელ ნივთიერებებს, ახალი ღერი თავიდანვე ბევრად უფრო მკვრივი, ელასტიური და გარეგანი დაზიანების მიმართ გამძლე იზრდება.</p>
        <p>შიდა აღდგენის პარალელურად, სცადე სამი მარტივი ცვლილება შენს რუტინაში:</p>
        <ul className="list-disc space-y-3 pl-6 marker:text-gold-ink">
          <li><strong>დაივარცხნე თმა ფრთხილად:</strong> სველ მდგომარეობაში თმის ცილოვანი ბმები ყველაზე მყიფეა. გამოიყენე ფართოკბილებიანი სავარცხელი მხოლოდ მაშინ, როცა თმაზე ბალზამი გისვია, ან დაელოდე მის თითქმის სრულ გაშრობას.</li>
          <li><strong>აკონტროლე ტემპერატურა:</strong> 180 °C-ზე მაღალი ტემპერატურა თმის ღერში დარჩენილ ტენიანობას აორთქლებს და შიგნიდან აზიანებს სტრუქტურას. ყოველთვის გამოიყენე თერმოდამცავი საშუალება.</li>
          <li><strong>მიეცი ორგანიზმს მაღალშეწოვადი საშენი მასალა:</strong> თმა ცილისგან შენდება, ამიტომ ყოველდღიურ რაციონსა და ნუტრიციულ მხარდაჭერაში კერატინისა და კოლაგენის არსებობა გადამწყვეტია.</li>
        </ul>
        <Image src="/blog/bleached-hair/morning-ritual.webp" alt="THAMRA-ს შეფუთვა და კენკრის სასმელი დილის შუქზე" width={1122} height={1402} unoptimized className="mx-auto h-auto w-full max-w-[480px] rounded-xl" />
        <h2 className="!mt-10 border-t border-gold/25 pt-7 font-display text-2xl leading-snug text-oxblood font-bold">THAMRA Nano Collagen Hair Active Da-1</h2>
        <p>სწორედ ამ ბიოლოგიური მიდგომით შევქმენით <Link href="/product/nano-collagen" className="font-semibold text-oxblood underline underline-offset-4">THAMRA Nano Collagen Hair Active Da-1</Link>. კანადელ ბიოქიმიკოს ანდრეს ვან რიეზენთან ერთად თამრას გუნდმა შექმნა სინერგიული ფორმულა, რომელიც თმის ღერს შიგნიდან აშენებს და უბრუნებს მას ქიმიური დამუშავებით დაკარგულ სიმტკიცეს.</p>
        <p>ნახე, როგორ მუშაობს თითოეული კომპონენტი დაზიანებული და მტვრევადი თმის აღსადგენად:</p>
        <ul className="list-disc space-y-3 pl-6 marker:text-gold-ink">
          <li><strong>ჰიდროლიზებული კერატინი HNS (500 მგ):</strong> ბიოხელმისაწვდომი კერატინი, რომელიც უშუალოდ თმის ღერის მთავარი საშენი ცილაა. ის აძლიერებს ცილოვან ბმებს, ამცირებს ღერის შუა გზაში გადატეხვას და თმას სიმტკიცეს მატებს.</li>
          <li><strong>ნანო-კოლაგენის პეპტიდები (3,000 მგ):</strong> ულტრადაბალ მოლეკულურ წონამდე დაშლილი კოლაგენი ორგანიზმში დანაკარგის გარეშე შეიწოვება. ის კვებავს თმის ფოლიკულს და უზრუნველყოფს, რომ ახალი თმა თავიდანვე სქელი და ჯანსაღი გაიზარდოს.</li>
          <li><strong>ჰიალურონის მჟავა (120 მგ) და ვიტამინი B5 (28 მგ):</strong> ორი კომპონენტი, რომელიც ებრძვის გაღიავებით გამოწვეულ ქრონიკულ სიმშრალეს. ჰიალურონის მჟავა აკავებს ტენიანობას უჯრედულ დონეზე, ვიტამინი B5 კი თმას ელასტიურობასა და ბუნებრივ ბზინვარებას უბრუნებს.</li>
          <li><strong>დაპატენტებული ბიოტინი Lustriva® (200 მკგ):</strong> ბიოტინისა და სილიციუმის კლინიკურად დადასტურებული ფორმა, რომელიც ამკვრივებს თმის ღერს და უბრუნებს მას დაკარგულ სიმძიმესა და სისავსეს.</li>
          <li><strong>ლიპოსომური ვიტამინი C (75 მგ), ლიპოსომური D3 (25 მკგ) და სუფთა თუთია (15 მგ):</strong> დაცულ ლიპოსომურ გარსში მოთავსებული ვიტამინები დანაკარგის გარეშე აღწევს ბოლქვამდე. ვიტამინი C ხელს უწყობს საკუთარი კოლაგენის გამომუშავებას, თუთია კი იცავს ფოლიკულს დაზიანებისგან.</li>
          <li><strong>L-თეანინი (200 მგ):</strong> ამშვიდებს ნერვულ სისტემას და ქმნის მშვიდ შინაგან გარემოს, სადაც თმის ზრდის ფაზა შეუფერხებლად მიმდინარეობს.</li>
        </ul>
        <h2 className="!mt-10 border-t border-gold/25 pt-7 font-display text-2xl leading-snug text-oxblood font-bold">როდის იგრძნობ ცვლილებას?</h2>
        <p>თმის სტრუქტურის განახლებას დრო და სტაბილურობა სჭირდება. დღეში ერთხელ, ჭიქა წყალში გახსნი ერთ საზომ კოვზს და 30 წამში ასრულებ შენს ყოველდღიურ რიტუალს.</p>
        <ul className="list-disc space-y-3 pl-6 marker:text-gold-ink">
          <li>პირველ 3–4 კვირაში თმა ხდება უფრო რბილი, ტენიანი და დამყოლი, ვარცხნისას კი აღარ იმუხტება და აღარ იხლართება.</li>
          <li>მეორე და მესამე თვეში იზრდება ახალი, მკვრივი ღერები, თმა წყვეტს შუა გზაში გადატეხვას და იბრუნებს ბუნებრივ სიგრძესა და ბზინვარებას.</li>
        </ul>
        <Image
          src="/blog/bleached-hair/hair-texture-comparison.webp"
          alt="ღია ფერის თმის ტექსტურის ორი კადრი გვერდიგვერდ"
          width={1254}
          height={1254}
          unoptimized
          className="mx-auto !my-8 h-auto w-full max-w-[480px] rounded-xl"
        />
        <CourseChoice />
        <p>გაქვს შეკითხვა, როგორ აღადგინო შეღებვით დაზიანებული თმა? <Link href="https://www.facebook.com/profile.php?id=61591199567325" className="text-oxblood underline underline-offset-4">მოგვწერე პირად შეტყობინებაში</Link> და სიამოვნებით გაგიწევთ ინდივიდუალურ კონსულტაციას.</p>
      </article>
      <RelatedBlogs path={path} />
    </main>
  );
}
