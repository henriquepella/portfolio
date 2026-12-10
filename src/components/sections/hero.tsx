import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/shared/external-link";
import { siteConfig } from "@/content/site";
import { getDictionary } from "@/content/translations";
import type { Locale } from "@/types/content";

/**
 * The masthead. The name is the one loud element on the site: two lines
 * rising out of their masks, a rule drawing across, then the details. All
 * CSS, all under a second, nothing blocks reading or clicking; with reduced
 * motion it is simply static.
 */
export function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="container-page pt-12 pb-20 md:pt-20 md:pb-28"
    >
      {/* Pull the cap H back onto the grid line: its side bearing reads as an indent at this size. */}
      <h1 id="hero-title" className="-ml-[0.07em] text-display">
        <span className="mask-line -mb-[0.15em] block overflow-hidden pb-[0.15em]">
          <span className="block">Henrique</span>
        </span>
        <span
          className="mask-line -mb-[0.15em] block overflow-hidden pb-[0.15em]"
          style={{ "--line": 1 } as React.CSSProperties}
        >
          <span className="block">
            Pella<span className="mask-dot inline-block text-accent">.</span>
          </span>
        </span>
      </h1>

      <div className="mt-10 md:mt-16">
        <div aria-hidden="true" className="draw-rule h-px bg-border-strong" />

        <div className="grid grid-cols-1 gap-10 pt-6 md:grid-cols-12 md:gap-6 md:pt-8">
          <div
            className="enter md:col-span-5"
            style={{ "--delay": "380ms" } as React.CSSProperties}
          >
            <p className="text-lead font-medium">{siteConfig.role[locale]}</p>
            <p className="mt-1 text-caption text-muted">
              {siteConfig.location[locale]}
            </p>
            <p className="mt-6 inline-flex items-center gap-2.5 text-caption">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-success"
              />
              {dict.hero.status}
            </p>
          </div>

          <div
            className="enter md:col-span-7 lg:col-span-6 lg:col-start-7"
            style={{ "--delay": "480ms" } as React.CSSProperties}
          >
            <p className="max-w-[54ch] text-lead text-muted">{dict.hero.intro}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href="#projetos">{dict.hero.primaryCta}</a>
              </Button>
              <Button asChild variant="secondary">
                <a href={siteConfig.cv[locale]} download>
                  {dict.hero.resumeCta}
                  <span className="text-faint">{dict.common.pdf}</span>
                </a>
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-caption">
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
        </div>
      </div>
    </section>
  );
}
