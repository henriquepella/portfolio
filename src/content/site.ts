import type { Locale, Localized } from "@/types/content";

/**
 * Canonical origin used by metadata, sitemap, robots and JSON-LD.
 * Order: explicit override → Vercel's production domain (exposed at build
 * time) → the current production URL. The previous hard-coded
 * henriquepella.vercel.app returned 404, so every canonical pointed at a
 * dead domain.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "https://portifolio-henrique-aguiar-de-souza-pellas-projects.vercel.app";
}

export const siteConfig = {
  name: "Henrique Pella",
  fullName: "Henrique Aguiar de Souza Pella",
  role: {
    pt: "Desenvolvedor de software full stack",
    en: "Full-stack software developer",
  } satisfies Localized,
  location: {
    pt: "Campinas, SP, Brasil",
    en: "Campinas, SP, Brazil",
  } satisfies Localized,
  email: "henriquepella34@gmail.com",
  url: resolveSiteUrl(),
  githubUsername: "henriquepella",
  links: {
    github: "https://github.com/henriquepella",
    // Same URL as the owner's GitHub profile and Portuguese résumé.
    linkedin: "https://www.linkedin.com/in/henriquepella",
    whatsapp: "https://wa.me/5519997378470",
  },
  whatsappDisplay: "+55 19 99737-8470",
  cv: {
    pt: "/cv/Curriculo_Henrique_Pella_PT.pdf",
    en: "/cv/Resume_Henrique_Pella_EN.pdf",
  } satisfies Record<Locale, string>,
} as const;

/** Primary navigation. `href` is relative to the locale root. */
export const navigation = [
  { id: "home", href: "" },
  { id: "projects", href: "/projects" },
  { id: "about", href: "/about" },
  { id: "contact", href: "/contact" },
] as const;

export type NavId = (typeof navigation)[number]["id"];

/** Only production is indexed: preview deployments must not compete with it. */
export const isIndexable =
  !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";
