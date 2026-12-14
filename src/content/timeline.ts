import type { TimelineItem } from "@/types/content";

/** Reverse-chronological: most recent first. */
export const timeline: TimelineItem[] = [
  // Start months confirmed by the owner on 2026-12-14.
  {
    id: "aquacultura-brasil-freelance",
    kind: "freelance",
    period: { pt: "Dez 2026 até o presente", en: "Dec 2026 to present" },
    title: { pt: "Desenvolvedor de Software Freelancer", en: "Freelance Software Developer" },
    place: { pt: "Aquacultura Brasil", en: "Aquacultura Brasil" },
    ongoing: true,
    description: {
      pt: "Site institucional e catálogo de espécies de uma empresa de piscicultura e serviços ambientais, em homologação com a empresa.",
      en: "Institutional website and species catalog for a fish farming and environmental services company, in client acceptance review.",
    },
    highlights: {
      pt: [
        "Catálogo de 36 espécies com busca, filtros e pedido pelo WhatsApp com a espécie já escrita.",
        "Formulário de proposta técnica para usinas, prefeituras e consultorias, com campos por tipo de demanda.",
        "Especificação, integração, revisão e validação com testes automatizados, em desenvolvimento assistido por IA.",
      ],
      en: [
        "36-species catalog with search, filters and WhatsApp requests with the species already written.",
        "Technical proposal form for power plants, city governments and consultancies, with fields per type of request.",
        "Specification, integration, review and validation with automated tests, in AI-assisted development.",
      ],
    },
    stack: ["Astro", "TypeScript", "Playwright"],
    projectSlug: "aquacultura-brasil",
  },
  {
    id: "lp-veiculos-freelance",
    kind: "freelance",
    period: { pt: "Ago 2026 até o presente", en: "Aug 2026 to present" },
    title: { pt: "Desenvolvedor de Software Freelancer", en: "Freelance Software Developer" },
    place: { pt: "LP Veículos", en: "LP Veículos" },
    ongoing: true,
    description: {
      pt: "Site e painel administrativo de uma revenda de veículos, na auditoria final antes da hospedagem.",
      en: "Website and admin panel for a vehicle dealership, in its final audit before hosting.",
    },
    highlights: {
      pt: [
        "Estoque com filtros e página de cada veículo com galeria de fotos e contato pelo WhatsApp.",
        "Painel para a loja cadastrar veículos, enviar e ordenar fotos, publicar e marcar como vendido.",
        "Especificação, integração, revisão e validação com testes automatizados, em desenvolvimento assistido por IA.",
      ],
      en: [
        "Inventory with filters and a page per vehicle with a photo gallery and WhatsApp contact.",
        "Panel where the store adds vehicles, uploads and orders photos, publishes and marks them as sold.",
        "Specification, integration, review and validation with automated tests, in AI-assisted development.",
      ],
    },
    stack: ["Node.js", "JavaScript", "sharp"],
    projectSlug: "lp-veiculos",
  },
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
      pt: "Colégio Anglo, São João da Boa Vista",
      en: "Colégio Anglo, São João da Boa Vista",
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
