// Retain the four ad tags only. Meta IDs must stay strings (often > 2^53).
export function quizAttribution(input: unknown) {
  if (!input || typeof input !== "object") return null;
  const tags: Record<string, string> = {};
  for (const field of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "ad_id", "adset_id", "campaign_id", "fbclid"]) {
    const value = (input as Record<string, unknown>)[field];
    if (typeof value === "string" && value.trim()) {
      tags[field] = Array.from(value.replace(/[\u0000-\u001f]/g, "").trim()).slice(0, 256).join("");
    }
  }
  return Object.keys(tags).length ? tags : null;
}
