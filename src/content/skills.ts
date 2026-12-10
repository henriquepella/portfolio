import type { SkillCategory } from "@/types/content";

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
