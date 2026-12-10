import Image from "next/image";
import Link from "next/link";
import { ProfileFacts } from "@/components/sections/profile-facts";
import { SectionHeader } from "@/components/shared/section-header";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function AboutPreview({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="container-page pb-24 md:pb-36"
    >
      <SectionHeader id="about-title" title={dict.home.about.title} />

      <div className="mt-12 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4 lg:col-span-3">
          {/* Source is 640px square: shown at most 320px wide to stay sharp. */}
          <div className="relative aspect-square w-full max-w-80 overflow-hidden rounded-md border border-border bg-subtle">
            <Image
              src="/avatar.jpg"
              alt={dict.about.portraitAlt}
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-8 lg:col-span-7 lg:col-start-6">
          <p className="max-w-[60ch] text-lead">{dict.about.paragraphs[0]}</p>
          <p className="mt-5 max-w-[60ch] text-muted">{dict.about.paragraphs[1]}</p>

          <ProfileFacts locale={locale} className="mt-10" />

          <Link
            href={localePath(locale, "/about")}
            className="mt-10 inline-block text-caption font-medium link"
          >
            {dict.home.about.more}
          </Link>
        </div>
      </div>
    </section>
  );
}
