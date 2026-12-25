import { quizAttribution } from "./quizAttribution";

export const campaignKey = "thamra_campaign_v1";
// Only external campaign tags can replace the stored acquisition source.
// Quiz recommendation links are internal navigation, not a new acquisition.
export function readCampaign() {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const tags = quizAttribution(Object.fromEntries(params.entries()));
    const previous = quizAttribution(JSON.parse(sessionStorage.getItem(campaignKey) || "null"));
    if (tags && tags.utm_source !== "quiz") {
      // A repeat of the same Facebook click may carry fewer parameters.
      // Never borrow campaign identifiers from a different or unknown click.
      const sameClick = !!tags.fbclid && tags.fbclid === previous?.fbclid;
      const resolved = sameClick ? { ...previous, ...tags } : tags;
      sessionStorage.setItem(campaignKey, JSON.stringify(resolved));
      return resolved;
    }
    return previous;
  } catch { return null; }
}
export function campaignRun() {
  try {
    return sessionStorage.getItem("thamra_sales_run") || undefined;
  } catch { return undefined; }
}