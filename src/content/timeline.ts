import type { TimelineItem } from "@/types/content";

/** Reverse-chronological: most recent first. */
export const timeline: TimelineItem[] = [
  {
    id: "geoespacial-freelance",
    kind: "freelance",
    period: { pt: "Fev a Mar 2025", en: "Feb to Mar 2025" },
    title: {
      pt: "Desenvolvedor freelancer, Plataforma de Análise Geoespacial e Geoestatística",
      en: "Freelance developer, Geospatial and Geostatistical Analysis Platform",
    },
    place: {
      pt: "Análise geoespacial, remoto",
      en: "Geospatial analysis, remote",
    },
    description: {
      pt: "Projeto remoto para um cliente: um sistema que recebe planilhas de dados georreferenciados e entrega a análise espacial completa, de forma automática.",
      en: "Remote project for a client: a system that takes spreadsheets of georeferenced data and delivers the full spatial analysis automatically.",
    },
    highlights: {
      pt: [
        "Importação de planilhas (Excel ou CSV) com detecção das colunas e diagnóstico da base: duplicidades, coordenadas inválidas e valores ausentes.",
        "Estatística espacial (I de Moran, LISA) e interpolação por krigagem, IDW e GWR, com o método final escolhido por validação cruzada.",
        "Mais de 50 visualizações analíticas e relatório técnico em PDF gerados automaticamente.",
      ],
      en: [
        "Spreadsheet import (Excel or CSV) with column detection and dataset diagnostics: duplicates, invalid coordinates and missing values.",
        "Spatial statistics (Moran's I, LISA) and interpolation by kriging, IDW and GWR, with the final method chosen by cross-validation.",
        "50+ analytical visualizations and a technical PDF report generated automatically.",
      ],
    },
    stack: ["Python", "Pandas", "PyKrige", "PySAL", "FastAPI", "ReportLab"],
    projectSlug: "geoespacial",
  },
  {
    id: "puc-campinas",
    kind: "degree",
    period: { pt: "2024 a 2027", en: "2024 to 2027" },
    title: {
      pt: "Bacharelado em Engenharia de Software",
      en: "B.Sc. in Software Engineering",
    },
    place: { pt: "PUC-Campinas", en: "PUC-Campinas" },
    ongoing: true,
    description: {
      pt: "Conclusão prevista para dezembro de 2027. Projetos integradores em equipe, entre eles DemandaTrack, Fut360 e Registro de Riscos.",
      en: "Expected to finish in December 2027. Team integrative projects, including DemandaTrack, Fut360 and Risk Reporter.",
    },
  },
  {
    id: "intercambio-eua",
    kind: "exchange",
    period: { pt: "2022 a 2023", en: "2022 to 2023" },
    title: {
      pt: "Intercâmbio, Senior Year Graduation",
      en: "Exchange program, Senior Year Graduation",
    },
    place: {
      pt: "Lassen High School, Califórnia, EUA",
      en: "Lassen High School, California, USA",
    },
    description: {
      pt: "Um ano de ensino médio na Califórnia, concluído com o diploma da Lassen High School.",
      en: "A year of high school in California, completed with a Lassen High School diploma.",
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
    period: { pt: "2019 a 2021", en: "2019 to 2021" },
    title: { pt: "Ensino médio", en: "High school" },
    place: {
      pt: "Anglo São João da Boa Vista",
      en: "Anglo São João da Boa Vista",
    },
  },
  {
    id: "curso-ingles",
    kind: "course",
    period: { pt: "2017 a 2021", en: "2017 to 2021" },
    title: { pt: "Curso de inglês", en: "English course" },
    place: {
      pt: "America São João da Boa Vista",
      en: "America São João da Boa Vista",
    },
  },
];

/** The home page shows only what a recruiter scans for first. */
export const timelineHighlights = timeline.filter((item) =>
  ["freelance", "degree", "exchange", "school"].includes(item.kind),
);
