import Link from "next/link";
import { TimelineList } from "@/components/sections/timeline-list";
import { SectionHeader } from "@/components/shared/section-header";
import { timelineHighlights } from "@/content/timeline";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function Experience({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale).home.experience;

  return (
    <section
      id="experiencia"
      aria-labelledby="experience-title"
      className="container-page pb-24 md:pb-36"
    >
      <SectionHeader
        id="experience-title"
        title={dict.title}
        description={dict.description}
      />
      <div className="mt-12 md:mt-16">
        <TimelineList items={timelineHighlights} locale={locale} />
      </div>
      <Link
        href={localePath(locale, "/about#trajetoria")}
        className="mt-8 inline-block text-caption font-medium link"
      >
        {dict.more}
      </Link>
    </section>
  );
}
