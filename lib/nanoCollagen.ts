// THAMRA — NANO COLLAGEN HAIR ACTIVE DA-1 landing-page content.
// Georgian copy is supplied verbatim by the brand — do not rewrite.
//
// Prices come from lib/products.ts (getProduct). The 1-month bundle maps to the
// existing "nano-collagen" catalog entry. The 3-month bundle maps to the
// hidden "nano-collagen-3m" entry.

export const CATALOG_ID = "nano-collagen";
export const BUNDLE_3M_ID = "nano-collagen-3m";

// ---------------------------------------------------------------- 1. Hero
export const HERO = {
  eyebrow: "სილამაზის ყოველდღიური რიტუალი",
  title: "NANO COLLAGEN\nHAIR ACTIVE DA-1",
  benefits: [
    "პირველი და ერთადერთი საკვები დანამატი, რომელიც ბუნებრივად ამცირებს ინტენსიურ ცვენას და აღადგენს მსხვრევად თმას მაღალათვისებადი საშენი ცილებით.",
    "ააქტიურებს ახალი თმის ზრდას & შესამჩნევათ ასქელებს თმას",
    "ბუსტავს თმის ბზინვარებას, ატენიანებს სკალპს &  ანელებს ფოლიკულის დაბერებას",
  ],
  cta: "შეუკვეთე ახლავე",
  note: {
    label: "ლიმიტირებული გამოშვება",
    text: "პერსონალური, უფასო მიტანა მთელ საქართველოში",
  },
} as const;

// Purchase bundles. `id` is the checkout plan id; price/duration resolve from
// the catalog so the displayed number and the charged amount never drift.
export const BUNDLES = [
  {
    id: CATALOG_ID,
    badge: null as string | null,
    title: "ერთი თვე",
    servings: "30 პორცია",
    note: null,
  },
  {
    id: BUNDLE_3M_ID,
    badge: "ყველაზე პოპულარული" as string | null,
    title: "3 თვე",
    servings: "90 პორცია",
    note: "ერთი თვე უფასოდ",
  },
];

// ------------------------------------------------- 4. Product comparison
export const COMPARE = {
  title: "რით გამოირჩევა THAMRA?",
  featureHeading: "რას იღებ",
  columns: [
    { id: "thamra", label: "THAMRA Da-1", featured: true },
    { id: "other", label: "სხვა დანამატები", featured: false },
  ],
  rows: [
    { feature: "სწრაფი და ადვილი შეწოვა", includes: { thamra: true, other: false } },
    { feature: "ნანო-კოლაგენი <1000 დალტონი", includes: { thamra: true, other: false } },
    { feature: "გამოქვეყნებული კვლევები კომპონენტებზე", includes: { thamra: true, other: "ზოგჯერ" } },
    { feature: "შემოწმებულია მძიმე მეტალებზე", includes: { thamra: true, other: "ზოგჯერ" } },
    { feature: "ამცირებს სტრესულ ცვენას", includes: { thamra: true, other: false } },
    { feature: "თმის გასქელება მე-3 კვირიდან", includes: { thamra: true, other: false } },
    { feature: "არ მოქმედებს წონაზე", includes: { thamra: true, other: "ზოგჯერ" } },
  ],
} as const;

