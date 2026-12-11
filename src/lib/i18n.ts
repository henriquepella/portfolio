import { isLocale } from "@/content/translations";
import type { Locale } from "@/types/content";

/** `/pt` + `/projects` → `/pt/projects`. Home is the bare locale root. */
export function localePath(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

/** Same page, other language: `/pt/projects/fluxo` → `/en/projects/fluxo`. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) {
    segments[1] = target;
    return segments.join("/");
  }
  return localePath(target, pathname === "/" ? "" : pathname);
}

/** Path without its locale prefix, used to match the active nav item. */
export function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  if (first && isLocale(first)) return rest.length ? `/${rest.join("/")}` : "";
  return pathname;
}
