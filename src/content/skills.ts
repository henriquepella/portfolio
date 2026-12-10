import type { SkillCategory, StackArea } from "@/types/content";

/**
 * Mirrors the "Programação" block of the résumé
 * (public/cv/Curriculo_Henrique_Pella_PT.pdf, updated Dec 2026), levels
 * included. The résumé is the owner's self-assessment, so the site never
 * claims more than it does. No percentages or progress bars, on purpose.
 *
 * Technologies used in a specific project live on that project's page.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "backend",
    groups: [
      { level: "intermediate", items: ["Python", "Java"] },
      { level: "basic", items: ["Node.js", "Express", "APIs REST", "SQL"] },
    ],
  },
  {
    id: "frontend",
    groups: [
      { level: "intermediate", items: ["HTML", "CSS", "JavaScript"] },
      { level: "basic", items: ["TypeScript", "Next.js"] },
    ],
  },
  {
    id: "tools",
    groups: [{ items: ["Git", "GitHub", "Pandas", "FastAPI"] }],
  },
];

/**
 * The home page overview: the same technologies grouped by area, plus the
 * ones each project actually used (React, NestJS, Prisma… come from Fluxo).
 * No levels here: those stay on the About page, next to the résumé.
 * `projects` lists only projects whose stack includes an item of the area.
 */
export const stackAreas: StackArea[] = [
  {
    id: "frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    projects: ["fluxo", "demandatrack"],
  },
  {
    id: "backend",
    items: ["Node.js", "Express", "NestJS", "APIs REST", "Python", "Pandas", "FastAPI", "Java"],
    projects: ["fluxo", "demandatrack", "aldino", "fut360", "biblioteca-java"],
  },
  {
    id: "data",
    items: ["SQL", "PostgreSQL", "MySQL", "Prisma", "Firebase"],
    projects: ["fluxo", "demandatrack", "fut360", "biblioteca-java", "registro-riscos"],
  },
  {
    id: "engineering",
    items: ["Git", "GitHub", "Clean Architecture", "DDD", "MVC + DAO", "JUnit 5", "Turborepo"],
    projects: ["fluxo", "demandatrack", "biblioteca-java"],
  },
];
