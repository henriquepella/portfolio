import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/projects/project-card";
import { PageTransition } from "@/components/shared/page-transition";
import { SectionHeader } from "@/components/shared/section-header";
import { projectsIn } from "@/content/projects";
import { getDictionary, isLocale } from "@/content/translations";
import { pageMetadata } from "@/lib/metadata";
import { projectCategories } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale).projects;
  return pageMetadata({
    locale,
    path: "/projects",
    title: dict.title.replace(/\.$/, ""),
    description: dict.intro,
  });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale).projects;
  const groups = getDictionary(locale).timeline.groups;

  return (
    <PageTransition className="container-page pt-12 pb-[var(--section-space)] md:pt-20">
      <SectionHeader as="h1" title={dict.title} description={dict.intro} />
      {projectCategories.map((category, groupIndex) => (
        <section
          key={category}
          aria-labelledby={`${category}-title`}
          className="mt-16 border-t border-border pt-8 md:mt-24 md:pt-10"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id={`${category}-title`} className="text-h2">
              {groups[category]}
            </h2>
            <p className="max-w-[46ch] text-muted">{dict.groupIntros[category]}</p>
          </div>
          <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-16 md:mt-12 md:grid-cols-2 md:gap-y-20">
            {projectsIn(category).map((project, index) => (
              // The id lets a case study's back link return to this card.
              <li key={project.slug} id={project.slug} className="scroll-mt-28">
                <ProjectCard
                  project={project}
                  locale={locale}
                  preload={groupIndex === 0 && index < 2}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageTransition>
  );
}
