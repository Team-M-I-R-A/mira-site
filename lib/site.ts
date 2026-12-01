// Origine canonique du site vitrine.
// Le domaine apex (mira.cg) redirige en 308 vers www.mira.cg : toutes les URL
// publiques (sitemap, canonical, robots) doivent donc utiliser la version www.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mira.cg"
).replace(/\/$/, "");
