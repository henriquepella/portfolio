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
      pt: "Interfaces em React e Next.js com TypeScript, como as do Fluxo e do projeto geoespacial.",
      en: "React and Next.js interfaces in TypeScript, like the ones in Fluxo and the geospatial project.",
    },
  },
  {
    id: "apis",
    title: { pt: "APIs REST", en: "REST APIs" },
    description: {
      pt: "APIs REST em NestJS, Express e FastAPI, com validação de entrada e testes de integração.",
      en: "REST APIs in NestJS, Express and FastAPI, with input validation and integration tests.",
    },
  },
  {
    id: "java",
    title: { pt: "Java e Spring Boot", en: "Java and Spring Boot" },
    description: {
      pt: "Aplicações web em Spring Boot com JPA e MySQL, como o Fut360, onde fiz os relatórios exportados em PDF.",
      en: "Spring Boot web applications with JPA and MySQL, like Fut360, where I built the reports exported to PDF.",
    },
  },
  {
    id: "databases",
    title: { pt: "Banco de dados", en: "Databases" },
    description: {
      pt: "Modelagem relacional e SQL em Oracle, MySQL, PostgreSQL e SQLite, e acesso por ORM com Prisma.",
      en: "Relational modeling and SQL in Oracle, MySQL, PostgreSQL and SQLite, plus ORM access with Prisma.",
    },
  },
  {
    id: "qa",
    title: { pt: "QA e testes", en: "QA and testing" },
    description: {
      pt: "Testes automatizados com Jest, Supertest e pytest, executados em CI no GitHub Actions.",
      en: "Automated tests with Jest, Supertest and pytest, run in CI on GitHub Actions.",
    },
  },
  {
    id: "automation",
    title: { pt: "Automações", en: "Automation" },
    description: {
      pt: "Scripts em Python que leem planilhas, validam os dados e geram relatórios, como no projeto geoespacial.",
      en: "Python scripts that read spreadsheets, validate the data and generate reports, as in the geospatial project.",
    },
  },
];
