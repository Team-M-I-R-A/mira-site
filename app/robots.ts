import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Tout le site vitrine est public ; seules les routes techniques (API du
 * chatbot) n'ont rien à indexer. Le sitemap de l'application est déclaré par
 * mira-app sur https://app.mira.cg/robots.txt.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
