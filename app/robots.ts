import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const rule = { allow: "/", disallow: "/api/" };
  return {
    rules: [
      { userAgent: "*", ...rule },
      { userAgent: "OAI-SearchBot", ...rule },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
