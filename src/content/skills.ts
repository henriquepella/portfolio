import type { CourseArea, SkillGroup } from "@/types/content";

/**
 * The technologies Henrique uses, as he listed them on 2026-12-19.
 * Technologies he used only with AI assistance stay on the case studies of
 * the projects that used them, never here. No levels, percentages or bars.
 */
export const skillGroups: SkillGroup[] = [
  { id: "languages", items: ["Python", "Java", "C", "JavaScript"] },
  // JavaScript is listed once, under languages.
  { id: "web", items: ["HTML5", "CSS3", "Node.js", "API REST"] },
  { id: "databases", items: ["SQL", "MySQL"] },
  { id: "tools", items: ["Git", "GitHub", "Vercel"] },
];

/**
 * What he has learned in six semesters at PUC-Campinas, by subject area
 * (his list of 2026-12-19), with no semester chronology: he asked for what
 * he knows, not a timeline. Tools the course only names as options
 * ("PostgreSQL, MySQL or Oracle", "AWS, Azure or Google Cloud") stay out.
 */
export const courseAreas: CourseArea[] = [
  {
    id: "programming",
    items: [
      { pt: "Lógica de programação", en: "Programming logic" },
      { pt: "Algoritmos e análise de algoritmos", en: "Algorithms and algorithm analysis" },
      { pt: "Estruturas de dados: pilhas, filas e árvores", en: "Data structures: stacks, queues and trees" },
      {
        pt: "Programação orientada a objetos: classes, herança e polimorfismo",
        en: "Object-oriented programming: classes, inheritance and polymorphism",
      },
    ],
  },
  {
    id: "computing",
    items: [
      { pt: "Matemática discreta", en: "Discrete mathematics" },
      { pt: "Arquitetura de computadores", en: "Computer architecture" },
      { pt: "Sistemas operacionais", en: "Operating systems" },
      { pt: "Redes de computadores", en: "Computer networks" },
      { pt: "Computação distribuída", en: "Distributed computing" },
    ],
  },
  {
    id: "data",
    items: [
      {
        pt: "Modelagem relacional e diagramas entidade-relacionamento",
        en: "Relational modeling and entity-relationship diagrams",
      },
      { pt: "Normalização", en: "Normalization" },
      { pt: "SQL: definição, manipulação e consulta de dados", en: "SQL: data definition, manipulation and queries" },
      { pt: "Interação humano-computador (UX/UI)", en: "Human-computer interaction (UX/UI)" },
      { pt: "Prototipação de interfaces", en: "Interface prototyping" },
    ],
  },
  {
    id: "engineering",
    items: [
      { pt: "Levantamento e elicitação de requisitos", en: "Requirements gathering and elicitation" },
      { pt: "Histórias de usuário e UML", en: "User stories and UML" },
      { pt: "Análise, projeto e modelagem de sistemas", en: "Systems analysis, design and modeling" },
      { pt: "Métodos e modelos de engenharia de software", en: "Software engineering methods and models" },
    ],
  },
  {
    id: "quality",
    items: [
      { pt: "Arquitetura de software", en: "Software architecture" },
      { pt: "Padrões de projeto", en: "Design patterns" },
      { pt: "Testes de software, unitários e automatizados", en: "Software testing, unit and automated" },
      { pt: "Verificação e validação", en: "Verification and validation" },
      { pt: "Qualidade, manutenção e código limpo", en: "Software quality, maintenance and clean code" },
    ],
  },
  {
    id: "management",
    items: [
      { pt: "Métodos ágeis: Scrum e Kanban", en: "Agile methods: Scrum and Kanban" },
      { pt: "Gestão de projetos de TI e métricas", en: "IT project management and metrics" },
      { pt: "Inteligência artificial e aprendizado de máquina", en: "Artificial intelligence and machine learning" },
      { pt: "Tecnologias emergentes de TI", en: "Emerging IT technologies" },
    ],
  },
];
