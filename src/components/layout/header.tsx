import Link from "next/link";
import { Monogram } from "@/components/brand/monogram";
import { LocaleSwitch } from "@/components/layout/locale-switch";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { NavLinks, type NavItem } from "@/components/layout/nav-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ResumeLinks } from "@/components/shared/resume-links";
import { navigation, siteConfig } from "@/content/site";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

/** Server component; only the active-state, toggles and menu hydrate. */
export function Header({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const items: NavItem[] = navigation.map((item) => ({
    path: item.href,
    href: localePath(locale, item.href),
    label: dict.nav[item.id],
  }));
  const resume = {
    href: siteConfig.cv[locale],
    label: dict.nav.resume,
    note: dict.common.pdf,
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href={localePath(locale)}
          aria-label={dict.nav.homeLink}
          className="-mx-1 flex items-center gap-3 rounded-sm px-1 py-1"
        >
          <Monogram className="h-[18px]" />
          <span className="hidden text-caption font-semibold tracking-tight sm:inline">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label={dict.nav.primary} className="hidden md:block">
          <NavLinks items={items} />
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={resume.href}
            download
            className="mr-1 hidden h-10 items-center gap-1.5 rounded-md px-3 text-caption text-muted transition-colors duration-200 hover:bg-subtle hover:text-foreground md:inline-flex"
          >
            {resume.label}
            <span className="text-label text-faint">{resume.note}</span>
          </a>
          <LocaleSwitch
            locale={locale}
            labels={{ group: dict.locale.label, switchTo: dict.locale.switchTo }}
          />
          <ThemeToggle labels={dict.theme} />
          <MobileMenu
            items={items}
            resume={{
              label: dict.resume.title,
              links: <ResumeLinks locale={locale} className="mt-3 text-lead" />,
            }}
            labels={{
              open: dict.nav.openMenu,
              close: dict.nav.closeMenu,
              title: dict.nav.primary,
            }}
          />
        </div>
      </div>
    </header>
  );
}
