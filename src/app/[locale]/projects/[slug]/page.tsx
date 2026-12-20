import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectMedia } from "@/components/projects/project-media";
import { ExternalLink } from "@/components/shared/external-link";
import { Lightbox } from "@/components/shared/lightbox";
import { PageTransition } from "@/components/shared/page-transition";
import { getNextProject, getProject, publicProjects } from "@/content/projects";
import { siteConfig } from "@/content/site";
import { fill, getDictionary, isLocale, locales } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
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

/** A paragraph, or a bullet list when the field holds several items. */
function TextBlock({ title, value }: { title: string; value: string | string[] }) {
  if (Array.isArray(value) && value.length === 0) return null;
  return (
    <Block title={title}>
      {Array.isArray(value) ? (
        <ul>
          {value.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>{value}</p>
      )}
    </Block>
  );
}

/**
 * The case study's narrative, in the owner's reading order: context,
 * problem and goal, then what Henrique did (rendered separately, with its
 * links), the features, the stack, and how the application works.
 */
function textBlocks(project: Project, locale: Locale) {
  const dict = getDictionary(locale).projects.sections;
  const before: [string, Localized | undefined][] = [
    [dict.context, project.context],
    [dict.problem, project.problem],
    [dict.objective, project.objective],
  ];
  const after: [string, Localized | Localized<string[]> | undefined][] = [
    [dict.solution, project.solution],
    [dict.architecture, project.architecture],
    [dict.decisions, project.decisions],
    [dict.challenges, project.challenges],
    [dict.results, project.results],
    [dict.learnings, project.learnings],
    [dict.nextSteps, project.nextSteps],
  ];
  return { before, after };
}

/** Breadcrumbs for search results, plus the source code when it is public. */
function caseStudyJsonLd(project: Project, locale: Locale) {
  const dict = getDictionary(locale);
  const base = `${siteConfig.url}/${locale}`;
  const url = `${base}/projects/${project.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: dict.nav.home, item: base },
        { "@type": "ListItem", position: 2, name: dict.nav.projects, item: `${base}/projects` },
        { "@type": "ListItem", position: 3, name: project.title[locale], item: url },
      ],
    },
  ];
  if (project.repositoryUrl) {
    graph.push({
      "@type": "SoftwareSourceCode",
      name: project.title[locale],
      description: project.summary[locale],
      url,
      codeRepository: project.repositoryUrl,
      keywords: project.technologies.join(", "),
      author: { "@id": `${siteConfig.url}/#person` },
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();

  const dict = getDictionary(locale);
  const t = dict.projects;
  const title = project.title[locale];
  const next = getNextProject(slug);
  const { before, after } = textBlocks(project, locale);
  const gallery = project.gallery;

  const hasLinks = Boolean(project.repositoryUrl || project.demoUrl);
  const facts = [
    { term: t.facts.category, value: dict.timeline.kinds[project.category] },
    { term: t.facts.period, value: project.period[locale] },
    { term: t.facts.status, value: t.status[project.status] },
  ];

  return (
    <PageTransition>
    <article
      style={{ "--project": project.accent } as React.CSSProperties}
      className="relative isolate pt-10 pb-[var(--section-space)] md:pt-14"
    >
      {/* Ambient light in the project's color behind the header. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[40rem] overflow-hidden">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_20%_0%,black,transparent)]" />
        <div className="absolute -top-64 -left-48 size-[48rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--project)_22%,transparent),transparent)]" />
      </div>
      <div className="container-page">
        <Link
          href={`${localePath(locale, "/projects")}#${project.slug}`}
          className="group inline-flex items-center gap-2 text-caption text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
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

        <dl
          className={cn(
            "mt-10 grid grid-cols-2 border-t border-border md:mt-14 [&>div:last-child:nth-child(odd)]:col-span-2 lg:[&>div:last-child:nth-child(odd)]:col-span-1",
            hasLinks ? "lg:grid-cols-4" : "lg:grid-cols-3",
          )}
        >
          {facts.map((fact, index) => (
            <div key={fact.term} className="border-b border-border py-4 pr-4">
              <dt className="text-label text-faint">{fact.term}</dt>
              <dd className="mt-1 inline-flex items-center gap-2 text-caption">
                {index === 0 ? (
                  <span aria-hidden="true" className="project-dot size-2 rounded-[1px]" />
                ) : null}
                {fact.value}
              </dd>
            </div>
          ))}
          {hasLinks ? (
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
        {project.privateSource ? (
          <p className="mt-3 text-label text-faint">{t.privateSource}</p>
        ) : null}

        <div className="mt-10 md:mt-14">
          <ProjectMedia
            project={project}
            locale={locale}
            preload
            sizes="(min-width: 1360px) 1090px, 90vw"
            className={project.cover ? "aspect-[4/3] sm:aspect-[16/9]" : "sm:aspect-[21/9]"}
          />
          {project.cover?.illustration ? (
            <p className="mt-3 text-label text-faint">{t.illustrationNote}</p>
          ) : project.cover?.synthetic ? (
            <p className="mt-3 text-label text-faint">{t.syntheticNote}</p>
          ) : !project.cover && project.diagram ? (
            <p className="mt-3 text-label text-faint">{t.diagramNote}</p>
          ) : null}
        </div>

        <div className="mt-14 md:mt-20">
          <Block title={t.sections.overview}>
            <p className="text-lead text-foreground">{project.description[locale]}</p>
          </Block>

          {before.map(([label, value]) => (value ? <TextBlock key={label} title={label} value={value[locale]} /> : null))}

          <Block title={t.sections.contribution}>
            <p className="text-foreground">{project.contribution.description[locale]}</p>
            {project.contribution.links?.length ? (
              <ul className="mt-4">
                {project.contribution.links.map(({ href, label }) => (
                  <li key={href}>
                    <ExternalLink href={href} newTabLabel={dict.common.newTab} className="link">
                      {label[locale]}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </Block>

          {project.features ? <TextBlock title={t.sections.features} value={project.features[locale]} /> : null}

          <Block title={t.sections.technologies}>
            <ul className="!list-none !pl-0 flex flex-wrap gap-x-5 gap-y-1 font-mono text-tech text-foreground [&>li]:!mt-0">
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </Block>

          {after.map(([label, value]) => (value ? <TextBlock key={label} title={label} value={value[locale]} /> : null))}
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
                      triggerClassName="project-panel group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-md border border-border transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-[var(--frame-shadow)]"
                    >
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        sizes="(min-width: 1360px) 620px, (min-width: 640px) 50vw, 100vw"
                        className="zoom-on-hover object-contain p-3 sm:p-4"
                      />
                    </Lightbox>
                    <figcaption className="mt-3 text-caption text-muted">
                      {(image.caption ?? image.alt)[locale]}
                      {image.synthetic ? (
                        <span className="mt-1 block text-label text-faint">{t.synthetic}</span>
                      ) : null}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.video ? (
          <section className="mt-10 border-t border-border pt-8 md:mt-14 md:pt-10" aria-labelledby="demo-title">
            <h2 id="demo-title" className="text-lead font-medium">
              {t.sections.demo}
            </h2>
            <figure className="mt-6">
              {/* No autoplay and preload="none": nothing downloads until play. */}
              <video
                controls
                playsInline
                preload="none"
                poster={project.video.poster}
                width={project.video.width}
                height={project.video.height}
                aria-describedby="demo-description"
                className="project-panel h-auto w-full rounded-md border border-border"
              >
                <source src={project.video.src} type="video/mp4" />
              </video>
              <figcaption className="mt-3 max-w-[68ch] text-caption text-muted">
                <span id="demo-description">{project.video.description[locale]}</span>{" "}
                <span className="text-faint">
                  {fill(t.videoNote, { seconds: project.video.duration })}
                </span>
              </figcaption>
            </figure>
          </section>
        ) : null}
      </div>

      {next.slug !== project.slug ? (
        <nav aria-label={t.next} className="container-page mt-20 md:mt-28">
          <Link
            href={localePath(locale, `/projects/${next.slug}`)}
            style={{ "--project": next.accent } as React.CSSProperties}
            className="group block border-t border-border pt-8"
          >
            <span className="inline-flex items-center gap-2 text-label text-faint">
              <span aria-hidden="true" className="project-dot size-2 rounded-[1px]" />
              {t.next}
            </span>
            <span className="mt-3 block text-h1 transition-colors duration-300 group-hover:text-accent">
              {next.title[locale]}
              {/* Inline, so it wraps with the title on a narrow screen. */}
              <ArrowRight
                aria-hidden="true"
                className="ml-[0.2em] inline size-[0.55em] align-[-0.02em] transition-transform duration-300 group-hover:translate-x-2"
              />
            </span>
            <span className="mt-3 block max-w-[52ch] text-muted">
              {next.summary[locale]}
            </span>
          </Link>
        </nav>
      ) : null}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudyJsonLd(project, locale)).replace(/</g, "\\u003c"),
        }}
      />
    </article>
    </PageTransition>
  );
}
