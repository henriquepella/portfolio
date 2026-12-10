import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  LOCALE_COOKIE,
} from "@/content/translations/config";
import type { Locale } from "@/types/content";

/**
 * Every page lives under /pt or /en. A path without a locale (/, /projects,
 * old links like /#projetos) is redirected, keeping the rest of the URL;
 * browsers carry the #fragment across the redirect.
 *
 * Choice order: the cookie set by the language switcher, then the browser's
 * Accept-Language, then Portuguese.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (first && isLocale(first)) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && isLocale(saved)) return saved;

  // ponytail: list order, not q-values; browsers send preference order anyway.
  const header = request.headers.get("accept-language") ?? "";
  for (const part of header.split(",")) {
    const tag = part.split(";")[0].trim().toLowerCase();
    if (tag.startsWith("pt")) return "pt";
    if (tag.startsWith("en")) return "en";
  }
  return defaultLocale;
}

export const config = {
  // Skip API routes, Next internals and anything that looks like a file
  // (favicon.ico, sitemap.xml, /cv/*.pdf, images).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
