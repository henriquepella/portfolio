import type { Metadata } from "next";
import {
  defaultLocale,
  getDictionary,
  localeTags,
  locales,
} from "@/content/translations";
import { siteConfig } from "@/content/site";
import type { Locale } from "@/types/content";

interface PageMetadataInput {
  locale: Locale;
  /** Path after the locale, e.g. "/projects/fluxo" ("" for home). */
  path: string;
  /** Omit on the home page to use the layout's default title. */
  title?: string;
  description: string;
  /** Overrides the generated Open Graph card (e.g. a project screenshot). */
  image?: { url: string; alt: string; width?: number; height?: number };
}

/**
 * Canonical + hreflang alternates + Open Graph for one localized page.
 * Every page goes through here so no route forgets its alternates.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
}: PageMetadataInput): Metadata {
  const dict = getDictionary(locale);
  const url = `/${locale}${path}`;
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeTags[l]] = `/${l}${path}`;
  languages["x-default"] = `/${defaultLocale}${path}`;

  const ogTitle = title ? `${title} | ${siteConfig.name}` : dict.meta.title;
  // A page-level openGraph object replaces the inherited one, image included,
  // so point back at the generated card explicitly.
  const card = image ?? {
    url: `/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: dict.meta.title,
  };

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: ogTitle,
      description,
      locale: dict.meta.ogLocale,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => getDictionary(l).meta.ogLocale),
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [card.url],
    },
  };
}
