import type { Service } from "@/types/content";

/**
 * Shown on /contact as "Where I can contribute". Only the skills in
 * skills.ts: the site presents a student looking for a first role.
 */
export const services: Service[] = [
  {
    id: "web",
    title: { pt: "Desenvolvimento web", en: "Web development" },
    description: {
      pt: "Páginas, formulários e filtros com HTML, CSS e JavaScript, e rotas simples em Node.js.",
      en: "Pages, forms and filters with HTML, CSS and JavaScript, and simple routes in Node.js.",
    },
  },
  {
    id: "programming",
    title: { pt: "Programação em Java e Python", en: "Programming in Java and Python" },
    description: {
      pt: "Orientação a objetos, algoritmos e estruturas de dados aplicados nos projetos da graduação.",
      en: "Object orientation, algorithms and data structures, applied in my university projects.",
    },
  },
  {
    id: "databases",
    title: { pt: "Banco de dados", en: "Databases" },
    description: {
      pt: "Modelagem relacional e consultas SQL em MySQL, como nos relatórios do Fut360.",
      en: "Relational modeling and SQL queries in MySQL, as in the Fut360 reports.",
    },
  },
  {
    id: "requirements",
    title: { pt: "Requisitos e validação", en: "Requirements and validation" },
    description: {
      pt: "Levantamento de requisitos com quem vai usar o sistema e revisão das funcionalidades antes da entrega, como nos projetos para clientes.",
      en: "Gathering requirements with the people who will use the system and reviewing features before delivery, as in my client projects.",
    },
  },
];
