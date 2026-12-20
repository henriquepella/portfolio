import { ExternalLink } from "@/components/shared/external-link";
import { siteConfig } from "@/content/site";
import { getDictionary, locales } from "@/content/translations";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/content";

/**
 * Both résumés, the page's language first, each to view (the browser's PDF
 * viewer, in a new tab) or to download. The main résumé buttons already
 * follow the page language; this is where a visitor picks the other one.
 */
export function ResumeLinks({ locale, className }: { locale: Locale; className?: string }) {
  const dict = getDictionary(locale);
  const t = dict.resume;
  const order = [locale, ...locales.filter((l) => l !== locale)];

  return (
    // One grid for both rows (subgrid), so the links line up in columns.
    <ul className={cn("grid grid-cols-[repeat(3,auto)] justify-start gap-x-5 gap-y-1.5", className)}>
      {order.map((l) => (
        <li key={l} className="col-span-3 grid grid-cols-subgrid items-baseline">
          <span>{t.versions[l]}</span>
          <ExternalLink href={siteConfig.cv[l]} newTabLabel={dict.common.newTab} className="link">
            {t.view}
            <span className="sr-only">, {t.versionLabel[l]}</span>
          </ExternalLink>
          <a href={siteConfig.cv[l]} download className="link">
            {t.download}
            <span className="sr-only">, {t.versionLabel[l]}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
