import Link from "next/link";
import {
  Boxes,
  Database,
  GitBranch,
  Layers,
  Monitor,
  Network,
  Server,
  Workflow,
} from "lucide-react";
import {
  SiCss,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJunit5,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPandas,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTurborepo,
  SiTypescript,
} from "react-icons/si";
import { SectionHeader } from "@/components/shared/section-header";
import { getProject } from "@/content/projects";
import { stackAreas } from "@/content/skills";
import { getDictionary } from "@/content/translations";
import { localePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Locale, StackArea } from "@/types/content";

type Icon = React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

/** Brand marks from Simple Icons; practices get a neutral glyph. */
const techIcons: Record<string, Icon> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  NestJS: SiNestjs,
  "APIs REST": Network,
  Python: SiPython,
  Pandas: SiPandas,
  FastAPI: SiFastapi,
  Java: SiOpenjdk,
  SQL: Database,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  Prisma: SiPrisma,
  Firebase: SiFirebase,
  Git: SiGit,
  GitHub: SiGithub,
  "Clean Architecture": Layers,
  DDD: Boxes,
  "MVC + DAO": Workflow,
  "JUnit 5": SiJunit5,
  Turborepo: SiTurborepo,
};

const areaIcons: Record<StackArea["id"], Icon> = {
  frontend: Monitor,
  backend: Server,
  data: Database,
  engineering: GitBranch,
};

/** Alternating 7/5 and 5/7 columns, sized to how much each tile holds. */
const spans: Record<StackArea["id"], string> = {
  frontend: "lg:col-span-7",
  backend: "lg:col-span-5",
  data: "lg:col-span-5",
  engineering: "lg:col-span-7",
};

/**
 * Home page overview of the stack as a compact bento grid: one tile per
 * area, with the projects that used it. Self-assessed levels stay on the
 * About page, next to the résumé they come from.
 */
export function TechBento({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-space border-y border-border bg-subtle"
    >
      <div className="container-page">
        <SectionHeader
          id="skills-title"
          title={dict.home.stack.title}
          description={dict.home.stack.description}
          rule={false}
        />

        <ul className="mt-12 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-12">
          {stackAreas.map((area) => {
            const AreaIcon = areaIcons[area.id];
            const copy = dict.stack.areas[area.id];
            const projects = area.projects.flatMap((slug) => getProject(slug) ?? []);
            return (
              <li
                key={area.id}
                className={cn(
                  "reveal group/tile relative flex flex-col overflow-hidden rounded-md border border-border bg-surface p-5 transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-[var(--frame-shadow)] sm:p-6 md:p-8",
                  spans[area.id],
                )}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-32 -left-32 size-80 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-0 transition-opacity duration-500 group-hover/tile:opacity-100"
                />

                <div className="relative flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-md border border-border bg-background text-accent">
                    <AreaIcon aria-hidden className="size-[1.125rem]" />
                  </span>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] md:text-2xl">
                    {copy.title}
                  </h3>
                </div>
                <p className="relative mt-4 max-w-[56ch] text-muted">{copy.text}</p>

                <ul className="relative mt-5 mb-6 flex flex-wrap gap-1.5 md:mt-6 md:mb-7 md:gap-2">
                  {area.items.map((name) => {
                    const TechIcon = techIcons[name];
                    return (
                      <li
                        key={name}
                        className="inline-flex items-center gap-2 rounded-md border border-border bg-background/70 px-2.5 py-1 text-caption md:px-3 md:py-1.5"
                      >
                        {TechIcon ? (
                          <TechIcon aria-hidden className="size-4 shrink-0 text-muted" />
                        ) : null}
                        {name}
                      </li>
                    );
                  })}
                </ul>

                <div className="relative mt-auto flex flex-wrap items-baseline gap-x-4 gap-y-1.5 border-t border-border pt-4 text-label">
                  <span className="text-faint">{dict.home.stack.usedIn}</span>
                  <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={localePath(locale, `/projects/${project.slug}`)}
                          style={{ "--project": project.accent } as React.CSSProperties}
                          className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
                        >
                          <span aria-hidden="true" className="project-dot size-1.5 rounded-[1px]" />
                          {project.title[locale]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
