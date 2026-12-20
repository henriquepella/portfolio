import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Clock, Download, GraduationCap, Languages, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/shared/external-link";
import { siteConfig } from "@/content/site";
import { getDictionary, locales } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

/** One icon per entry of hero.facts: place, availability, English. */
const factIcons = [MapPin, Clock, Languages];

/** Corner registration marks around the portrait, like a print proof. */
const marks = [
  "-top-3 -left-3 border-t border-l",
  "-top-3 -right-3 border-t border-r",
  "-bottom-3 -left-3 border-b border-l",
  "-right-3 -bottom-3 border-r border-b border-accent",
];

/**
 * First screen: who, what, and the three actions, next to a framed portrait.
 * The name still rises out of its masks, the portrait settles in with a
 * transform only (it stays an LCP candidate), and with reduced motion all
 * of it is static. Everything fits the first screen on common desktops.
 */
export function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const linkClass = "text-muted transition-colors hover:text-foreground";
  const facts = dict.about.facts;
  const otherLocale = locales.find((l) => l !== locale)!;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden border-b border-border"
    >
      {/* Backdrop: a hairline grid fading out around the portrait and one
          source of indigo light behind it. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_60%_75%_at_72%_45%,black,transparent)]" />
        <div className="absolute top-1/2 right-[-12rem] size-[56rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] md:right-[-16rem]" />
      </div>

      <div className="container-page grid grid-cols-1 items-center gap-x-6 gap-y-14 pt-10 pb-14 md:grid-cols-12 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24">
        <div className="md:col-span-7">
          <p
            className="enter inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/70 px-3.5 py-1.5 text-label backdrop-blur-sm"
            style={{ "--delay": "120ms" } as React.CSSProperties}
          >
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-success ring-4 ring-success/15"
            />
            {dict.hero.status}
          </p>

          {/* Pull the cap H back onto the grid line: its side bearing reads as an indent at this size. */}
          <h1 id="hero-title" className="mt-7 -ml-[0.06em] text-display md:mt-9">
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

          <div
            className="enter mt-8 md:mt-10"
            style={{ "--delay": "200ms" } as React.CSSProperties}
          >
            <p className="text-h3">{siteConfig.role[locale]}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-caption text-muted">
              {dict.hero.facts.map((fact, index) => {
                const Icon = factIcons[index];
                return (
                  <li key={fact} className="inline-flex items-center gap-1.5">
                    <Icon aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
                    {fact}
                  </li>
                );
              })}
            </ul>
            {dict.hero.intro.map((paragraph, index) => (
              <p key={paragraph} className={`max-w-[54ch] text-muted ${index === 0 ? "mt-5" : "mt-3"}`}>
                {paragraph}
              </p>
            ))}
          </div>

          <div
            className="enter mt-8 flex flex-wrap items-center gap-3"
            style={{ "--delay": "280ms" } as React.CSSProperties}
          >
            <Button asChild>
              <a href="#projetos">
                {dict.hero.primaryCta}
                <ArrowDown
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/button:translate-y-0.5"
                />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={siteConfig.cv[locale]} download>
                <Download aria-hidden="true" />
                {dict.hero.resumeCta}
                <span className="text-faint">{dict.common.pdf}</span>
              </a>
            </Button>
            <Button asChild variant="secondary">
              <Link href={localePath(locale, "/contact")}>
                {dict.hero.contactCta}
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/button:translate-x-0.5"
                />
              </Link>
            </Button>
          </div>

          <ul
            className="enter mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-caption"
            style={{ "--delay": "340ms" } as React.CSSProperties}
          >
            <li>
              <a
                href={siteConfig.cv[otherLocale]}
                download
                className={`inline-flex items-center gap-1.5 ${linkClass}`}
              >
                <Download aria-hidden="true" className="size-3.5" />
                {dict.resume.alternate}
                <span className="text-faint">{dict.common.pdf}</span>
              </a>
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
              <ExternalLink
                href={siteConfig.links.linkedin}
                newTabLabel={dict.common.newTab}
                className={linkClass}
              >
                LinkedIn
              </ExternalLink>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className={`inline-flex items-center gap-1.5 ${linkClass}`}
              >
                <Mail aria-hidden="true" className="size-3.5" />
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[18rem] md:col-span-5 md:mr-0 md:max-w-[26rem]">
          {marks.map((position) => (
            <span
              key={position}
              aria-hidden="true"
              className={`mark-in absolute size-5 border-border-strong ${position}`}
            />
          ))}

          <figure className="photo-in group relative aspect-[4/5] overflow-hidden rounded-md border border-border bg-subtle shadow-[var(--frame-shadow)]">
            {/* Source is 959×980: enough for the 416px frame at 2x. */}
            <Image
              src="/avatar.jpg"
              alt={dict.about.portraitAlt}
              fill
              preload
              sizes="(min-width: 768px) 416px, 288px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent"
            />
            <figcaption className="absolute inset-x-3 bottom-3 flex items-start gap-3 rounded-md border border-white/15 bg-black/45 p-3 text-white backdrop-blur-md">
              <GraduationCap aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-white/75" />
              <span className="min-w-0 flex-1 text-caption leading-snug">
                <span className="flex justify-between gap-3 text-label text-white/75">
                  {facts.education}
                  <span className="tabular-nums">{facts.educationPeriod}</span>
                </span>
                {facts.educationValue}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
