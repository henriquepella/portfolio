import { Clock, GraduationCap, Languages, MapPin } from "lucide-react";
import { siteConfig } from "@/content/site";
import { getDictionary } from "@/content/translations";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/content";

/**
 * The four things a recruiter checks first, as a definition list. `wide`
 * lays them out in one row of four on large screens.
 */
export function ProfileFacts({
  locale,
  wide = false,
  className,
}: {
  locale: Locale;
  wide?: boolean;
  className?: string;
}) {
  const facts = getDictionary(locale).about.facts;
  const rows = [
    {
      icon: GraduationCap,
      term: facts.education,
      value: facts.educationValue,
      note: `${facts.educationStatus}.`,
    },
    { icon: MapPin, term: facts.location, value: siteConfig.location[locale] },
    { icon: Languages, term: facts.languages, value: facts.languagesValue },
    { icon: Clock, term: facts.availability, value: facts.availabilityValue },
  ];

  return (
    <dl
      className={cn(
        "grid grid-cols-1 border-t border-border sm:grid-cols-2",
        wide && "lg:grid-cols-4",
        className,
      )}
    >
      {rows.map(({ icon: Icon, term, value, note }) => (
        <div key={term} className="border-b border-border py-5 sm:pr-6">
          <dt className="flex items-center gap-2 text-label text-faint">
            <Icon aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
            {term}
          </dt>
          <dd className="mt-1.5 text-caption">
            {value}
            {note ? <span className="mt-0.5 block text-muted">{note}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
