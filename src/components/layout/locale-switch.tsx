"use client";

import { usePathname } from "next/navigation";
import { Fragment } from "react";
import {
  LOCALE_COOKIE,
  localeTags,
  locales,
} from "@/content/translations/config";
import { switchLocalePath } from "@/lib/i18n";

/**
 * "PT / EN": the current language is plain text, the other one is the link.
 * The link's visible code is part of its accessible name (WCAG 2.5.3), with
 * the full instruction added for screen readers. Keeps the visitor on the
 * same page and remembers the choice (the proxy reads the cookie on "/").
 *
 * A plain <a>, not next/link: changing locale swaps the root layout, and a
 * client-side swap re-creates its inline scripts (theme, JSON-LD), which
 * React flags. A full load also renews <html lang> and the metadata.
 */
export function LocaleSwitch({
  locale,
  labels,
}: {
  locale: (typeof locales)[number];
  /** group: "Idioma"; switchTo: "Switch to English", in the target language. */
  labels: { group: string; switchTo: string };
}) {
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={labels.group}
      className="inline-flex items-center text-label tracking-wide"
    >
      {locales.map((l, index) => (
        <Fragment key={l}>
          {index > 0 ? (
            <span aria-hidden="true" className="text-faint">
              /
            </span>
          ) : null}
          {l === locale ? (
            <span className="px-2 font-medium text-foreground">{l.toUpperCase()}</span>
          ) : (
            <a
              href={switchLocalePath(pathname, l)}
              hrefLang={localeTags[l]}
              onClick={() => {
                document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
              }}
              className="inline-flex h-10 items-center rounded-md px-2 font-medium text-faint transition-colors duration-200 hover:bg-subtle hover:text-foreground"
            >
              {l.toUpperCase()}
              <span lang={localeTags[l]} className="sr-only">
                , {labels.switchTo}
              </span>
            </a>
          )}
        </Fragment>
      ))}
    </div>
  );
}
