import type { TimelineItem } from "@/types/content";

/** Reverse-chronological: most recent first. */
export const timeline: TimelineItem[] = [
  {
    id: "aldino-freelance",
    kind: "freelance",
    period: { pt: "Fev – Mar 2025", en: "Feb – Mar 2025" },
    title: {
      pt: "Desenvolvedor freelancer, Projeto Aldino",
      en: "Freelance developer, Aldino Project",
    },
    place: {
      pt: "Análise geoespacial, remoto",
      en: "Geospatial analysis, remote",
    },
  },
  {
    id: "puc-campinas",
    kind: "degree",
    period: { pt: "2024 – 2027", en: "2024 – 2027" },
    title: {
      pt: "Bacharelado em Engenharia de Software",
      en: "B.Sc. in Software Engineering",
    },
    place: { pt: "PUC-Campinas", en: "PUC-Campinas" },
    ongoing: true,
  },
  {
    id: "intercambio-eua",
    kind: "exchange",
    period: { pt: "2022 – 2023", en: "2022 – 2023" },
    title: {
      pt: "Intercâmbio, Senior Year Graduation",
      en: "Exchange program, Senior Year Graduation",
    },
    place: {
      pt: "Lassen High School, Califórnia, EUA",
      en: "Lassen High School, California, USA",
    },
    image: {
      src: "/timeline/lassen-diploma.jpg",
      alt: {
        pt: "Diploma de conclusão do Lassen High School",
        en: "Lassen High School graduation diploma",
      },
      width: 1600,
      height: 1217,
    },
  },
  {
    id: "ensino-medio",
    kind: "school",
    period: { pt: "2018 – 2021", en: "2018 – 2021" },
    title: { pt: "Ensino médio", en: "High school" },
    place: {
      pt: "Anglo São João da Boa Vista",
      en: "Anglo São João da Boa Vista",
    },
  },
  {
    id: "curso-ingles",
    kind: "course",
    period: { pt: "2017 – 2021", en: "2017 – 2021" },
    title: { pt: "Curso de inglês", en: "English course" },
    place: {
      pt: "America São João da Boa Vista",
      en: "America São João da Boa Vista",
    },
  },
];

/** The home page shows only what a recruiter scans for first. */
export const timelineHighlights = timeline.filter((item) =>
  ["freelance", "degree", "exchange"].includes(item.kind),
);
