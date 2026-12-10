import { siteConfig } from "@/content/site";
import { getDictionary } from "@/content/translations";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/content";

/** The four things a recruiter checks first, as a definition list. */
export function ProfileFacts({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const facts = getDictionary(locale).about.facts;
  const rows = [
    { term: facts.education, value: facts.educationValue },
    { term: facts.location, value: siteConfig.location[locale] },
    { term: facts.languages, value: facts.languagesValue },
    { term: facts.availability, value: facts.availabilityValue },
  ];

  return (
    <dl className={cn("grid grid-cols-1 border-t border-border sm:grid-cols-2", className)}>
      {rows.map((row) => (
        <div key={row.term} className="border-b border-border py-4 sm:pr-6">
          <dt className="text-label text-faint">{row.term}</dt>
          <dd className="mt-1 text-caption">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
