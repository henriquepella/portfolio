import type { Locale } from "@/types/content";

/** Kept apart from the dictionaries so the proxy bundle stays tiny. */
export const locales = ["pt", "en"] as const satisfies readonly Locale[];
export const defaultLocale: Locale = "pt";

/** BCP 47 tags for <html lang>, hreflang and Intl. */
export const localeTags: Record<Locale, string> = { pt: "pt-BR", en: "en" };

/** Cookie the language switcher writes and the proxy reads. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
