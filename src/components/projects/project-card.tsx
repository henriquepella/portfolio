import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectMedia } from "@/components/projects/project-media";
import { ExternalLink } from "@/components/shared/external-link";
import { fill, getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale, Project } from "@/types/content";

/**
 * A project as a product showcase: the framed media in the project's own
 * color, then year, title, one-line summary, the main stack (the
 * rest is on the case study) and links. `row`
 * sets media and text side by side (home page); `reverse` mirrors it so
 * consecutive rows alternate.
 */
export function ProjectCard({
  project,
  locale,
  layout = "stacked",
  reverse = false,
  headingLevel = "h3",
  preload = false,
}: {
  project: Project;
  locale: Locale;
  layout?: "stacked" | "row";
  reverse?: boolean;
  headingLevel?: "h2" | "h3";
  preload?: boolean;
}) {
  const dict = getDictionary(locale).projects;
  const common = getDictionary(locale).common;
  const href = localePath(locale, `/projects/${project.slug}`);
  const Heading = headingLevel;
  const title = project.title[locale];
  const row = layout === "row";
  // Four is enough to place a project; the case study lists the rest.
  const shownTech = project.technologies.slice(0, 4);
  const hiddenTech = project.technologies.length - shownTech.length;

  return (
    // Phones read title, media, then the rest. From md the grid puts the media
    // back on top (stacked) or beside the text (row), spaced as before.
    <article
      style={{ "--project": project.accent } as React.CSSProperties}
      className={cn(
        "group grid grid-cols-1 gap-6 md:gap-y-0",
        row && "md:grid-cols-12 md:items-center md:gap-x-8 lg:gap-x-14",
      )}
    >
      <div
        className={cn(
          row ? "md:col-span-5 md:row-start-1 md:self-end" : "md:row-start-2 md:mt-6",
          row && (reverse ? "md:col-start-1" : "md:col-start-8"),
        )}
      >
        <div className="flex items-center justify-between gap-4 text-label text-faint">
          <span className="inline-flex items-center gap-2 tabular-nums">
            <span aria-hidden="true" className="project-dot size-2 rounded-[1px]" />
            {project.year}
          </span>
        </div>

        <Heading className={cn("mt-3", row ? "text-h2" : "text-h3")}>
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
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          "block md:row-start-1",
          row && "md:col-span-7 md:row-span-2",
          row && (reverse ? "md:col-start-6" : "md:col-start-1"),
        )}
      >
        <ProjectMedia
          project={project}
          locale={locale}
          preload={preload}
          sizes={
            row
              ? "(min-width: 1360px) 700px, (min-width: 768px) 55vw, 100vw"
              : "(min-width: 1360px) 560px, (min-width: 768px) 45vw, 90vw"
          }
        />
      </Link>

      <div
        className={cn(
          "flex flex-col md:mt-3",
          row ? "md:col-span-5 md:row-start-2 md:self-start" : "md:row-start-3",
          row && (reverse ? "md:col-start-1" : "md:col-start-8"),
        )}
      >
        <p className={cn("max-w-[50ch] text-muted", row && "md:text-lead")}>
          {project.summary[locale]}
        </p>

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
              newTabLabel={common.newTab}
              className="text-muted transition-colors hover:text-foreground"
            >
              {dict.repository}
              <span className="sr-only">: {title}</span>
            </ExternalLink>
          ) : null}
          {project.demoUrl ? (
            <ExternalLink
              href={project.demoUrl}
              newTabLabel={common.newTab}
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
