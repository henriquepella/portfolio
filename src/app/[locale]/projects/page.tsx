import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/projects/project-card";
import { PageTransition } from "@/components/shared/page-transition";
import { SectionHeader } from "@/components/shared/section-header";
import { publicProjects } from "@/content/projects";
import { getDictionary, isLocale } from "@/content/translations";
import { pageMetadata } from "@/lib/metadata";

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

  return (
    <PageTransition className="container-page pt-12 pb-[var(--section-space)] md:pt-20">
      <SectionHeader as="h1" title={dict.title} description={dict.intro} />
      <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-16 md:mt-14 md:grid-cols-2 md:gap-y-20">
        {publicProjects.map((project, index) => (
          // The id lets a case study's back link return to this card.
          <li key={project.slug} id={project.slug} className="scroll-mt-28">
            <ProjectCard
              project={project}
              locale={locale}
              headingLevel="h2"
              preload={index < 2}
            />
          </li>
        ))}
      </ul>
    </PageTransition>
  );
}
