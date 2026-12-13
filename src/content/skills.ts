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
 * `projects` cites only projects whose entry in projects.ts names the
 * technology (stack, context, solution or learnings).
 */
export const stackAreas: StackArea[] = [
  {
    id: "frontend",
    items: [
      { name: "HTML", projects: ["demandatrack", "aurora-assistente"] },
      { name: "CSS", projects: ["demandatrack", "aurora-assistente"] },
      { name: "JavaScript", projects: ["demandatrack", "aurora-assistente"] },
      { name: "TypeScript", projects: ["fluxo", "demandatrack"] },
      { name: "React", projects: ["fluxo"] },
      { name: "Next.js", projects: ["fluxo"] },
      { name: "Tailwind CSS", projects: ["fluxo"] },
    ],
  },
  {
    id: "backend",
    items: [
      { name: "Node.js", projects: ["demandatrack"] },
      { name: "Express", projects: ["demandatrack"] },
      { name: "NestJS", projects: ["fluxo"] },
      { name: "APIs REST", projects: ["demandatrack"] },
      { name: "Python", projects: ["geoespacial", "aurora-assistente"] },
      { name: "Pandas", projects: ["geoespacial"] },
      { name: "FastAPI", projects: ["aurora-assistente"] },
      { name: "Java", projects: ["fut360", "biblioteca-java"] },
    ],
  },
  {
    id: "data",
    items: [
      { name: "SQL", projects: ["demandatrack"] },
      { name: "PostgreSQL", projects: ["fluxo"] },
      { name: "MySQL", projects: ["fut360", "biblioteca-java"] },
      { name: "Prisma", projects: ["fluxo"] },
      { name: "Firebase", projects: ["registro-riscos"] },
    ],
  },
  {
    id: "engineering",
    items: [
      { name: "Git", projects: ["demandatrack", "registro-riscos"] },
      { name: "GitHub", projects: ["demandatrack"] },
      { name: "Clean Architecture", projects: ["fluxo"] },
      { name: "DDD", projects: ["fluxo"] },
      { name: "MVC + DAO", projects: ["biblioteca-java"] },
      { name: "JUnit 5", projects: ["biblioteca-java"] },
      { name: "Turborepo", projects: ["fluxo"] },
    ],
  },
];
