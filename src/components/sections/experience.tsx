import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TimelineList } from "@/components/sections/timeline-list";
import { timelineHighlights } from "@/content/timeline";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

/**
 * Follows the About block on the same background, so it only pads its
 * bottom. The title column stays in view while the timeline scrolls.
 */
export function Experience({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale).home.experience;

  return (
    <section
      id="experiencia"
      aria-labelledby="experience-title"
      className="pb-[var(--section-space)]"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 border-t border-border pt-8 md:pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 id="experience-title" className="text-h2">
                {dict.title}
              </h2>
              <p className="mt-4 max-w-[34ch] text-lead text-muted">{dict.description}</p>
              <Link
                href={localePath(locale, "/about#trajetoria")}
                className="group mt-6 inline-flex items-center gap-1.5 text-caption font-medium link"
              >
                {dict.more}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <TimelineList items={timelineHighlights} locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
