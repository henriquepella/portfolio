import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CopyEmail } from "@/components/shared/copy-email";
import { ExternalLink } from "@/components/shared/external-link";
import { siteConfig } from "@/content/site";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

/**
 * Closing statement of the home page: one lit panel with the question on
 * the left and the direct routes on the right.
 */
export function ContactCta({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const linkClass = "text-muted transition-colors hover:text-foreground";

  return (
    <section
      id="contato"
      aria-labelledby="contact-cta-title"
      className="pt-[var(--section-space)] pb-[calc(var(--section-space)*0.75)]"
    >
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-md border border-border bg-surface px-6 py-12 shadow-[var(--frame-shadow)] sm:px-10 md:py-16 lg:px-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_70%_90%_at_100%_0%,black,transparent)]" />
            <div className="absolute -top-48 -right-40 size-[40rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
          </div>

          <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 id="contact-cta-title" className="max-w-[14ch] text-h2">
                {dict.home.contact.title}
              </h2>
              <p className="mt-5 max-w-[46ch] text-lead text-muted">
                {dict.home.contact.description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="min-w-0 text-h3 break-all link"
                >
                  {siteConfig.email}
                </a>
                <CopyEmail
                  email={siteConfig.email}
                  label={dict.common.copyEmail}
                  copiedLabel={dict.common.emailCopied}
                />
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href={localePath(locale, "/contact")}>
                    {dict.home.contact.form}
                    <ArrowRight
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/button:translate-x-0.5"
                    />
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <a href={siteConfig.cv[locale]} download>
                    <Download aria-hidden="true" />
                    {dict.nav.resume}
                    <span className="text-faint">{dict.common.pdf}</span>
                  </a>
                </Button>
              </div>

              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-caption">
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
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
