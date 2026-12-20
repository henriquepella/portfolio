import type { TimelineGroup, TimelineItem } from "@/types/content";

/** Display order of the groups, on the home page and on About. */
export const timelineGroups: TimelineGroup[] = ["education", "exchange", "academic", "client", "personal"];

/**
 * Most recent first inside each group. Projects are listed as projects,
 * never as jobs; each one's period must match its case study (tested).
 */
export const timeline: TimelineItem[] = [
  {
    id: "puc-campinas",
    kind: "degree",
    group: "education",
    period: { pt: "2024 a 2027", en: "2024 to 2027" },
    title: {
      pt: "Bacharelado em Engenharia de Software",
      en: "B.Sc. in Software Engineering",
    },
    place: { pt: "PUC-Campinas, Campinas, SP", en: "PUC-Campinas, Campinas, Brazil" },
    ongoing: true,
    description: {
      pt: "Seis semestres concluídos e conclusão prevista para dezembro de 2027. Estudo programação, estruturas de dados, orientação a objetos, bancos de dados, engenharia de requisitos e testes de software.",
      en: "Six semesters completed, graduating in December 2027. Coursework in programming, data structures, object-oriented programming, databases, requirements engineering and software testing.",
    },
  },
  {
    id: "ensino-medio",
    kind: "school",
    group: "education",
    period: { pt: "2019 a 2021", en: "2019 to 2021" },
    title: { pt: "Ensino médio", en: "High school" },
    place: {
      pt: "Colégio Anglo, São João da Boa Vista",
      en: "Colégio Anglo, São João da Boa Vista",
    },
  },
  {
    id: "intercambio-eua",
    kind: "exchange",
    group: "exchange",
    period: { pt: "Jun 2022 a jun 2023", en: "Jun 2022 to Jun 2023" },
    title: {
      pt: "Intercâmbio e conclusão do ensino médio",
      en: "High school exchange and diploma",
    },
    place: {
      pt: "Lassen High School, Califórnia, EUA",
      en: "Lassen High School, California, USA",
    },
    description: {
      pt: "Um ano de ensino médio na Califórnia, concluído com o diploma da Lassen High School. Estudar e conviver em inglês todos os dias desenvolveu minha comunicação no idioma e minha adaptação a um ambiente novo.",
      en: "A year of high school in California, completed with a Lassen High School diploma. Studying and living in English every day built up my communication in the language and my ability to adapt to a new environment.",
    },
    image: {
      src: "/timeline/lassen-diploma.jpg",
      alt: {
        pt: "Diploma de conclusão da Lassen High School",
        en: "Lassen High School graduation diploma",
      },
      width: 1600,
      height: 1217,
    },
  },
  {
    id: "demandatrack",
    kind: "academic",
    group: "academic",
    period: { pt: "Ago a dez 2026", en: "Aug to Dec 2026" },
    title: { pt: "DemandaTrack", en: "DemandaTrack" },
    place: { pt: "Projeto Integrador II, PUC-Campinas", en: "Integrative Project II, PUC-Campinas" },
    description: {
      pt: "Em uma equipe de cinco estudantes, implementei as rotas de consulta, comentários e edição de demandas.",
      en: "In a team of five students, I implemented the routes for viewing, commenting on and editing requests.",
    },
    projectSlug: "demandatrack",
  },
  {
    id: "biblioteca-java",
    kind: "academic",
    group: "academic",
    period: { pt: "2026", en: "2026" },
    title: { pt: "Biblioteca Java", en: "Biblioteca Java" },
    place: { pt: "Projeto individual de estudo", en: "Individual study project" },
    description: {
      pt: "Sistema de console em Java e MySQL, em desenvolvimento, para praticar orientação a objetos e acesso a banco com JDBC.",
      en: "A console system in Java and MySQL, under development, to practice object orientation and database access with JDBC.",
    },
    projectSlug: "biblioteca-java",
  },
  {
    id: "fut360",
    kind: "academic",
    group: "academic",
    period: { pt: "2025", en: "2025" },
    title: { pt: "Fut360", en: "Fut360" },
    place: { pt: "Projeto Integrador, PUC-Campinas", en: "Integrative Project, PUC-Campinas" },
    description: {
      pt: "Trabalhei nos filtros e na geração de relatórios em PDF, com Java e MySQL.",
      en: "I worked on the filters and the PDF reports, with Java and MySQL.",
    },
    projectSlug: "fut360",
  },
  {
    id: "registro-riscos",
    kind: "academic",
    group: "academic",
    period: { pt: "2025", en: "2025" },
    title: { pt: "Registro de Riscos", en: "Risk Reporter" },
    place: { pt: "Projeto Integrador, PUC-Campinas", en: "Integrative Project, PUC-Campinas" },
    description: {
      pt: "Trabalhei na tela de login do aplicativo Android, com Firebase Authentication.",
      en: "I worked on the Android app's login screen, with Firebase Authentication.",
    },
    projectSlug: "registro-riscos",
  },
  {
    id: "aquacultura-brasil",
    kind: "client",
    group: "client",
    period: { pt: "Dez 2026", en: "Dec 2026" },
    title: { pt: "Site institucional e catálogo de espécies", en: "Company website and species catalog" },
    place: { pt: "Aquacultura Brasil", en: "Aquacultura Brasil" },
    description: {
      pt: "Ajudei a definir os requisitos de busca e filtragem de 36 espécies e o fluxo de cotação pelo WhatsApp, e participei da revisão das páginas.",
      en: "I helped define the search and filtering requirements for 36 species and the WhatsApp quote flow, and took part in reviewing the pages.",
    },
    projectSlug: "aquacultura-brasil",
  },
  {
    id: "lp-veiculos",
    kind: "client",
    group: "client",
    period: { pt: "Ago 2026", en: "Aug 2026" },
    title: { pt: "Site de revenda com painel de estoque", en: "Dealership website and inventory dashboard" },
    place: { pt: "LP Veículos", en: "LP Veículos" },
    description: {
      pt: "Levantei com o vendedor como a loja atualiza o estoque e revisei a busca, o painel de veículos e o contato pelo WhatsApp.",
      en: "I worked out with the seller how the store updates its inventory and reviewed the search, the vehicle dashboard and the WhatsApp contact.",
    },
    projectSlug: "lp-veiculos",
  },
  {
    id: "aldino",
    kind: "client",
    group: "client",
    period: { pt: "Fev a mar 2025", en: "Feb to Mar 2025" },
    title: { pt: "Análise geoespacial de dados urbanos", en: "Geospatial analysis of urban data" },
    place: { pt: "Projeto Aldino, trabalho remoto", en: "Aldino Project, remote" },
    description: {
      pt: "Participei da revisão das regras que identificam duplicidades e coordenadas inválidas em planilhas antes de gerar mapas e relatórios.",
      en: "I helped review the rules that flag duplicate entries and invalid coordinates in spreadsheets before maps and reports are produced.",
    },
    projectSlug: "geoespacial",
  },
  {
    id: "fluxo",
    kind: "personal",
    group: "personal",
    period: { pt: "2026", en: "2026" },
    title: { pt: "Fluxo", en: "Fluxo" },
    place: { pt: "Gestão financeira pessoal", en: "Personal finance management" },
    description: {
      pt: "Defini o escopo e revisei e validei cada módulo de uma aplicação de finanças pessoais.",
      en: "I defined the scope and reviewed and validated each module of a personal finance app.",
    },
    projectSlug: "fluxo",
  },
  {
    id: "aurora",
    kind: "personal",
    group: "personal",
    period: { pt: "2026", en: "2026" },
    title: { pt: "Aurora", en: "Aurora" },
    place: { pt: "Assistente de consulta a documentos", en: "Document question assistant" },
    description: {
      pt: "Defini o escopo e os agentes de um assistente que responde só com base em documentos e mostra as fontes.",
      en: "I defined the scope and the agents of an assistant that answers only from documents and shows its sources.",
    },
    projectSlug: "aurora-assistente",
  },
];

/**
 * The home page shows the degree, the exchange and the client work; the
 * academic and personal projects are already featured above it.
 */
export const timelineHighlights = timeline.filter((item) =>
  ["degree", "exchange", "client"].includes(item.kind),
);
