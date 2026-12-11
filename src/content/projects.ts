import type { Project } from "@/types/content";

/**
 * Single source for every project on the site. To add one, see
 * docs/ADDING_PROJECTS.md: append an entry, drop images in
 * public/projects/<slug>/, and nothing else needs to change.
 */
export const projects: Project[] = [
  {
    slug: "fluxo",
    title: { pt: "Fluxo", en: "Fluxo" },
    summary: {
      pt: "Controle financeiro pessoal full stack, em monorepo Next.js e NestJS.",
      en: "Full-stack personal finance manager, built as a Next.js and NestJS monorepo.",
    },
    description: {
      pt: "Aplicação full-stack de finanças pessoais construída como monorepo (Next.js + NestJS): dashboard com gráficos de fluxo de caixa, lançamentos, orçamentos por categoria, múltiplas contas e exportação — tudo navegável por mês.",
      en: "Full-stack personal finance app built as a monorepo (Next.js + NestJS): cash-flow dashboard with charts, transactions, per-category budgets, multiple accounts and export — all navigable by month.",
    },
    accent: "#10b981",
    category: "personal",
    year: 2026,
    status: "completed",
    visibility: "public",
    featured: true,
    order: 1,
    problem: {
      pt: "Construir um controle financeiro completo e escalável — dashboard, lançamentos, orçamentos e contas — mantendo a lógica de negócio independente de framework e o código sustentável para evoluir por módulos.",
      en: "Build a complete, scalable finance manager — dashboard, transactions, budgets and accounts — while keeping business logic framework-independent and the codebase maintainable to grow module by module.",
    },
    solution: {
      pt: "Monorepo com Turborepo separando frontend (Next.js 16, React 19, Tailwind) e backend (NestJS, Prisma, PostgreSQL), organizado com Clean Architecture e DDD: camada de domínio isolada, casos de uso como unidades de primeira classe e repositórios com inversão de dependência.",
      en: "Turborepo monorepo splitting the frontend (Next.js 16, React 19, Tailwind) and backend (NestJS, Prisma, PostgreSQL), organized with Clean Architecture and DDD: an isolated domain layer, use cases as first-class units and repositories with dependency inversion.",
    },
    learnings: {
      pt: "Clean Architecture e DDD na prática, organização de um monorepo com Turborepo, integração front-end/back-end tipada de ponta a ponta e modelagem de um domínio financeiro com contas, categorias e orçamentos.",
      en: "Clean Architecture and DDD in practice, structuring a Turborepo monorepo, end-to-end typed front-end/back-end integration and modeling a financial domain with accounts, categories and budgets.",
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Turborepo",
    ],
    cover: {
      src: "/projects/fluxo/cover.png",
      alt: {
        pt: "Dashboard do Fluxo com receitas, despesas e gráfico dos últimos seis meses",
        en: "Fluxo dashboard showing income, expenses and a six-month chart",
      },
    },
    gallery: [
      {
        src: "/projects/fluxo/lancamentos.png",
        alt: { pt: "Lançamentos e filtros", en: "Transactions and filters" },
      },
      {
        src: "/projects/fluxo/orcamentos.png",
        alt: { pt: "Orçamentos por categoria", en: "Per-category budgets" },
      },
      {
        src: "/projects/fluxo/categorias.png",
        alt: {
          pt: "Categorias de receitas e despesas",
          en: "Income and expense categories",
        },
      },
    ],
    // Renamed on GitHub from controle-financeiro; this is the canonical URL.
    repositoryUrl: "https://github.com/henriquepella/fluxo",
  },
  {
    slug: "demandatrack",
    title: { pt: "DemandaTrack", en: "DemandaTrack" },
    summary: {
      pt: "Sistema web de acompanhamento de demandas de desenvolvimento, feito em equipe de cinco pessoas.",
      en: "Web system for tracking development requests, built by a team of five.",
    },
    description: {
      pt: "Sistema web de acompanhamento de demandas de desenvolvimento, criado no Projeto Integrador II da PUC-Campinas por uma equipe de cinco pessoas, com Node.js, TypeScript, Express, SQL, HTML, CSS e JavaScript.",
      en: "Web system for tracking development requests, built for Integrative Project II at PUC-Campinas by a team of five, with Node.js, TypeScript, Express, SQL, HTML, CSS and JavaScript.",
    },
    accent: "#3b82f6",
    category: "academic",
    year: 2026,
    // Aug–Dec 2026 per the résumé: still running at the time of writing.
    status: "in-progress",
    visibility: "public",
    featured: true,
    order: 2,
    context: {
      pt: "Projeto Integrador II, Engenharia de Software na PUC-Campinas, de agosto a dezembro de 2026. Equipe de cinco pessoas, com trabalho organizado em branches, pull requests e GitHub Projects.",
      en: "Integrative Project II, Software Engineering at PUC-Campinas, August to December 2026. Team of five, with work organized through branches, pull requests and GitHub Projects.",
    },
    role: {
      pt: "Desenvolvi as rotas de detalhes, comentários e edição de demandas (GET e PATCH /demandas/:id), com permissões por perfil, regras de status e histórico automático no banco. Também implementei a validação de prazo com uma API externa de feriados e as telas de login e cadastro de usuário.",
      en: "I built the routes for request details, comments and editing (GET and PATCH /demandas/:id), with role-based permissions, status rules and an automatic history in the database. I also implemented deadline validation against an external holidays API and the login and sign-up screens.",
    },
    technologies: [
      "Node.js",
      "TypeScript",
      "Express",
      "SQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    // No public images or repository yet. The diagram is built only from the
    // role and stack above, and the UI labels it as a diagram.
    // Checked against the team repo (github.com/Nathan-Kenzo/PI-II-Time2): the
    // `comentario` and `historico` tables in database/schema.sql, and BrasilAPI
    // holidays called by the Express server on create/edit (apoioDemandas.ts).
    diagram: {
      layers: [
        {
          title: { pt: "Interface web", en: "Web interface" },
          stack: "HTML, CSS, JavaScript",
          items: {
            pt: ["Login e cadastro", "Acompanhamento de demandas"],
            en: ["Login and sign-up", "Request tracking"],
          },
        },
        {
          title: { pt: "API REST", en: "REST API" },
          stack: "Node.js, Express, TypeScript",
          items: {
            pt: [
              "GET /demandas/:id",
              "PATCH /demandas/:id",
              "Comentários",
              "Permissões por perfil",
              "Regras de status",
            ],
            en: [
              "GET /demandas/:id",
              "PATCH /demandas/:id",
              "Comments",
              "Role-based permissions",
              "Status rules",
            ],
          },
        },
        {
          title: { pt: "Banco SQL", en: "SQL database" },
          stack: "SQL",
          items: {
            pt: ["Demandas e comentários", "Histórico automático"],
            en: ["Requests and comments", "Automatic history"],
          },
        },
      ],
      external: {
        title: { pt: "API de feriados", en: "Holidays API" },
        note: { pt: "Validação de prazo", en: "Deadline validation" },
      },
    },
    gallery: [],
  },
  {
    slug: "aldino",
    title: { pt: "Projeto Aldino", en: "Aldino Project" },
    summary: {
      pt: "Sistema de análise geoespacial em Python, entregue como freelancer.",
      en: "Geospatial analysis system in Python, delivered as a freelancer.",
    },
    description: {
      pt: "Sistema de análise geoespacial em Python, desenvolvido como freelancer: processa dados urbanos multidimensionais e gera automaticamente mais de 50 visualizações analíticas e relatórios técnicos em PDF.",
      en: "Geospatial analysis system built in Python as a freelance project: processes multidimensional urban data and automatically generates 50+ analytical visualizations and technical PDF reports.",
    },
    accent: "#8b5cf6",
    category: "freelance",
    year: 2025,
    status: "completed",
    visibility: "public",
    featured: true,
    order: 3,
    role: {
      pt: "Desenvolvedor freelancer, trabalho remoto.",
      en: "Freelance developer, working remotely.",
    },
    problem: {
      pt: "Transformar grandes volumes de dados urbanos multidimensionais em diagnósticos espaciais confiáveis, aplicando estatística espacial avançada e entregando resultados reproduzíveis em relatórios técnicos.",
      en: "Turn large volumes of multidimensional urban data into reliable spatial diagnostics, applying advanced spatial statistics and delivering reproducible results as technical reports.",
    },
    solution: {
      pt: "Pipeline em Python com GeoPandas e Pandas: análises espaciais exploratórias (ESDA, I de Moran, LISA local), interpolação espacial por Krigagem, IDW e regressão GWR, e geração automatizada de visualizações e relatórios PDF com Matplotlib e ReportLab.",
      en: "Python pipeline with GeoPandas and Pandas: exploratory spatial analyses (ESDA, Moran's I, Local LISA), spatial interpolation with Kriging, IDW and GWR regression, and automated generation of visualizations and PDF reports with Matplotlib and ReportLab.",
    },
    learnings: {
      pt: "Estatística espacial aplicada, interpolação geográfica, automação de relatórios e a prática de um projeto freelancer real — prazos, comunicação com cliente e entrega remota.",
      en: "Applied spatial statistics, geographic interpolation, report automation and the practice of a real freelance project — deadlines, client communication and remote delivery.",
    },
    technologies: [
      "Python",
      "GeoPandas",
      "Pandas",
      "NumPy",
      "SciPy",
      "Matplotlib",
      "ReportLab",
      "PyKrige",
    ],
    cover: {
      src: "/projects/aldino/cover.jpg",
      alt: {
        pt: "Ilustração abstrata de pontos e raios de influência espacial",
        en: "Abstract illustration of points and spatial influence radii",
      },
      illustration: true,
    },
    // Ready for real outputs: maps, LISA/Moran charts and report pages as
    // { src, alt, caption } (see docs/ADDING_PROJECTS.md). Thumbnails use
    // object-contain, so tall report pages and wide maps are never cropped.
    gallery: [],
    repositoryUrl: "https://github.com/henriquepella/Aldino2",
  },
  {
    slug: "fut360",
    title: { pt: "Fut360", en: "Fut360" },
    summary: {
      pt: "Gestão de clube de futebol: atletas, jogos, finanças e relatórios.",
      en: "Football club management: athletes, matches, finances and reports.",
    },
    description: {
      pt: "Sistema completo para gerenciamento de dados esportivos, desenvolvido como Projeto Integrador na PUC Campinas. Gestão de atletas, calendário de jogos, controle financeiro e relatórios detalhados em um só lugar.",
      en: "Complete sports data management system, developed as an Integrative Project at PUC Campinas. Athlete management, match calendar, financial control and detailed reports in one place.",
    },
    accent: "#f59e0b",
    category: "academic",
    year: 2025,
    status: "completed",
    visibility: "public",
    featured: false,
    order: 4,
    context: {
      pt: "Projeto Integrador em equipe, Engenharia de Software na PUC-Campinas.",
      en: "Team Integrative Project, Software Engineering at PUC-Campinas.",
    },
    problem: {
      pt: "Centralizar a gestão de um clube de futebol — atletas, jogos, finanças e relatórios — que antes era feita de forma manual e descentralizada, garantindo consistência dos dados entre os módulos.",
      en: "Centralize the management of a football club — athletes, matches, finances and reports — previously handled manually and in silos, while keeping data consistent across modules.",
    },
    solution: {
      pt: "Sistema integrado em Java com persistência em MySQL via JDBC, organizado em módulos: dashboard com métricas em tempo real, cadastro e perfis de atletas, calendário interativo de eventos, controle financeiro e geração de relatórios analíticos.",
      en: "Integrated Java system with MySQL persistence via JDBC, organized into modules: real-time metrics dashboard, athlete registration and profiles, interactive event calendar, financial control and analytical report generation.",
    },
    learnings: {
      pt: "Modelagem de banco de dados relacional, arquitetura em camadas, integração Java + JDBC e trabalho em equipe com metodologia ágil em um projeto de ciclo completo.",
      en: "Relational database modeling, layered architecture, Java + JDBC integration and agile teamwork on a full-cycle project.",
    },
    technologies: ["Java", "Swing", "MySQL", "JDBC"],
    cover: {
      src: "/projects/fut360/relatorios.png",
      alt: {
        pt: "Central de relatórios do Fut360: fluxo de caixa, custos por categoria e relatório pós-jogo",
        en: "Fut360 report center: cash flow, costs by category and post-match report",
      },
    },
    gallery: [
      {
        src: "/projects/fut360/dashboard.png",
        alt: { pt: "Dashboard com métricas", en: "Metrics dashboard" },
      },
      {
        src: "/projects/fut360/atletas.png",
        alt: { pt: "Gestão de atletas", en: "Athlete management" },
      },
      {
        src: "/projects/fut360/calendario.png",
        alt: { pt: "Calendário de jogos", en: "Match calendar" },
      },
      {
        src: "/projects/fut360/financeiro.png",
        alt: { pt: "Controle financeiro", en: "Financial control" },
      },
    ],
    // Repository (Kouqui/SI-PI4-2025-T101-G03) is private: public visitors
    // get a 404, so no link is shown.
  },
  {
    slug: "registro-riscos",
    title: { pt: "Registro de Riscos", en: "Risk Reporter" },
    summary: {
      pt: "App Android em Kotlin para reportar riscos urbanos com foto e localização.",
      en: "Kotlin Android app for reporting urban risks with photo and location.",
    },
    description: {
      pt: "Aplicativo Android nativo em Kotlin para reporte de riscos urbanos com localização, desenvolvido em equipe como Projeto Integrador na PUC Campinas. O usuário registra ocorrências com tipo, descrição, foto e localização e acompanha o status de cada uma no histórico.",
      en: "Native Android app built in Kotlin for reporting urban risks with location, developed as a team Integrative Project at PUC Campinas. Users register occurrences with type, description, photo and location, and track each report's status in the history.",
    },
    accent: "#f43f5e",
    category: "academic",
    year: 2025,
    status: "completed",
    visibility: "public",
    featured: false,
    order: 5,
    context: {
      pt: "Projeto Integrador em equipe, Engenharia de Software na PUC-Campinas.",
      en: "Team Integrative Project, Software Engineering at PUC-Campinas.",
    },
    problem: {
      pt: "Permitir que qualquer pessoa reporte riscos de forma rápida — com foto, localização e descrição — mantendo os dados sincronizados em tempo real entre os usuários e o status de cada ocorrência sempre atualizado.",
      en: "Let anyone report risks quickly — with photo, location and description — while keeping data synchronized in real time across users and each report's status always up to date.",
    },
    solution: {
      pt: "App Android nativo em Kotlin com ViewBinding, integrado ao Firebase: autenticação de usuários (Auth), sincronização das ocorrências em tempo real (Realtime Database), upload de fotos (Storage) e captura de localização via Google Play Services.",
      en: "Native Android app in Kotlin with ViewBinding, integrated with Firebase: user authentication (Auth), real-time report synchronization (Realtime Database), photo uploads (Storage) and location capture via Google Play Services.",
    },
    learnings: {
      pt: "Desenvolvimento Android nativo com Kotlin, integração de múltiplos serviços Firebase, uso de APIs de localização e colaboração em equipe com Git em um projeto de ciclo completo.",
      en: "Native Android development with Kotlin, integrating multiple Firebase services, working with location APIs and team collaboration with Git on a full-cycle project.",
    },
    technologies: [
      "Kotlin",
      "Android",
      "Firebase Auth",
      "Realtime Database",
      "Firebase Storage",
      "Location Services",
    ],
    cover: {
      src: "/projects/riscos/cover.png",
      alt: {
        pt: "Telas de login, registro de risco e cadastro do aplicativo",
        en: "Login, risk report and sign-up screens of the app",
      },
    },
    gallery: [
      {
        src: "/projects/riscos/registro.png",
        alt: { pt: "Tela de registro de risco", en: "Risk report screen" },
      },
      {
        src: "/projects/riscos/login.png",
        alt: { pt: "Tela de login", en: "Login screen" },
      },
      {
        src: "/projects/riscos/cadastro.png",
        alt: { pt: "Tela de cadastro", en: "Sign-up screen" },
      },
    ],
    repositoryUrl: "https://github.com/GuilhermePFA/ProjetoIntegrador_3_2025",
  },
  {
    slug: "biblioteca-java",
    title: { pt: "Sistema de Biblioteca", en: "Library System" },
    summary: {
      pt: "Gestão de biblioteca em Java 17 com JDBC puro e arquitetura MVC + DAO.",
      en: "Library management in Java 17 with plain JDBC and an MVC + DAO architecture.",
    },
    description: {
      pt: "Sistema de gerenciamento de biblioteca em Java 17, em desenvolvimento: aplicação de console para livros, usuários e empréstimos, com persistência via JDBC puro em MySQL e arquitetura em camadas (MVC + DAO).",
      en: "Library management system in Java 17, under development: a console application for books, users and loans, persisted with pure JDBC on MySQL and organized in a layered architecture (MVC + DAO).",
    },
    accent: "#06b6d4",
    category: "personal",
    year: 2026,
    status: "in-progress",
    visibility: "public",
    featured: false,
    order: 6,
    problem: {
      pt: "Construir um sistema completo e seguro sem framework — modelando um domínio real (funcionários, membros, acervo e empréstimos) e falando direto com o banco via JDBC, com regras de negócio e controle de acesso por perfil.",
      en: "Build a complete, secure system without a framework — modeling a real domain (staff, members, catalog and loans) and talking directly to the database via JDBC, with business rules and role-based access control.",
    },
    solution: {
      pt: "Arquitetura em camadas MVC + DAO: modelo de domínio com herança e polimorfismo (Pessoa → Funcionário → perfis; Membro), interfaces DAO com PreparedStatement (proteção contra SQL Injection), senhas com hash BCrypt e testes de serviço em JUnit 5. Entregue camada por camada.",
      en: "Layered MVC + DAO architecture: a domain model with inheritance and polymorphism (Pessoa → Funcionário → roles; Membro), DAO interfaces with PreparedStatement (SQL-injection safe), BCrypt-hashed passwords and JUnit 5 service tests. Delivered layer by layer.",
    },
    learnings: {
      pt: "POO aplicada de ponta a ponta (encapsulamento, herança, polimorfismo, abstração), acesso a dados com JDBC puro, modelagem relacional (schema + seed SQL), segurança de senhas e build com Maven.",
      en: "End-to-end applied OOP (encapsulation, inheritance, polymorphism, abstraction), data access with pure JDBC, relational modeling (schema + seed SQL), password security and Maven builds.",
    },
    technologies: ["Java", "JDBC", "MySQL", "Maven", "BCrypt", "JUnit 5"],
    cover: {
      src: "/projects/biblioteca/cover.png",
      alt: {
        pt: "Trecho do modelo de domínio em Java: Pessoa, Funcionario, Livro e Emprestimo",
        en: "Excerpt of the Java domain model: Pessoa, Funcionario, Livro and Emprestimo",
      },
      illustration: true,
    },
    gallery: [],
    repositoryUrl: "https://github.com/henriquepella/Biblioteca-java",
  },
  {
    slug: "rpg-adventure",
    title: { pt: "RPG Adventure", en: "RPG Adventure" },
    summary: {
      pt: "Jogo de RPG em Java Swing com classes, combate por turnos e inventário.",
      en: "Java Swing RPG with character classes, turn-based combat and inventory.",
    },
    description: {
      pt: "Jogo RPG completo desenvolvido em Java com interface gráfica Swing: criação de personagem com classes, combate por turnos, inventário e progressão de nível com narrativa imersiva.",
      en: "Complete RPG game built in Java with a Swing GUI: character creation with classes, turn-based combat, inventory and level progression with an immersive narrative.",
    },
    accent: "#84cc16",
    category: "personal",
    status: "completed",
    visibility: "public",
    featured: false,
    order: 7,
    problem: {
      pt: "Projetar um jogo com múltiplos sistemas interdependentes — classes (Guerreiro, Mago, Arqueiro), combate por turnos, inventário e progressão — mantendo o código organizado e extensível.",
      en: "Design a game with multiple interdependent systems — classes (Warrior, Mage, Archer), turn-based combat, inventory and progression — while keeping the code organized and extensible.",
    },
    solution: {
      pt: "Arquitetura orientada a objetos com herança e polimorfismo para as classes de personagem, sistema de combate estratégico por turnos, inventário com itens consumíveis e narrativa com múltiplas escolhas.",
      en: "Object-oriented architecture using inheritance and polymorphism for character classes, strategic turn-based combat system, inventory with consumable items and a branching narrative.",
    },
    learnings: {
      pt: "Aprofundamento em POO (herança, polimorfismo, encapsulamento), construção de interfaces com Swing e design de sistemas de jogo balanceados.",
      en: "Deepened OOP skills (inheritance, polymorphism, encapsulation), building GUIs with Swing and designing balanced game systems.",
    },
    technologies: ["Java", "Swing", "POO"],
    cover: {
      src: "/projects/rpg/criacao.png",
      alt: { pt: "Tela de criação de personagem", en: "Character creation screen" },
    },
    gallery: [
      {
        src: "/projects/rpg/gameplay.png",
        alt: { pt: "Gameplay", en: "Gameplay" },
      },
      {
        src: "/projects/rpg/combate.png",
        alt: { pt: "Combate por turnos", en: "Turn-based combat" },
      },
      {
        src: "/projects/rpg/inventario.png",
        alt: { pt: "Inventário", en: "Inventory" },
      },
    ],
    // Private repository: no link.
  },
];

/** Everything visitors may see, in display order. Drafts never leak. */
export const publicProjects: Project[] = projects
  .filter((project) => project.visibility === "public")
  .sort((a, b) => a.order - b.order);

export const featuredProjects: Project[] = publicProjects
  .filter((project) => project.featured)
  .slice(0, 3);

export function getProject(slug: string): Project | undefined {
  return publicProjects.find((project) => project.slug === slug);
}

/** Wraps around so the last case study links back to the first. */
export function getNextProject(slug: string): Project {
  const index = publicProjects.findIndex((project) => project.slug === slug);
  return publicProjects[(index + 1) % publicProjects.length];
}
