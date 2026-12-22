export const recommendationProfiles = {
  shedding: "აქტიური თმის ცვენა",
  thinning: "თმის გათხელება და მოცულობის დაკარგვა",
  postpartum: "მშობიარობის შემდგომი თმის ცვლილება",
  menopause: "მენოპაუზის პერიოდში თმის ცვლილება",
  breakage: "მშრალი და მტვრევადი თმა",
  prevention: "ჯანსაღი თმის შენარჩუნება",
} as const;

export type RecommendationProfile = keyof typeof recommendationProfiles;
export const recommendationStorageKey = "thamra_quiz_recommendation";
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
export function validRecommendationId(id: unknown): id is string {
  return typeof id === "string" && uuid.test(id);
}
export function validRecommendationProfile(value: unknown): value is RecommendationProfile {
  return typeof value === "string" && Object.hasOwn(recommendationProfiles, value);
}
type RecommendationReferral = {
  id: string;
  run: string;
  profile: RecommendationProfile;
  seq: number;
  expiresAt: number;
  landed?: boolean;
};
export function readRecommendationReferral(): RecommendationReferral | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(recommendationStorageKey) || "null");
    if (!value || !validRecommendationId(value.id) || !validRecommendationId(value.run) ||
        !validRecommendationProfile(value.profile) || !Number.isSafeInteger(value.seq) ||
        value.seq < 1 || value.seq > 1000 || !Number.isFinite(value.expiresAt) || value.expiresAt < Date.now())
      return null;
    return value;
  } catch { return null; }
}

export type RecommendationEvent = {
  screen: string | null;
  created_at: string;
  meta: Record<string, unknown> | null;
};
export type RecommendationSale = {
  id: string;
  recommendationId: string;
  amount: number;
};
export type RecommendationMetric = {
  profile: RecommendationProfile;
  label: string;
  viewed: number;
  landed: number;
  purchased: number;
  orders: number;
  revenue: number;
};

export function recommendationCohort(events: RecommendationEvent[], from: number, to: number) {
  const refs = new Map<string,{profile:RecommendationProfile; first:number; landed:boolean}>();
  for (const event of events) {
    const id = event.meta?.recommendationId;
    const profile = event.meta?.profile;
    const time = Date.parse(event.created_at);
    if (!validRecommendationId(id) || !validRecommendationProfile(profile) || !Number.isFinite(time)) continue;
    const existing = refs.get(id);
    if (existing && existing.profile !== profile) continue;
    refs.set(id, {
      profile, first: Math.min(existing?.first ?? time, time),
      landed: existing?.landed === true || event.screen === "product_landing",
    });
  }
  return new Map(Array.from(refs.entries()).filter(([,ref]) => ref.first >= from && ref.first <= to));
}

export function recommendationMetrics(cohort: ReturnType<typeof recommendationCohort>, sales: RecommendationSale[]): RecommendationMetric[] {
  const rows = Object.entries(recommendationProfiles).map(([profile,label]) => ({
    profile:profile as RecommendationProfile,label,viewed:0,landed:0,purchased:0,orders:0,revenue:0
  }));
  const byProfile = new Map(rows.map(row=>[row.profile,row]));
  const purchasers = new Set<string>();
  const orders = new Set<string>();
  for (const [id,ref] of Array.from(cohort.entries())) {
    const row = byProfile.get(ref.profile)!;
    row.viewed++;
    if (ref.landed) row.landed++;
  }
  for (const sale of sales) {
    const ref = cohort.get(sale.recommendationId);
    if (!ref || orders.has(sale.id)) continue;
    orders.add(sale.id);
    const row = byProfile.get(ref.profile)!;
    row.orders++;
    row.revenue += sale.amount;
    if (!purchasers.has(sale.recommendationId)) {
      purchasers.add(sale.recommendationId);
      row.purchased++;
      // A bank-confirmed product purchase also establishes that checkout was reached.
      if (!ref.landed) row.landed++;
    }
  }
  return rows;
}
