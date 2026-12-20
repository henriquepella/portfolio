import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectMedia } from "@/components/projects/project-media";
import { ExternalLink } from "@/components/shared/external-link";
import { fill, getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale, Project } from "@/types/content";

/**
 * A project as a product showcase: period (and, where the page does not
 * group by it, the category), title, the framed media in the project's own
 * color, the one-line summary, the main stack (the rest is on the case
 * study) and links.
 */
export function ProjectCard({
  project,
  locale,
  headingLevel = "h3",
  preload = false,
  showCategory = false,
}: {
  project: Project;
  locale: Locale;
  headingLevel?: "h2" | "h3";
  preload?: boolean;
  showCategory?: boolean;
}) {
  const dictionary = getDictionary(locale);
  const dict = dictionary.projects;
  const href = localePath(locale, `/projects/${project.slug}`);
  const Heading = headingLevel;
  const title = project.title[locale];
  // Four is enough to place a project; the case study lists the rest.
  const shownTech = project.technologies.slice(0, 4);
  const hiddenTech = project.technologies.length - shownTech.length;

  return (
    // Phones read title, media, then the rest. From md the media goes back on top.
    <article
      style={{ "--project": project.accent } as React.CSSProperties}
      className="group grid grid-cols-1 gap-6 md:gap-y-0"
    >
      <div className="md:row-start-2 md:mt-6">
        <p className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-label text-faint">
          <span className="inline-flex items-center gap-2 tabular-nums">
            <span aria-hidden="true" className="project-dot size-2 rounded-[1px]" />
            {project.period[locale]}
          </span>
          {showCategory ? <span>{dictionary.timeline.kinds[project.category]}</span> : null}
        </p>

        <Heading className="mt-3 text-h3">
          <Link
            href={href}
            className="rounded-sm transition-colors duration-200 hover:text-accent"
          >
            {title}
          </Link>
        </Heading>

        {project.status !== "completed" ? (
          <p className="mt-3">
            <span className="inline-block rounded-sm border border-border-strong px-1.5 py-px text-label text-muted">
              {dict.status[project.status]}
            </span>
          </p>
        ) : null}
      </div>

      {/* Duplicate of the title link, so it stays out of the tab order. */}
      <Link href={href} tabIndex={-1} aria-hidden="true" className="block md:row-start-1">
        <ProjectMedia
          project={project}
          locale={locale}
          preload={preload}
          sizes="(min-width: 1360px) 620px, (min-width: 768px) 45vw, 90vw"
        />
      </Link>

      <div className="flex flex-col md:row-start-3 md:mt-3">
        <p className="max-w-[50ch] text-muted">{project.summary[locale]}</p>

        <ul aria-label={dict.sections.technologies} className="mt-5 flex flex-wrap gap-1.5">
          {shownTech.map((tech) => (
            <li
              key={tech}
              className="rounded-sm border border-border bg-surface/60 px-2 py-0.5 font-mono text-tech text-muted"
            >
              {tech}
            </li>
          ))}
          {hiddenTech > 0 ? (
            <li className="px-1 py-0.5 font-mono text-tech text-faint">
              <span aria-hidden="true">{fill(dict.moreTech, { count: hiddenTech })}</span>
              <span className="sr-only">{fill(dict.moreTechLabel, { count: hiddenTech })}</span>
            </li>
          ) : null}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-caption">
          <Link href={href} className="inline-flex items-center gap-1.5 font-medium link">
            {dict.caseStudy}
            <span className="sr-only">: {title}</span>
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          {project.repositoryUrl ? (
            <ExternalLink
              href={project.repositoryUrl}
              newTabLabel={dictionary.common.newTab}
              className="text-muted transition-colors hover:text-foreground"
            >
              {dict.repository}
              <span className="sr-only">: {title}</span>
            </ExternalLink>
          ) : null}
          {project.demoUrl ? (
            <ExternalLink
              href={project.demoUrl}
              newTabLabel={dictionary.common.newTab}
              className="text-muted transition-colors hover:text-foreground"
            >
              {dict.demo}
              <span className="sr-only">: {title}</span>
            </ExternalLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}
