import { quizAttribution } from "./quizAttribution";

export const campaignKey = "thamra_campaign_v1";
// Only external campaign tags can replace the stored acquisition source.
// Quiz recommendation links are internal navigation, not a new acquisition.
export function readCampaign() {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const tags = quizAttribution(Object.fromEntries(params.entries()));
    if (tags && tags.utm_source !== "quiz") {
      sessionStorage.setItem(campaignKey, JSON.stringify(tags));
      return tags;
    }
    return quizAttribution(JSON.parse(sessionStorage.getItem(campaignKey) || "null"));
  } catch { return null; }
}
export function campaignRun() {
  try {
    return sessionStorage.getItem("thamra_sales_run") || undefined;
  } catch { return undefined; }
}
