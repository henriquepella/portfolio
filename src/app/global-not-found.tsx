import type { Metadata } from "next";
import Link from "next/link";
import { Monogram } from "@/components/brand/monogram";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";
import { getDictionary, localeTags, locales } from "@/content/translations";
import { fontVariables } from "@/lib/fonts";
import { localePath } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 | ${siteConfig.name}`,
};

/**
 * Served for every URL no route matches (the proxy has already prefixed a
 * locale, so this covers /pt/whatever too). It renders at routing level,
 * outside the [locale] layout, and is prerendered once, so it cannot know
 * the visitor's language: it speaks both.
 */
export default function GlobalNotFound() {
  return (
    <html lang={localeTags.pt} suppressHydrationWarning className={fontVariables}>
      <body className="flex min-h-svh flex-col overflow-x-clip">
        <ThemeProvider>
          <header className="border-b border-border">
            <div className="container-page flex h-16 items-center">
              <Link
                href={localePath("pt")}
                className="flex items-center gap-3 rounded-sm text-foreground"
              >
                <Monogram />
                <span className="text-caption font-medium">{siteConfig.name}</span>
              </Link>
            </div>
          </header>
          <main id="main" className="container-page section-space flex-1">
            <p className="text-display text-faint" aria-hidden="true">
              404
            </p>
            <div className="mt-10 grid gap-12 border-t border-border pt-10 md:grid-cols-2">
              {locales.map((locale) => {
                const dict = getDictionary(locale).notFound;
                return (
                  <section key={locale} lang={localeTags[locale]}>
                    {/* Exactly one h1: the Portuguese heading, the page's language. */}
                    {locale === "pt" ? (
                      <h1 className="text-h2">{dict.title}</h1>
                    ) : (
                      <h2 className="text-h2">{dict.title}</h2>
                    )}
                    <p className="mt-4 max-w-[40ch] text-lead text-muted">
                      {dict.text}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button asChild>
                        <Link href={localePath(locale)}>{dict.home}</Link>
                      </Button>
                      <Button asChild variant="secondary">
                        <Link href={localePath(locale, "/projects")}>
                          {dict.projects}
                        </Link>
                      </Button>
                    </div>
                  </section>
                );
              })}
            </div>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