// --------------------------------------------- 2. What's in each spoonful
export const INGREDIENTS = {
  title: ["თმის სიჯანსაღის", "9 ესენციური", "ნუტრიენტი"] as const,
  subhead:
    "9 აქტიური კომპონენტი, რომლებიც ერთმანეთს აძლიერებენ. თითოეული მათგანი პასუხისმგებელია თმის სიმტკიცეზე, სიხშირესა და ბზინვარებაზე.",
  overview: "/nano-collagen/formula/formula-berry-powder.webp",
  chooseBundle: "შეკვეთა",
  items: [
    {
      image: "/blog/nano-ingredients/nano-collagen-clean.webp",
      name: "ნანო-კოლაგენი",
      text: "ანიჭებს თმის ღერს სიმკვრივეს, ახალი თმის ზრდის აქტივატორი",
    },
    {
      image: "/blog/nano-ingredients/keratin-clean.webp",
      name: "ჰიდროლიზებული კერატინი",
      text: "ავსებს და აღადგენს თმის ბუნებრივ სტრუქტურას, ხდის მას გლუვს.",
    },
    {
      image: "/blog/nano-ingredients/biotin-clean.webp",
      name: "D-ბიოტინი",
      text: "ეხმარება თმას ჯანსაღ ზრდაში და ანიჭებს ბუნებრივ ბზინვარებას.",
    },
    {
      image: "/blog/nano-ingredients/zinc-clean.webp",
      name: "თუთია (Zinc Picolinate)",
      text: "ამაგრებს თმის ძირებს და იცავს თმას გარემო ფაქტორებისგან.",
    },
    {
      image: "/blog/nano-ingredients/l-theanine-clean.webp",
      name: "L-თიანინი",
      text: "გეხმარება სიმშვიდის შენარჩუნებაში და იცავს თმას სტრესისგან გამოწვეული ცვენისგან.",
    },
    {
      image: "/blog/nano-ingredients/vitamin-c-clean.webp",
      name: "ვიტამინი C",
      text: "ეხმარება ორგანიზმს ნანო-კოლაგენის სრულად ათვისებაში და მატებს თმას სიცოცხლეს.",
    },
    {
      image: "/blog/nano-ingredients/vitamin-d3-clean.webp",
      name: "ვიტამინი D3",
      text: "კვებავს თმის ბოლქვებს, აძლიერებს თმის ძირებს და ხელს უწყობს ახალი თმის ზრდას.",
    },
    {
      image: "/blog/nano-ingredients/hyaluronic-acid-clean.webp",
      name: "ჰიალურონის მჟავა",
      text: "ღრმად ატენიანებს თავის კანსა და თმის ღერს, აქრობს სიმშრალეს.",
    },
    {
      image: "/blog/nano-ingredients/vitamin-b5-clean.webp",
      name: "ვიტამინი B5",
      text: "თმას ხდის უფრო რბილს, დამყოლს და მატებს ბუნებრივ მოცულობას.",
    },
  ],
};

// ---------------------------------------------- 3. Results timeline (90 days)
export const TIMELINE = {
  title: "რას იგრძნობ და დაინახავ 3 თვის განმავლობაში?",
  descriptions: [
    "თავის კანი ხდება უფრო დატენიანებული, თმა კი ბევრად რბილია შეხებისას. სავარცხელზე სულ უფრო ნაკლებ თმას ამჩნევ.",
    "თმის ძირები ძლიერდება. თმას უბრუნდება ბუნებრივი ბზინვარება და ჯანსაღი იერი.",
    "სარკეში ხედავ შესამჩნევად უფრო სავსე, ხშირ და ცოცხალ თმას, რომელიც მარტივად იღებს სასურველ ფორმას.",
  ],
};

// ----------------------------------------------------- 5. How to use (ritual)
export const RITUAL = {
  title: "მხოლოდ 1 წუთი დღეში სრულყოფილი თმისთვის",
  images: [
    {
      src: "/nano-collagen/ritual-berry-powder.webp",
      alt: "წითელი ფხვნილი თასსა და ხის კოვზში, ჟოლოსა და მაყვალთან ერთად",
    },
    {
      src: "/nano-collagen/ritual-stirring-berry-drink.webp",
      alt: "ჭიქაში კენკრის სასმელს ხის ჩხირით ურევენ",
    },
  ],
  steps: [
    {
      n: "01",
      title: "შეაერთე",
      text: "ერთი საზომი კოვზი NANO COLLAGEN HAIR ACTIVE გახსენი 200 მლ ოთახის ტემპერატურის წყალში.",
    },
    {
      n: "02",
      title: "გააცოცხლე",
      text: "მსუბუქად მოურიე და მიეცი რამდენიმე წამი, სანამ ფხვნილი სრულად არ შეერწყმება წყალს.",
    },
    {
      n: "03",
      title: "მიიღე",
      text: "მიირთვი ყოველ დღე და დატკბი შენს თმაზე ზრუნვით.",
    },
  ],
};

