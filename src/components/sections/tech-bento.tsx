import Link from "next/link";
import {
  ArrowRight,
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

        <ul className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-12">
          {stackAreas.map((area) => {
            const AreaIcon = areaIcons[area.id];
            const copy = dict.stack.areas[area.id];
            const slugs = [...new Set(area.items.flatMap((item) => item.projects))];
            const projects = slugs.flatMap((slug) => getProject(slug) ?? []);
            return (
              <li
                key={area.id}
                data-stack-tile
                className={cn(
                  "reveal spotlight flex flex-col overflow-hidden rounded-md border border-border bg-surface p-5 transition-[border-color,box-shadow] duration-300 hover:border-border-strong hover:shadow-[var(--frame-shadow)] sm:p-6 md:p-8",
                  spans[area.id],
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border bg-background text-accent">
                    <AreaIcon aria-hidden className="size-[1.125rem]" />
                  </span>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] md:text-2xl">
                    {copy.title}
                  </h3>
                </div>
                <p className="mt-4 max-w-[56ch] text-muted">{copy.text}</p>

                <ul className="mt-5 mb-6 flex flex-wrap gap-1.5 md:mt-6 md:mb-7 md:gap-2">
                  {area.items.map((item) => {
                    const TechIcon = techIcons[item.name];
                    return (
                      <li
                        key={item.name}
                        data-for={item.projects.join(" ")}
                        className="inline-flex items-center gap-2 rounded-md border border-border bg-background/70 px-2.5 py-1 text-caption transition-[opacity,border-color] duration-200 md:px-3 md:py-1.5"
                      >
                        {/* Fixed box: brand marks have different aspect ratios. */}
                        <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center text-muted">
                          {TechIcon ? <TechIcon aria-hidden className="max-h-4 max-w-4" /> : null}
                        </span>
                        {item.name}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto border-t border-border pt-4">
                  <p className="text-label text-faint">{dict.home.stack.usedIn}</p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5">
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={localePath(locale, `/projects/${project.slug}`)}
                          data-project={project.slug}
                          style={{ "--project": project.accent } as React.CSSProperties}
                          className="group/project inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-label text-muted transition-colors duration-200 hover:border-border-strong hover:text-foreground"
                        >
                          <span aria-hidden="true" className="project-dot size-1.5 rounded-[1px]" />
                          {project.title[locale]}
                          <ArrowRight
                            aria-hidden="true"
                            className="-ml-0.5 size-3 opacity-0 transition-[opacity,translate] duration-200 group-hover/project:translate-x-0.5 group-hover/project:opacity-100 group-focus-visible/project:opacity-100"
                          />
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
