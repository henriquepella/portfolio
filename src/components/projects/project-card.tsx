import Link from "next/link";
import { ProjectMedia } from "@/components/projects/project-media";
import { ExternalLink } from "@/components/shared/external-link";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale, Project } from "@/types/content";

/**
 * A project as an editorial entry, not a boxed card: image, a quiet meta
 * line, title, one-line summary, stack and links. `lead` lays it out side
 * by side for the first featured project.
 */
export function ProjectCard({
  project,
  locale,
  layout = "stacked",
  headingLevel = "h3",
  preload = false,
}: {
  project: Project;
  locale: Locale;
  layout?: "stacked" | "lead";
  headingLevel?: "h2" | "h3";
  preload?: boolean;
}) {
  const dict = getDictionary(locale).projects;
  const common = getDictionary(locale).common;
  const href = localePath(locale, `/projects/${project.slug}`);
  const Heading = headingLevel;
  const title = project.title[locale];
  const lead = layout === "lead";

  return (
    <article
      className={cn(
        "group grid grid-cols-1 gap-6",
        lead && "md:grid-cols-12 md:items-end md:gap-6",
      )}
    >
      {/* Duplicate of the title link, so it stays out of the tab order. */}
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={cn("block", lead && "md:col-span-8")}
      >
        <ProjectMedia
          image={project.cover}
          title={title}
          locale={locale}
          preload={preload}
          sizes={
            lead
              ? "(min-width: 1360px) 870px, (min-width: 768px) 66vw, 100vw"
              : "(min-width: 1360px) 650px, (min-width: 768px) 50vw, 100vw"
          }
          labels={{
            illustration: dict.illustration,
            noImages: dict.noImages,
          }}
        />
      </Link>

      <div className={cn("flex flex-col", lead && "md:col-span-4")}>
        <div className="flex items-center justify-between gap-4 text-label text-faint">
          <span>{dict.categories[project.category]}</span>
          {project.year ? <span className="tabular-nums">{project.year}</span> : null}
        </div>

        <Heading className={cn("mt-3", lead ? "text-h2" : "text-h3")}>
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

        <p className="mt-3 max-w-[52ch] text-muted">{project.summary[locale]}</p>

        <ul
          aria-label={dict.sections.technologies}
          className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-tech text-faint"
        >
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-caption">
          <Link href={href} className="font-medium link">
            {dict.caseStudy}
            <span className="sr-only">: {title}</span>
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
