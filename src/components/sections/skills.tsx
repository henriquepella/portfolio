import {
  Binary,
  Braces,
  Cpu,
  Database,
  FileCode,
  Lightbulb,
  Monitor,
  Network,
  ShieldCheck,
  Table2,
  Workflow,
  Wrench,
} from "lucide-react";
import {
  SiC,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNodedotjs,
  SiOpenjdk,
  SiPython,
  SiVercel,
} from "react-icons/si";
import { SectionHeader } from "@/components/shared/section-header";
import { courseAreas, skillGroups } from "@/content/skills";
import { getDictionary } from "@/content/translations";
import { cn } from "@/lib/utils";
import type { CourseArea, Locale, SkillGroup } from "@/types/content";

type Icon = React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

/** Brand marks from Simple Icons, neutral glyphs where none reads at 16px. */
const techIcons: Record<string, Icon> = {
  Python: SiPython,
  Java: SiOpenjdk,
  C: SiC,
  JavaScript: SiJavascript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  "Node.js": SiNodedotjs,
  SQL: FileCode,
  // Simple Icons' MySQL mark is its wordmark, unreadable at 16px.
  MySQL: Database,
  Git: SiGit,
  GitHub: SiGithub,
  Vercel: SiVercel,
};

const groupIcons: Record<SkillGroup["id"], Icon> = {
  languages: Braces,
  web: Monitor,
  databases: Database,
  tools: Wrench,
};

const areaIcons: Record<CourseArea["id"], Icon> = {
  programming: Binary,
  computing: Cpu,
  data: Table2,
  engineering: Workflow,
  quality: ShieldCheck,
  management: Lightbulb,
};

const panel =
  "grid grid-cols-1 gap-px overflow-hidden rounded-md border border-border bg-border shadow-[var(--frame-shadow)]";

function CellTitle({ icon: GroupIcon, children }: { icon: Icon; children: React.ReactNode }) {
  return (
    <h4 className="flex items-center gap-3 text-lead font-medium">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-accent">
        <GroupIcon aria-hidden className="size-4" />
      </span>
      {children}
    </h4>
  );
}

/**
 * Two parts, each one panel split by hairlines: the technologies he uses
 * (chips, four groups in a row on large screens), then what he has learned
 * at university (six subject areas, three by two).
 */
export function Skills({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.skills;

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-space border-y border-border bg-subtle"
    >
      <div className="container-page">
        <SectionHeader
          id="skills-title"
          title={dict.home.skills.title}
          description={dict.home.skills.description}
          rule={false}
        />

        <section aria-labelledby="skills-used" className="mt-10 md:mt-14">
          <h3 id="skills-used" className="text-h3">
            {t.used}
          </h3>
          <ul className={cn(panel, "mt-5 md:grid-cols-2 lg:grid-cols-4")}>
            {skillGroups.map((group) => (
              <li key={group.id} data-skill-group={group.id} className="bg-surface p-6 md:p-7">
                <CellTitle icon={groupIcons[group.id]}>{t.groups[group.id]}</CellTitle>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const TechIcon = techIcons[item] ?? Network;
                    return (
                      <li
                        key={item}
                        className="inline-flex items-center gap-2 rounded-md border border-border bg-background/70 px-3 py-1.5 text-caption"
                      >
                        {/* Fixed box: brand marks have different aspect ratios. */}
                        <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center text-muted">
                          <TechIcon aria-hidden className="max-h-4 max-w-4" />
                        </span>
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="skills-learned" className="mt-12 md:mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3 id="skills-learned" className="text-h3">
              {t.learned}
            </h3>
            <p className="text-caption text-muted">{t.learnedNote}</p>
          </div>
          <ul className={cn(panel, "mt-5 md:grid-cols-2 lg:grid-cols-3")}>
            {courseAreas.map((area) => (
              <li key={area.id} data-course-area={area.id} className="bg-surface p-6 md:p-7">
                <CellTitle icon={areaIcons[area.id]}>{t.areas[area.id]}</CellTitle>
                <ul className="mt-5 space-y-2.5">
                  {area.items.map((item) => (
                    <li key={item.pt} className="flex items-baseline gap-2.5">
                      <span aria-hidden="true" className="size-1.5 shrink-0 translate-y-[-0.15em] rounded-[1px] bg-accent" />
                      {item[locale]}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
