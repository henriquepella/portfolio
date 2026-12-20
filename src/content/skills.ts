import type { StackArea } from "@/types/content";

/** Selected skills with examples from the portfolio. */
export const stackAreas: StackArea[] = [
  {
    id: "frontend",
    items: [
      { name: "JavaScript", projects: ["lp-veiculos", "demandatrack", "aurora-assistente"] },
      { name: "HTML", projects: ["demandatrack", "aurora-assistente"] },
      { name: "CSS", projects: ["aquacultura-brasil", "lp-veiculos", "demandatrack", "aurora-assistente"] },
    ],
  },
  {
    id: "backend",
    items: [
      { name: "Node.js", projects: ["lp-veiculos", "fluxo", "demandatrack"] },
    ],
  },
  {
    id: "databases",
    items: [
      { name: "SQL", projects: ["demandatrack", "biblioteca-java"] },
      { name: "MySQL", projects: ["fut360", "biblioteca-java"] },
    ],
  },
  {
    id: "data",
    items: [
      { name: "Python", projects: ["geoespacial", "aurora-assistente"] },
    ],
  },
  {
    id: "engineering",
    items: [
      { name: "Java", projects: ["fut360", "biblioteca-java"] },
    ],
  },
  {
    id: "tools",
    items: [
      { name: "Git", projects: ["demandatrack", "registro-riscos"] },
      { name: "GitHub", projects: ["demandatrack"] },
    ],
  },
];