// ------------------------------------------------ 6. Expert perspectives
export const EXPERTS = {
  title: "ექსპერტების სიტყვა",
  productName: "NANO COLLAGEN HAIR ACTIVE DA-1",
  items: [
    {
      name: "Andries van Riezen",
      role: "THAMRA-ს მთავარი ფორმულატორი · Biochemist · Nutraceutical Formulation Expert · Acenzia Bio-Science R&D (Ontario, Canada)",
      quote: {
        beforeProduct: "საკვები დანამატის ფორმულის შექმნისას იშვიათად ხდება, რომ ნედლეულსა და დროზე შეზღუდვა არ არსებობდეს.",
        afterProduct: "-ზე მუშაობისას ზუსტად ეს თავისუფლება მქონდა. 9 კომპონენტი უმაღლესი სიზუსტით დავაბალანსე და ნანო-კოლაგენის სწრაფი შეწოვა ისე სრულვყავი, რომ ორგანიზმმა თითოეული მილიგრამი რეალურად აითვისოს.\n\nროცა ფორმულა უკომპრომისოა, შედეგი დროის საკითხია: მკვრივი, ძლიერი და ჯანსაღი თმა.",
      },
      image: "/andries-van-riezen.webp",
      imagePosition: "50% 22%",
    },
    {
      name: "Lasha Jakeli",
      role: "MD · Neurologist · Stress Physiology Expert · პლატფორმა „Mindor“-ის დამფუძნებელი",
      quote: {
        beforeProduct: "ნერვული სისტემა და მთლიანი სხეულის ჯანმრთელობა განუყოფელია. როცა ორგანიზმი მუდმივ სტრესშია, ის ენერგიას ზრდიდან გადარჩენისკენ მიმართავს, თმა კი ამას პირველი გრძნობს.",
        afterProduct:
          "-ზე მუშაობისას ჩემი წვლილი სწორედ ამ ფაქტორზე მუშაობა იყო. ფორმულაში იაპონური **L-თიანინი** და მკვებავი კომპლექსი გავაერთიანე, რომ ორგანიზმმა სიმშვიდე და შინაგანი ბალანსი იპოვოს.\n\nროდესაც სხეული გადარჩენის რეჟიმიდან გამოდის, სტრესით გამოწვეული ცვენა უბრუნდება ბუნებრივ სიხშირეს.",
      },
      image: "/nano-collagen/lasha-jakeli-portrait.webp",
      lossless: true,
      imageScale: 1.2,
      imagePosition: "50% 17%",
    },
    {
      name: "Maia Sidamonishvili",
      role: "MD · Founder · Gynecologist · THAMRA-ს მთავარი მრჩეველი",
      quote: {
        beforeProduct: "როგორც გინეკოლოგი, წლებია ვხედავ, რომ ქალის სხეული ერთიანი, მგრძნობიარე სისტემაა. თმა კი მისი შინაგანი რიტმისა და სასიცოცხლო ძალის ყველაზე გულწრფელი ხმა.",
        afterProduct:
          "-ის შექმნისას ჩემი წვლილი სწორედ ქალის ორგანიზმის უნიკალური თავისებურებების გათვალისწინება იყო, დამეკავშირებინა ფორმულა რეალურ ცხოვრებასთან, ჰორმონალურ ბალანსსა და იმ შინაგან საჭიროებებთან, რომლებსაც ქალი წლების განმავლობაში გადის.",
      },
      image: "/maia-sidamonishvili-jakeli.webp",
      imagePosition: "50% 17%",
    },
    {
      name: "Tomoyuki Amano",
      role: "PhD Neuroscientist · Biomedical Researcher · Georgia Institute of Technology, USA",
      quote: {
        beforeProduct: "თმა ჩვენი შინაგანი ბალანსის ანარეკლია. როცა ის ითხოვს ძალას, პასუხი ზედაპირზე არასდროს არის.",
        productName: "THAMRA",
        afterProduct: "-ს Nano-Collagen Hair Activ-ზე მუშაობისას ჩემი წვლილი იყო მეპოვნა ის უხილავი ჰარმონია, სადაც მეცნიერება სიცოცხლის ბუნებრივ რიტმს ემსახურება.\n\nსწორედ ამიტომ მიყვარს ეს ფორმულა: ის არა მხოლოდ უფრთხილდება იმას, რაც უკვე არსებობს, არამედ ჩუმად და საიმედოდ ქმნის საფუძველს იმისთვის, რომ ახალი თმა უფრო ძლიერი და სავსე დაიბადოს.",
      },
      image: "/tomoyuki-amano.webp",
      imagePosition: "50% 22%",
    },
  ],
};

// --------------------------------------------------------------- 7. FAQ
type FaqText = string | { emphasis: "strong" | "em"; text: string };

