import type { TimelineItem } from "@/types/content";

/** Reverse-chronological: most recent first. */
export const timeline: TimelineItem[] = [
  // Start months confirmed by the owner on 2026-12-14.
  {
    id: "aquacultura-brasil-freelance",
    kind: "freelance",
    period: { pt: "Dez 2026", en: "Dec 2026" },
    title: { pt: "Desenvolvedor de Software · Freelance", en: "Freelance Software Developer" },
    place: { pt: "Aquacultura Brasil", en: "Aquacultura Brasil" },
    description: {
      pt: "Desenvolvi o site da Aquacultura Brasil para dois públicos. Quem cria peixes pode pesquisar 36 espécies por nome popular, origem, uso e clima e pedir uma cotação pelo WhatsApp. Para serviços ambientais, o formulário adapta as perguntas ao serviço escolhido e prepara a mensagem para o visitante revisar e enviar.",
      en: "I built the Aquacultura Brasil website for two audiences. Fish farmers can search 36 species by common name, origin, use and climate and request a quote via WhatsApp. For environmental services, a form adapts its questions to the service and prepares a message for the visitor to review and send.",
    },
    stack: ["Astro", "TypeScript", "CSS", "Playwright"],
    projectSlug: "aquacultura-brasil",
  },
  {
    id: "lp-veiculos-freelance",
    kind: "freelance",
    period: { pt: "Ago 2026", en: "Aug 2026" },
    title: { pt: "Desenvolvedor de Software · Freelance", en: "Freelance Software Developer" },
    place: { pt: "LP Veículos", en: "LP Veículos" },
    description: {
      pt: "Depois de entender como a loja atualiza o estoque, criei um site com um painel para cadastrar veículos, organizar fotos e marcar anúncios como vendidos. O comprador pode filtrar o estoque, ampliar as fotos e abrir o WhatsApp com os dados do veículo já na mensagem.",
      en: "After learning how the dealer manages inventory, I built a website with a dashboard for adding vehicles, arranging photos and marking listings as sold. Buyers can filter the inventory, zoom in on photos and open WhatsApp with the vehicle details already filled in.",
    },
    stack: ["JavaScript", "Node.js", "CSS"],
    projectSlug: "lp-veiculos",
  },
  {
    id: "geoespacial-freelance",
    kind: "freelance",
    period: { pt: "Fev a Mar 2025", en: "Feb to Mar 2025" },
    title: {
      pt: "Desenvolvedor de Software · Freelance",
      en: "Freelance Software Developer",
    },
    place: {
      pt: "Análise geoespacial · Remoto",
      en: "Geospatial analysis · Remote",
    },
    description: {
      pt: "Desenvolvi uma ferramenta em Python que identifica coordenadas inválidas, duplicidades e campos vazios em planilhas Excel e CSV antes de gerar os mapas. Automatizei a geração de relatórios em PDF e testei com pytest o caminho da planilha até o relatório.",
      en: "I built a Python tool that flags invalid coordinates, duplicate rows and missing values in Excel and CSV files before plotting the data. I automated PDF reports and tested the workflow from spreadsheet to report with pytest.",
    },
    stack: ["Python", "FastAPI", "Next.js", "pandas", "pytest"],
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
