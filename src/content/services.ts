import type { Service } from "@/types/content";

/**
 * Kept from V1, moved off the home page: shown as a secondary list on
 * /contact. The site positions Henrique as a developer, not an agency.
 */
export const services: Service[] = [
  {
    id: "web",
    title: { pt: "Desenvolvimento web", en: "Web development" },
    description: {
      pt: "Aplicações web modernas, responsivas e performáticas com React, Next.js e Node.js.",
      en: "Modern, responsive and performant web applications with React, Next.js and Node.js.",
    },
  },
  {
    id: "apis",
    title: { pt: "APIs REST", en: "REST APIs" },
    description: {
      pt: "APIs bem documentadas e escaláveis com Java, Spring Boot e Node.js.",
      en: "Well-documented, scalable APIs with Java, Spring Boot and Node.js.",
    },
  },
  {
    id: "desktop",
    title: { pt: "Aplicações desktop", en: "Desktop applications" },
    description: {
      pt: "Sistemas desktop completos em Java, do design da interface à persistência de dados.",
      en: "Complete desktop systems in Java, from UI design to data persistence.",
    },
  },
  {
    id: "databases",
    title: { pt: "Banco de dados", en: "Databases" },
    description: {
      pt: "Modelagem, procedures, functions e triggers em Oracle, PostgreSQL e MySQL.",
      en: "Modeling, procedures, functions and triggers in Oracle, PostgreSQL and MySQL.",
    },
  },
  {
    id: "qa",
    title: { pt: "QA e testes", en: "QA and testing" },
    description: {
      pt: "Testes de qualidade para garantir software confiável e livre de regressões.",
      en: "Quality testing to ensure reliable, regression-free software.",
    },
  },
  {
    id: "automation",
    title: { pt: "Automações", en: "Automation" },
    description: {
      pt: "Scripts e rotinas em Python para automatizar tarefas repetitivas e integrar sistemas.",
      en: "Python scripts and routines to automate repetitive tasks and integrate systems.",
    },
  },
];
