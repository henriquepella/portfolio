import Link from "next/link";
import { Monogram } from "@/components/brand/monogram";
import { ExternalLink } from "@/components/shared/external-link";
import { ResumeLinks } from "@/components/shared/resume-links";
import { navigation, siteConfig } from "@/content/site";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  // ponytail: year is fixed at build time; every deploy refreshes it.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-page grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <Link
            href={localePath(locale)}
            aria-label={dict.nav.homeLink}
            className="inline-flex items-center gap-3 rounded-sm"
          >
            <Monogram className="h-5" />
            <span className="text-caption font-semibold tracking-tight">
              {siteConfig.name}
            </span>
          </Link>
          <p className="mt-3 text-caption text-muted">
            {siteConfig.role[locale]}, {siteConfig.location[locale]}
          </p>
        </div>

        <nav aria-label={dict.nav.primary} className="lg:col-span-2">
          <ul className="grid grid-cols-2 gap-y-2 text-caption lg:grid-cols-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <Link
                  href={localePath(locale, item.href)}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {dict.nav[item.id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="text-label text-faint">{dict.resume.title}</p>
          <ResumeLinks locale={locale} className="mt-2 text-caption text-muted" />
        </div>

        <ul
          aria-label={dict.footer.social}
          className="flex flex-col gap-2 text-caption lg:col-span-3 lg:items-end"
        >
          <li>
            <ExternalLink
              href={siteConfig.links.github}
              newTabLabel={dict.common.newTab}
              className="text-muted transition-colors hover:text-foreground"
            >
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink
              href={siteConfig.links.linkedin}
              newTabLabel={dict.common.newTab}
              className="text-muted transition-colors hover:text-foreground"
            >
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-muted transition-colors hover:text-foreground"
            >
              {siteConfig.email}
            </a>
          </li>
        </ul>
      </div>
      <div className="container-page">
        <p className="border-t border-border py-6 text-label text-faint">
          © {year} {siteConfig.fullName}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
