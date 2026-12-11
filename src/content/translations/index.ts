import type { Locale } from "@/types/content";
import { en } from "./en";
import { pt } from "./pt";

export {
  defaultLocale,
  isLocale,
  LOCALE_COOKIE,
  localeTags,
  locales,
} from "./config";

export type Dictionary = typeof pt;

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Replaces `{key}` placeholders: fill("{count} repos", { count: 3 }). */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
