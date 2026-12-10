import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { PageTransition } from "@/components/shared/page-transition";
import { SectionHeader } from "@/components/shared/section-header";
import { publicProjects } from "@/content/projects";
import { getDictionary, isLocale } from "@/content/translations";
import { pageMetadata } from "@/lib/metadata";
import type { ProjectCategory } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };

const categoryOrder: ProjectCategory[] = ["freelance", "academic", "personal"];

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

  // Only categories that actually have projects get a filter button.
  const options = categoryOrder
    .filter((id) => publicProjects.some((p) => p.category === id))
    .map((id) => ({ id, label: dict.filters[id] }));

  return (
    <PageTransition className="container-page pt-12 pb-[var(--section-space)] md:pt-20">
      <SectionHeader as="h1" title={dict.title} description={dict.intro} />
      <div className="mt-10 md:mt-14">
        <ProjectFilter
          options={options}
          labels={{
            group: dict.filterLabel,
            all: dict.all,
            empty: dict.empty,
            emptyAction: dict.emptyAction,
            resultCount: dict.resultCount,
          }}
          entries={publicProjects.map((project, index) => ({
            key: project.slug,
            category: project.category,
            node: (
              <ProjectCard
                project={project}
                locale={locale}
                headingLevel="h2"
                preload={index < 2}
              />
            ),
          }))}
        />
      </div>
    </PageTransition>
  );
}
