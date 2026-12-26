export const nanoSections = {
  hero: "პროდუქტი და შეკვეთა",
  testimonials: "შეფასებები",
  "nano-story": "შექმნის მიზანი",
  bundles: "ფასები და შეკვეთა",
  ingredients: "9 ესენციური ნუტრიენტი",
  "nano-origin": "წარმოების წყარო",
  "nano-timeline": "3 თვის პროგრესი",
  "nano-comparison": "შედარება",
  "morning-ritual": "მიღების წესი",
  "nano-experts": "ექსპერტების სიტყვა",
  "nano-faq": "ხშირად დასმული კითხვები",
  article: "დამატებითი სტატია",
  "nano-final-cta": "შეკვეთის ბოლო სექცია",
  footer: "გვერდის ბოლო",
} as const;
export type NanoSection = keyof typeof nanoSections;
export const nanoVisitEvent = "nano_visit_v1";

export type NanoBenefitsTracking = {
  headingSeen: boolean;
  contentSeen: boolean;
  clicked: boolean;
  opened: boolean;
};

export function validBenefitsTracking(value: unknown): value is NanoBenefitsTracking {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string,unknown>;
  return ["headingSeen","contentSeen","clicked","opened"].every(key => typeof data[key] === "boolean");
}

export function benefitsMetrics(
  visits: {meta: Record<string,unknown> | null; created_at:string}[],
  now = Date.now(),
) {
  const tracked = visits.filter(v => validBenefitsTracking(v.meta?.benefits));
  const flags = (visit: typeof tracked[number]) => visit.meta!.benefits as NanoBenefitsTracking;
  const finished = tracked.filter(v => v.meta?.ended === true || now - Date.parse(v.created_at)>30000);
  return {
    tracked: tracked.length,
    finished: finished.length,
    headingSeen: tracked.filter(v => flags(v).headingSeen || flags(v).contentSeen).length,
    contentSeen: tracked.filter(v => flags(v).contentSeen).length,
    clicked: tracked.filter(v => flags(v).clicked).length,
    opened: tracked.filter(v => flags(v).opened).length,
    leftBefore: finished.filter(v => !flags(v).headingSeen && !flags(v).contentSeen).length,
    leftHeadingOnly: finished.filter(v => flags(v).headingSeen && !flags(v).contentSeen).length,
    leftAfter: finished.filter(v => flags(v).contentSeen).length,
    leftAfterClick: finished.filter(v => flags(v).clicked).length,
  };
}
