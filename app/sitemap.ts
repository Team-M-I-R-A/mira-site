import type { MetadataRoute } from "next";
import { getAllPolicies } from "@/lib/policies";
import { SITE_URL } from "@/lib/site";

// Le site vitrine change rarement : inutile de régénérer le sitemap à chaque requête.
export const revalidate = 86400;

/**
 * Pages publiques indexables du site vitrine : accueil, à propos, centre d'aide
 * et une entrée par document légal. L'application (app.mira.cg) a son propre
 * sitemap, servi par le projet mira-app.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/a-propos`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/policies`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const policies: MetadataRoute.Sitemap = getAllPolicies().map((policy) => ({
    url: `${SITE_URL}/policies/${policy.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...pages, ...policies];
}
