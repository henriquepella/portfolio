import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeader } from "@/components/shared/section-header";
import { featuredProjects, publicProjects } from "@/content/projects";
import { fill, getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/types/content";

/**
 * Second on the page, on purpose: work comes before biography. A tinted
 * band of alternating showcase rows, each in its project's color.
 */
export function FeaturedProjects({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale).home.projects;

  return (
    // `projetos` keeps V1 anchors (/#projetos) working after the redirect.
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="section-space border-b border-border bg-subtle"
    >
      <div className="container-page">
        <SectionHeader
          id="projects-title"
          title={dict.title}
          description={dict.description}
          rule={false}
        />

        <div className="mt-10 space-y-14 md:mt-14 md:space-y-20">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              layout="row"
              reverse={index % 2 === 1}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-end border-t border-border pt-6 md:mt-16">
          <Link
            href={localePath(locale, "/projects")}
            className="group inline-flex items-center gap-2 text-lead font-medium link"
          >
            {fill(dict.viewAll, { count: publicProjects.length })}
            <ArrowRight
              aria-hidden="true"
              className="size-5 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
