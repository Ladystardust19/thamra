import { POSTPARTUM_ARTICLE, HAIR_LOSS_ARTICLE, MENOPAUSE_HAIR_ARTICLE } from "@/lib/seo";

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

export const blogArticles = [
  postpartumArticle,
  { path: HAIR_LOSS_ARTICLE, ...hairLossArticle },
  { path: MENOPAUSE_HAIR_ARTICLE, cover, description, title },
];
