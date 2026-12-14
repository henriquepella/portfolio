import type { StackArea } from "@/types/content";

/**
 * The technology overview on the home page, one tile per area. Every
 * technology lists the projects that actually used it, so a visitor can
 * check the claim in one click. No levels, percentages or progress bars.
 *
 * Sources: each project's entry in projects.ts and its repository
 * (Fluxo: apps/api/prisma/schema.prisma uses SQLite; Geospatial: the
 * imports in its backend, which never imports GeoPandas; Aurora: its README and CI;
 * Fut360: its pom.xml, Spring Boot 3.5 with JPA, Thymeleaf, MySQL and iText).
 */
export const stackAreas: StackArea[] = [
  {
    id: "frontend",
    items: [
      { name: "TypeScript", projects: ["aquacultura-brasil", "fluxo", "geoespacial", "demandatrack"] },
      { name: "Astro", projects: ["aquacultura-brasil"] },
      { name: "React", projects: ["fluxo", "geoespacial"] },
      { name: "Next.js", projects: ["fluxo", "geoespacial"] },
      { name: "Tailwind CSS", projects: ["fluxo", "geoespacial"] },
      { name: "JavaScript", projects: ["lp-veiculos", "demandatrack", "aurora-assistente"] },
      { name: "HTML", projects: ["demandatrack", "aurora-assistente"] },
      { name: "CSS", projects: ["aquacultura-brasil", "lp-veiculos", "demandatrack", "aurora-assistente"] },
      { name: "Kotlin", projects: ["registro-riscos"] },
      { name: "Android", projects: ["registro-riscos"] },
    ],
  },
  {
    id: "backend",
    items: [
      { name: "Node.js", projects: ["lp-veiculos", "fluxo", "demandatrack"] },
      { name: "NestJS", projects: ["fluxo"] },
      { name: "Express", projects: ["demandatrack"] },
      { name: "FastAPI", projects: ["geoespacial", "aurora-assistente"] },
      { name: "APIs REST", projects: ["fluxo", "geoespacial", "demandatrack", "aurora-assistente"] },
      { name: "Java", projects: ["fut360", "biblioteca-java"] },
      { name: "Spring Boot", projects: ["fut360"] },
    ],
  },
  {
    id: "databases",
    items: [
      { name: "SQL", projects: ["demandatrack", "biblioteca-java"] },
      { name: "PostgreSQL", projects: ["geoespacial"] },
      { name: "SQLite", projects: ["fluxo", "geoespacial"] },
      { name: "MySQL", projects: ["fut360", "biblioteca-java"] },
      { name: "Oracle", projects: ["demandatrack"] },
      { name: "Prisma", projects: ["fluxo"] },
      { name: "Firebase", projects: ["registro-riscos"] },
    ],
  },
  {
    id: "data",
    items: [
      { name: "Python", projects: ["geoespacial", "aurora-assistente"] },
      { name: "Pandas", projects: ["geoespacial"] },
      { name: "PySAL", projects: ["geoespacial"] },
      { name: "PyKrige", projects: ["geoespacial"] },
      { name: "NumPy", projects: ["geoespacial"] },
      { name: "SciPy", projects: ["geoespacial"] },
      { name: "BM25", projects: ["aurora-assistente"] },
      { name: "Anthropic SDK", projects: ["aurora-assistente"] },
    ],
  },
  {
    id: "engineering",
    items: [
      { name: "Clean Architecture", projects: ["fluxo"] },
      { name: "DDD", projects: ["fluxo"] },
      { name: "Playwright", projects: ["aquacultura-brasil"] },
      { name: "Jest", projects: ["fluxo"] },
      { name: "pytest", projects: ["geoespacial", "aurora-assistente"] },
    ],
  },
  {
    id: "tools",
    items: [
      { name: "Git", projects: ["demandatrack", "registro-riscos"] },
      { name: "GitHub", projects: ["demandatrack"] },
      { name: "GitHub Actions", projects: ["fluxo", "aurora-assistente"] },
      { name: "Docker", projects: ["geoespacial", "aurora-assistente"] },
      { name: "Turborepo", projects: ["fluxo"] },
      { name: "Maven", projects: ["biblioteca-java"] },
    ],
  },
];
