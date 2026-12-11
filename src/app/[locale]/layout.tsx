import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { PointerEffects } from "@/components/shared/pointer-effects";
import { isIndexable, siteConfig } from "@/content/site";
import {
  getDictionary,
  isLocale,
  localeTags,
  locales,
} from "@/content/translations";
import { fontVariables } from "@/lib/fonts";
import "../globals.css";

type LayoutParams = { params: Promise<{ locale: string }> };

// Unknown first segments (e.g. /favicon.png, /de) 404 at routing level.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: dict.meta.title, template: `%s | ${siteConfig.name}` },
    description: dict.meta.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.fullName, url: siteConfig.links.github }],
    creator: siteConfig.fullName,
    formatDetection: { telephone: false },
    robots: isIndexable
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: LayoutParams & { children: React.ReactNode }) {
  const { locale } = await params;
  // Unreachable (dynamicParams = false); narrows the type.
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    alternateName: siteConfig.name,
    jobTitle: siteConfig.role[locale],
    url: `${siteConfig.url}/${locale}`,
    email: `mailto:${siteConfig.email}`,
    image: `${siteConfig.url}/avatar.jpg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Campinas",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    affiliation: { "@type": "CollegeOrUniversity", name: "PUC-Campinas" },
    knowsLanguage: ["pt-BR", "en"],
    knowsAbout: [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "SQL",
      "HTML",
      "CSS",
    ],
    sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
  };

  return (
    <html
      lang={localeTags[locale]}
      suppressHydrationWarning
      className={fontVariables}
    >
      <body className="flex min-h-svh flex-col overflow-x-clip">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only z-50 rounded-md bg-foreground px-4 py-2 text-caption text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {dict.nav.skip}
          </a>
          <Header locale={locale} />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer locale={locale} />
          <PointerEffects />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