export const FAQ = {
  title: "ხშირად დასმული კითხვები",
  items: [
    {
      question: "განსხვავება THAMRA-სა და ჩვეულებრივ კოლაგენს შორის და რატომ იძლევა THAMRA უფრო სწრაფ შედეგს?",
      paragraphs: [
        ["ჩვეულებრივი კოლაგენის ნაწილაკები დიდია და ორგანიზმს უჭირს მათი სრულად გადამუშავება, რის გამოც სასარგებლო ნივთიერებები თმის ძირებამდე სრულად ვერ აღწევს."],
        [
          { emphasis: "strong", text: "THAMRA" },
          "-ში გამოყენებული ნანო-კოლაგენი მიკროსკოპულ ზომამდეა დაშლილი, რის გამოც ორგანიზმი მას მომენტალურად ითვისებს. ამას ემატება 8 აქტიური ვიტამინისა და მინერალის სინერგია, რომელიც პირდაპირ თმის ბოლქვის კვებაზე მუშაობს.",
        ],
      ],
    },
    {
      question: "როდის დავინახავ პირველ რეალურ შედეგს თმაზე?",
      paragraphs: [
        ["პირველ სასიამოვნო ცვლილებებს — თმის სირბილეს, ელასტიურობასა და ბუნებრივ ბზინვარებას — ქალების უმეტესობა პირველივე თვის (30 დღის) ბოლოს ამჩნევს, სავარცხელზე კი სულ უფრო ნაკლები თმა რჩება."],
        ["იმისათვის, რომ თმის ძირები ბოლომდე გაძლიერდეს და ახალი თმის ზრდის პროცესი მყარად დაფიქსირდეს, რეკომენდებულია 3-თვიანი სრული კურსის გავლა."],
      ],
    },
    {
      question: "როგორი გემო აქვს სასმელს? დალევა ხომ არ გამიჭირდება?",
      paragraphs: [
        [
          "სრულიად არა — სწორედ სასიამოვნო გემოა მიზეზი, რის გამოც ",
          { emphasis: "strong", text: "THAMRA" },
          " ქალების საყვარელ დილის რიტუალად იქცა. მას არ აქვს არანაირი უსიამოვნო სუნი ან გემო.",
        ],
        ["გრილ წყალში გახსნისას იღებ მსუბუქ, გამაგრილებელ კენკრის ელექსირს, რომლის დალევაც ყოველ დილით სიამოვნებას მოგანიჭებს."],
      ],
    },
    {
      question: "წონაში ხომ არ მომამატებინებს ან სხეულის სხვა ნაწილებზე თმას ხომ არ ამომიყვანს?",
      paragraphs: [
        [
          "არა. ",
          { emphasis: "strong", text: "THAMRA" },
          "-ს ფორმულა არ შეიცავს ზედმეტ კალორიებს და არ მოქმედებს წონაზე.",
        ],
        ["რაც შეეხება თმის ზრდას — აქტიური კომპონენტები კვებავს და აძლიერებს მხოლოდ თავის თმის ფოლიკულებს და არ ასტიმულირებს არასასურველი თმის ზრდას სახეზე ან სხეულზე."],
      ],
    },
    {
      question: "რამდენ ხანს მყოფნის ერთი შეფუთვა და როგორია მიწოდების პირობები?",
      paragraphs: [
        ["ერთი შეფუთვა გათვლილია ზუსტად 1 თვეზე (30 ყოველდღიური პორცია)."],
        [
          "შეკვეთის გაფორმება შეგიძლია პირდაპირ ამ გვერდზე, ერთი ღილაკით — ",
          { emphasis: "strong", text: "მიწოდება სრულიად უფასოა" },
          " მთელი საქართველოს მასშტაბით და კურიერი შეკვეთას სწრაფად მოგიტანს სასურველ მისამართზე.",
        ],
        [{ emphasis: "em", text: "(მიმდინარე პარტიის რაოდენობა შეზღუდულია)." }],
      ],
    },
  ] satisfies { question: string; paragraphs: FaqText[][] }[],
};

// --------------------------------------------------------- 8. Final CTA
export const FINAL_CTA = {
  title: "აჩუქე შენს თმას ის ზრუნვა, რომელსაც იმსახურებს",
  subhead: "დაიწყე შენი თმის სილამაზის მთავარი რიტუალი დღესვე.",
  cta: "შეუკვეთე THAMRA ახლავე",
};

// Sticky mobile bar
export const STICKY_CTA = "შეუკვეთე ახლავე";
