import Link from "next/link";
import { ExternalLink } from "@/components/shared/external-link";
import { siteConfig } from "@/content/site";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

/** Closing statement of the home page: a big question and direct routes. */
export function ContactCta({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const linkClass = "text-muted transition-colors hover:text-foreground";

  return (
    <section
      id="contato"
      aria-labelledby="contact-cta-title"
      className="container-page pb-24 md:pb-36"
    >
      <div className="border-t border-border pt-10 md:pt-14">
        <h2 id="contact-cta-title" className="max-w-[13ch] text-h1">
          {dict.home.contact.title}
        </h2>
        <p className="mt-6 max-w-[46ch] text-lead text-muted">
          {dict.home.contact.description}
        </p>

        <a
          href={`mailto:${siteConfig.email}`}
          className="mt-10 inline-block text-h3 break-all link"
        >
          {siteConfig.email}
        </a>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-caption">
          <li>
            <Link href={localePath(locale, "/contact")} className="font-medium link">
              {dict.home.contact.form}
            </Link>
          </li>
          <li>
            <ExternalLink
              href={siteConfig.links.linkedin}
              newTabLabel={dict.common.newTab}
              className={linkClass}
            >
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <ExternalLink
              href={siteConfig.links.github}
              newTabLabel={dict.common.newTab}
              className={linkClass}
            >
              GitHub
            </ExternalLink>
          </li>
          <li>
            <a href={siteConfig.cv[locale]} download className={linkClass}>
              {dict.nav.resume} <span className="text-faint">{dict.common.pdf}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
