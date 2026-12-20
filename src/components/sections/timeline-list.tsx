import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  FolderGit2,
  Globe,
  GraduationCap,
  Laptop,
  School,
  type LucideIcon,
} from "lucide-react";
import { Lightbox } from "@/components/shared/lightbox";
import { timelineGroups } from "@/content/timeline";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale, TimelineItem, TimelineKind } from "@/types/content";

const icons: Record<TimelineKind, LucideIcon> = {
  degree: GraduationCap,
  exchange: Globe,
  school: School,
  academic: FolderGit2,
  client: BriefcaseBusiness,
  personal: Laptop,
};

/**
 * Editorial timeline, split into groups (education, exchange, then each
 * kind of project) so a project is never read as a job. Inside a group: a
 * vertical rail with one marker per entry, the period as the time marker,
 * then what, where and a short description.
 */
export function TimelineList({
  items,
  locale,
}: {
  items: TimelineItem[];
  locale: Locale;
}) {
  const dict = getDictionary(locale);
  const groups = timelineGroups
    .map((group) => ({ group, entries: items.filter((item) => item.group === group) }))
    .filter(({ entries }) => entries.length > 0);

  return (
    <div className="space-y-14 md:space-y-16">
      {groups.map(({ group, entries }) => (
        <section key={group} aria-labelledby={`timeline-${group}`}>
          <h3
            id={`timeline-${group}`}
            className="border-b border-border pb-3 text-caption font-semibold text-foreground"
          >
            {dict.timeline.groups[group]}
          </h3>
          <ol className="mt-8">
            {entries.map((item, index) => {
              const Icon = icons[item.kind];
              return (
                <li
                  key={item.id}
                  className="reveal relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 md:gap-x-7"
                >
                  {index < entries.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-12 bottom-1 left-5 w-px bg-gradient-to-b from-border-strong to-border"
                    />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className="relative flex size-10 items-center justify-center rounded-full border border-border-strong bg-surface text-accent shadow-[var(--frame-shadow)]"
                  >
                    <Icon className="size-[1.125rem]" />
                  </span>

                  <div className="pt-1">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-label">
                      <span className="text-caption font-medium text-foreground tabular-nums">
                        {item.period[locale]}
                      </span>
                      <span className="rounded-full border border-border px-2 py-px text-muted">
                        {dict.timeline.kinds[item.kind]}
                      </span>
                      {item.ongoing ? (
                        <span className="inline-flex items-center gap-1.5 text-success">
                          <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                          {dict.timeline.ongoing}
                        </span>
                      ) : null}
                    </p>

                    <h4 className="mt-3 text-xl font-semibold tracking-[-0.02em] md:text-2xl">
                      {item.title[locale]}
                    </h4>
                    <p className="mt-1 text-caption text-muted">{item.place[locale]}</p>

                    {item.description ? (
                      <p className="mt-3 max-w-[60ch] text-muted">{item.description[locale]}</p>
                    ) : null}

                    {item.image || item.projectSlug ? (
                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                        {item.projectSlug ? (
                          <Link
                            href={localePath(locale, `/projects/${item.projectSlug}`)}
                            className="group inline-flex items-center gap-1.5 text-caption font-medium link"
                          >
                            {dict.timeline.viewProject}
                            <span className="sr-only">: {item.title[locale]}</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </Link>
                        ) : null}
                        {item.image ? (
                          <Lightbox
                            src={item.image.src}
                            alt={item.image.alt[locale]}
                            closeLabel={dict.lightbox.close}
                            triggerClassName="text-caption font-medium link"
                          >
                            {dict.timeline.viewDiploma}
                          </Lightbox>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
