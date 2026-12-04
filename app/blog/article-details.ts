import { SHAMPOO_ARTICLE, WOMEN_HAIR_LOSS_ARTICLE, THICKER_HAIR_ARTICLE, ONE_WEEK_ARTICLE, HAIR_GROWTH_ARTICLE, BLEACHED_HAIR_ARTICLE, STRESS_ARTICLE, OZEMPIC_ARTICLE, POSTPARTUM_ARTICLE, HAIR_LOSS_ARTICLE, MENOPAUSE_HAIR_ARTICLE } from "@/lib/seo";

export const title = "რატომ კარგავს თმა მოცულობას მენოპაუზის დროს და როგორ დავუბრუნოთ მას ძველი სისქე";
export const description =
  "რატომ თხელდება თმა მენოპაუზის დროს, როგორ იცვლება თმის ღერი და როგორ ჩართო THAMRA Nano Collagen Hair Active DA-1 ყოველდღიურ მოვლაში.";
export const cover = "/blog/menopause-hair-volume.webp";

export const hairLossArticle = {
  title: "თმის ცვენა და შეთხელება: რატომ არ მუშაობს ჩვეულებრივი ვიტამინები და რა სჭირდება თმას სინამდვილეში",
  description: "გაიგე, როგორ უკავშირდება თმის ცვენა და შეთხელება კვებასა და სტრესს და რას შეიცავს THAMRA Nano Collagen Hair Active DA-1.",
  cover: "/blog/hair-loss-and-thinning.webp",
};

export const postpartumArticle = {
  path: POSTPARTUM_ARTICLE,
  title: "თმის ცვენა ორსულობის შემდგომ.",
  description: "რატომ იწყება მოულოდნელად და როგორ დავეხმაროთ თმას აღდგენაში?",
  cover: "/blog/postpartum/mother-and-child.webp",
} as const;

export const ozempicArticle = {
path: OZEMPIC_ARTICLE,
title: "თმის ცვენა ოზემპიკის დროს: მიზეზები და როგორ შევაჩეროთ ცვენა",
description: "თმის ცვენა ოზემპიკის დროს, წონის სწრაფი კლება და თმის მოვლის ყოველდღიური რიტუალი.",
cover: "/blog/ozempic/hair-thinning.webp",
} as const;

export const stressArticle = {
path: STRESS_ARTICLE,
title: "რატომ გვცვივა თმა სტრესის დროს და როგორ შევაჩეროთ ცვენა",
description: "სტრესი, უძილობა და თმის ცვენა — თმის მოვლის ყოველდღიური რიტუალი გადატვირთული დღის განმავლობაში.",
cover: "/blog/stress/stress-shedding.webp",
} as const;
export const bleachedHairArticle = {
  path: BLEACHED_HAIR_ARTICLE,
  title: "შეღებვით და გაღიავებით დაზიანებული თმა: როგორ მოუარო მტვრევად ღერებს",
  description: "გაიგე, როგორ ცვლის გაღიავება თმის ღერს და როგორ მოუარო გამომშრალ, მტვრევად თმას.",
  cover: "/blog/bleached-hair/dyed-hair-portrait.webp",
} as const;

export const hairGrowthArticle = {
path: HAIR_GROWTH_ARTICLE,
title: "რამდენ ხანში იზრდება თმა სინამდვილეში",
description: "თმის ზრდის ტემპი, სასიცოცხლო ციკლი და ყოველდღიური მოვლა — რამდენი დრო სჭირდება თმის სიგრძის ცვლილებას.",
cover: "/blog/hair-growth/hero-web.webp",
} as const;
export const oneWeekArticle = {
path: ONE_WEEK_ARTICLE,
title: "როგორ გავიზარდოთ თმა 1 კვირაში?",
description: "თმის ზრდა ერთ კვირაში — ოთხი ყოველდღიური ნაბიჯი, თმის მოვლა და გრძელვადიანი რიტუალი.",
cover: "/blog/one-week/hero-web.webp",
} as const;
export const thickerHairArticle = {
path: THICKER_HAIR_ARTICLE,
title: "როგორ გავიხშიროთ თმა?",
description: "თმის ფოლიკულები, ღერის სისქე და ყოველდღიური მოვლა — თმის გახშირების სამი ეტაპი.",
cover: "/blog/hair-thickening/hero-1200.webp",
} as const;
export const womenHairLossArticle = {
path: WOMEN_HAIR_LOSS_ARTICLE,
title: "თმის ცვენა ქალებში და როგორ შევაჩეროთ ის სწორი მიდგომით",
description: "ჰორმონები, სტრესი, კვება და თმის დაზიანება — ქალებში თმის ცვენის მიზეზები და ყოველდღიური მოვლა.",
cover: "/blog/women-hair-loss/hero-1200.webp",
} as const;
export const shampooArticle = {
path: SHAMPOO_ARTICLE,
title: "თმის ცვენის საწინააღმდეგო შამპუნები — რა უნდა იცოდე სანამ ყიდვას გადაწყვეტ",
description: "რა უნდა იცოდე თმის ცვენის საწინააღმდეგო შამპუნის არჩევამდე — თავის კანის მოვლა, კონდიციონერი და სრული ყოველდღიური რიტუალი.",
cover: "/blog/shampoo/hero.webp",
} as const;
export const blogArticles = [
shampooArticle,
womenHairLossArticle,
thickerHairArticle,
oneWeekArticle,
  bleachedHairArticle,
hairGrowthArticle,
stressArticle,
ozempicArticle,
  postpartumArticle,
  { path: HAIR_LOSS_ARTICLE, ...hairLossArticle },
  { path: MENOPAUSE_HAIR_ARTICLE, cover, description, title },
];
