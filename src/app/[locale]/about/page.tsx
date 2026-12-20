import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GithubEvidence } from "@/components/sections/github-evidence";
import { ProfileFacts } from "@/components/sections/profile-facts";
import { TimelineList } from "@/components/sections/timeline-list";
import { PageTransition } from "@/components/shared/page-transition";
import { ResumeLinks } from "@/components/shared/resume-links";
import { SectionHeader } from "@/components/shared/section-header";
import { siteConfig } from "@/content/site";
import { timeline } from "@/content/timeline";
import { getDictionary, isLocale } from "@/content/translations";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

// GitHub data is fetched at build time and refreshed at most once a day.
export const revalidate = 86400;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale).about;
  return pageMetadata({
    locale,
    path: "/about",
    title: dict.title.replace(/\.$/, ""),
    description: dict.description,
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale).about;

  return (
    <PageTransition className="container-page pt-12 pb-[var(--section-space)] md:pt-20">
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12">
        <h1 className="text-h1 md:col-span-12">{dict.title}</h1>

        <div className="md:col-span-4 lg:col-span-3">
          <div className="relative aspect-square w-full max-w-80 overflow-hidden rounded-md border border-border bg-subtle shadow-[var(--frame-shadow)]">
            <Image
              src="/avatar.jpg"
              alt={dict.portraitAlt}
              fill
              preload
              sizes="320px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-8 lg:col-span-7 lg:col-start-6">
          <p className="max-w-[60ch] text-lead">{dict.paragraphs[0]}</p>
          {dict.paragraphs.slice(1).map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[60ch] text-muted">
              {paragraph}
            </p>
          ))}
          <ProfileFacts locale={locale} className="mt-10" />
          <div className="mt-8">
            <p className="text-label text-faint">{getDictionary(locale).resume.title}</p>
            <ResumeLinks locale={locale} className="mt-2 text-caption" />
          </div>
        </div>
      </div>

      <section
        id="trajetoria"
        aria-labelledby="journey-title"
        className="mt-20 md:mt-28"
      >
        <SectionHeader id="journey-title" title={dict.journey} />
        <div className="mt-10 md:mt-14 lg:ml-[calc(100%/12*4)]">
          <TimelineList items={timeline} locale={locale} />
        </div>
      </section>

      <section aria-labelledby="languages-title" className="mt-20 md:mt-28">
        <SectionHeader id="languages-title" title={dict.languagesTitle} />
        <dl className="mt-10 border-t border-border md:mt-14">
          {dict.languages.map((language) => (
            <div
              key={language.name}
              className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-border py-6 md:grid-cols-12"
            >
              <dt className="text-lead font-medium md:col-span-3">{language.name}</dt>
              <dd className="md:col-span-9">
                <p>{language.level}</p>
                {language.note ? (
                  <p className="mt-1 text-caption text-muted">{language.note}</p>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-20 md:mt-28">
        <GithubEvidence locale={locale} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: `${siteConfig.url}/${locale}/about`,
            name: dict.title.replace(/\.$/, ""),
            mainEntity: { "@id": `${siteConfig.url}/#person` },
          }).replace(/</g, "\\u003c"),
        }}
      />
    </PageTransition>
  );
}
