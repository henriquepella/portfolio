import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProjectMedia } from "@/components/projects/project-media";
import { ExternalLink } from "@/components/shared/external-link";
import { Lightbox } from "@/components/shared/lightbox";
import { getNextProject, getProject, publicProjects } from "@/content/projects";
import { fill, getDictionary, isLocale, locales } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import type { Locale, Localized, Project } from "@/types/content";

type Props = { params: Promise<{ locale: string; slug: string }> };

/** Every public project in both languages is prerendered; others 404. */
export function generateStaticParams() {
  return locales.flatMap((locale) =>
    publicProjects.map((project) => ({ locale, slug: project.slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) return {};
  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: project.title[locale],
    description: project.summary[locale],
    image: project.cover
      ? { url: project.cover.src, alt: project.cover.alt[locale] }
      : undefined,
  });
}

/** One narrative block: label in the left columns, text on the right. */
function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-border py-8 md:grid-cols-12 md:py-10">
      <h2 className="text-lead font-medium md:col-span-3">{title}</h2>
      <div className="max-w-[68ch] text-muted md:col-span-8 md:col-start-5 [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

function textBlocks(project: Project, locale: Locale) {
  const dict = getDictionary(locale).projects.sections;
  const paragraphs: [string, Localized | undefined][] = [
    [dict.context, project.context],
    [dict.role, project.role],
    [dict.problem, project.problem],
    [dict.solution, project.solution],
    [dict.architecture, project.architecture],
  ];
  const lists: [string, Localized<string[]> | undefined][] = [
    [dict.features, project.features],
    [dict.decisions, project.decisions],
    [dict.challenges, project.challenges],
    [dict.results, project.results],
  ];
  return { paragraphs, lists };
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();

  const dict = getDictionary(locale);
  const t = dict.projects;
  const title = project.title[locale];
  const next = getNextProject(slug);
  const { paragraphs, lists } = textBlocks(project, locale);
  const gallery = project.gallery;

  const facts = [
    { term: t.facts.category, value: t.categories[project.category] },
    project.year ? { term: t.facts.year, value: String(project.year) } : null,
    { term: t.facts.status, value: t.status[project.status] },
  ].filter((fact) => fact !== null);

  return (
    <article className="pt-10 pb-24 md:pt-14 md:pb-36">
      <div className="container-page">
        <Link
          href={localePath(locale, "/projects")}
          className="inline-flex items-center gap-2 text-caption text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          {t.back}
        </Link>

        <header className="mt-10 grid grid-cols-1 gap-y-6 md:mt-14 md:grid-cols-12 md:gap-x-6">
          <h1 className="text-h1 md:col-span-8">
            {title}
            <span className="text-accent">.</span>
          </h1>
          <p className="max-w-[46ch] text-lead text-muted md:col-span-4 md:self-end">
            {project.summary[locale]}
          </p>
        </header>

        <dl className="mt-10 grid grid-cols-2 border-t border-border sm:grid-cols-4 md:mt-14">
          {facts.map((fact) => (
            <div key={fact.term} className="border-b border-border py-4 pr-4">
              <dt className="text-label text-faint">{fact.term}</dt>
              <dd className="mt-1 text-caption">{fact.value}</dd>
            </div>
          ))}
          {project.repositoryUrl || project.demoUrl ? (
            <div className="border-b border-border py-4 pr-4">
              <dt className="text-label text-faint">{t.facts.links}</dt>
              <dd className="mt-1 flex flex-wrap gap-x-4 text-caption">
                {project.repositoryUrl ? (
                  <ExternalLink href={project.repositoryUrl} newTabLabel={dict.common.newTab} className="link">
                    {t.repository}
                  </ExternalLink>
                ) : null}
                {project.demoUrl ? (
                  <ExternalLink href={project.demoUrl} newTabLabel={dict.common.newTab} className="link">
                    {t.demo}
                  </ExternalLink>
                ) : null}
              </dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-10 md:mt-14">
          <ProjectMedia
            image={project.cover}
            title={title}
            locale={locale}
            preload
            sizes="(min-width: 1360px) 1264px, 100vw"
            labels={{ illustration: t.illustration, noImages: t.noImages }}
            className="aspect-[16/9]"
          />
          {project.cover?.illustration ? (
            <p className="mt-3 text-label text-faint">{t.illustrationNote}</p>
          ) : null}
        </div>

        <div className="mt-16 md:mt-24">
          <Block title={t.sections.overview}>
            <p className="text-lead text-foreground">{project.description[locale]}</p>
          </Block>

          {paragraphs.map(([label, value]) =>
            value ? (
              <Block key={label} title={label}>
                <p>{value[locale]}</p>
              </Block>
            ) : null,
          )}

          {lists.map(([label, value]) =>
            value && value[locale].length > 0 ? (
              <Block key={label} title={label}>
                <ul>
                  {value[locale].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Block>
            ) : null,
          )}

          {project.learnings ? (
            <Block title={t.sections.learnings}>
              <p>{project.learnings[locale]}</p>
            </Block>
          ) : null}

          <Block title={t.sections.technologies}>
            <ul className="!list-none !pl-0 flex flex-wrap gap-x-5 gap-y-1 font-mono text-tech text-foreground [&>li]:!mt-0">
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </Block>
        </div>

        {gallery.length > 0 ? (
          <section className="border-t border-border pt-8 md:pt-10" aria-labelledby="gallery-title">
            <h2 id="gallery-title" className="text-lead font-medium">
              {t.sections.gallery}
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {gallery.map((image) => (
                <li key={image.src}>
                  <figure>
                    <Lightbox
                      src={image.src}
                      alt={image.alt[locale]}
                      triggerLabel={fill(dict.lightbox.open, { alt: image.alt[locale] })}
                      closeLabel={dict.lightbox.close}
                      triggerClassName="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-md border border-border bg-subtle"
                    >
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1360px) 620px, (min-width: 640px) 50vw, 100vw"
                        className="zoom-on-hover object-cover object-top"
                      />
                    </Lightbox>
                    <figcaption className="mt-3 text-caption text-muted">
                      {(image.caption ?? image.alt)[locale]}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      {next.slug !== project.slug ? (
        <nav aria-label={t.next} className="container-page mt-24 md:mt-36">
          <Link
            href={localePath(locale, `/projects/${next.slug}`)}
            className="group block border-t border-border pt-8"
          >
            <span className="text-label text-faint">{t.next}</span>
            <span className="mt-3 block text-h1 transition-colors duration-300 group-hover:text-accent">
              {next.title[locale]}
            </span>
            <span className="mt-3 block max-w-[52ch] text-muted">
              {next.summary[locale]}
            </span>
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
