import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeader } from "@/components/shared/section-header";
import { featuredProjects, publicProjects } from "@/content/projects";
import { fill, getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

/** Second on the page, on purpose: work comes before biography. */
export function FeaturedProjects({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale).home.projects;
  const [lead, ...rest] = featuredProjects;
  if (!lead) return null;

  return (
    // `projetos` keeps V1 anchors (/#projetos) working after the redirect.
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="container-page pb-24 md:pb-36"
    >
      <SectionHeader
        id="projects-title"
        title={dict.title}
        description={dict.description}
      />

      <div className="mt-12 md:mt-16">
        <ProjectCard project={lead} locale={locale} layout="lead" />

        {rest.length > 0 ? (
          <div className="mt-20 grid grid-cols-1 gap-x-6 gap-y-20 md:mt-28 md:grid-cols-2">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} locale={locale} />
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-20 border-t border-border pt-6">
        <Link
          href={localePath(locale, "/projects")}
          className="text-lead font-medium link"
        >
          {fill(dict.viewAll, { count: publicProjects.length })}
        </Link>
      </div>
    </section>
  );
}
