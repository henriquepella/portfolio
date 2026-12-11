import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProfileFacts } from "@/components/sections/profile-facts";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

/**
 * Short introduction in an editorial layout: the title in a narrow left
 * column, the first paragraph set large as a statement, then the facts.
 * The portrait lives in the hero now.
 */
export function AboutPreview({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section id="sobre" aria-labelledby="about-title" className="section-space">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-12">
          <h2 id="about-title" className="text-h2 md:col-span-4 lg:col-span-3">
            {dict.home.about.title}
          </h2>
          <div className="md:col-span-8 lg:col-start-5">
            <p className="max-w-[44ch] text-xl font-medium tracking-[-0.015em] text-pretty md:text-[1.5rem] md:leading-[1.45]">
              {dict.about.paragraphs[0]}
            </p>
            <p className="mt-5 max-w-[62ch] text-muted">{dict.about.paragraphs[1]}</p>
            <Link
              href={localePath(locale, "/about")}
              className="group mt-6 inline-flex items-center gap-1.5 text-caption font-medium link"
            >
              {dict.home.about.more}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        <ProfileFacts locale={locale} wide className="mt-10 md:mt-14" />
      </div>
    </section>
  );
}
