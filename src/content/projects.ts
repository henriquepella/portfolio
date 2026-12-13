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
      pt: "Aplicação full stack de finanças pessoais: contas, lançamentos, orçamentos por categoria e fluxo de caixa mês a mês.",
      en: "Full-stack personal finance app: accounts, transactions, per-category budgets and month-by-month cash flow.",
    },
    description: {
      pt: "Aplicação full-stack de finanças pessoais construída como monorepo (Next.js + NestJS): dashboard com gráficos de fluxo de caixa, lançamentos, orçamentos por categoria, múltiplas contas e exportação, tudo navegável por mês.",
      en: "Full-stack personal finance app built as a monorepo (Next.js + NestJS): cash-flow dashboard with charts, transactions, per-category budgets, multiple accounts and export, all navigable by month.",
    },
    accent: "#10b981",
    year: 2026,
    status: "completed",
    visibility: "public",
    featured: true,
    order: 1,
    problem: {
      pt: "Construir um controle financeiro completo e escalável (dashboard, lançamentos, orçamentos e contas), mantendo a lógica de negócio independente de framework e o código sustentável para evoluir por módulos.",
      en: "Build a complete, scalable finance manager (dashboard, transactions, budgets and accounts) while keeping business logic framework-independent and the codebase maintainable to grow module by module.",
    },
    solution: {
      pt: "Monorepo com Turborepo separando frontend (Next.js 16, React 19, Tailwind) e backend (NestJS, Prisma, SQLite), organizado com Clean Architecture e DDD: camada de domínio isolada, casos de uso como unidades de primeira classe e repositórios com inversão de dependência.",
      en: "Turborepo monorepo splitting the frontend (Next.js 16, React 19, Tailwind) and backend (NestJS, Prisma, SQLite), organized with Clean Architecture and DDD: an isolated domain layer, use cases as first-class units and repositories with dependency inversion.",
    },
    // From the repository README and .github/workflows/ci.yml.
    decisions: {
      pt: [
        "Regra de dependência apontando para dentro (apresentação → aplicação → domínio): a infraestrutura implementa as interfaces que as camadas internas definem.",
        "Exceções de domínio traduzidas em respostas HTTP por um filtro global, que nunca expõe detalhes internos.",
        "TypeScript em modo strict nas duas aplicações, sem any, com regras de lint que usam a checagem de tipos.",
        "Variáveis de ambiente validadas na inicialização, logs estruturados com correlação por requisição e cabeçalhos de segurança.",
      ],
      en: [
        "The dependency rule points inwards (presentation → application → domain): infrastructure implements the interfaces the inner layers define.",
        "Domain exceptions are turned into HTTP responses by a global filter that never leaks internals.",
        "Strict TypeScript in both apps, with no any and type-checked lint rules.",
        "Environment variables validated at startup, structured logs with per-request correlation, and security headers.",
      ],
    },
    results: {
      pt: [
        "CI no GitHub Actions que roda formatação, lint, typecheck, testes unitários, testes e2e e build a cada push",
        "Testes da API com Jest e Supertest",
      ],
      en: [
        "GitHub Actions CI running formatting, lint, typecheck, unit tests, e2e tests and the build on every push",
        "API tests with Jest and Supertest",
      ],
    },
    learnings: {
      pt: "Clean Architecture e DDD na prática, organização de um monorepo com Turborepo, integração front-end/back-end tipada de ponta a ponta e modelagem de um domínio financeiro com contas, categorias e orçamentos.",
      en: "Clean Architecture and DDD in practice, structuring a Turborepo monorepo, end-to-end typed front-end/back-end integration and modeling a financial domain with accounts, categories and budgets.",
    },
    nextSteps: {
      pt: [
        "Trocar o SQLite por PostgreSQL antes de publicar: o schema e as migrações ainda são de SQLite, e o perfil Docker já sobe um PostgreSQL.",
      ],
      en: [
        "Move from SQLite to PostgreSQL before deploying: the schema and migrations are still SQLite, and the Docker profile already starts a PostgreSQL.",
      ],
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "Prisma",
      "SQLite",
      "Jest",
      "GitHub Actions",
      "Turborepo",
    ],
    cover: {
      src: "/projects/fluxo/cover.jpg",
      alt: {
        pt: "Dashboard do Fluxo no tema escuro com receitas, despesas e saldo do mês e o gráfico dos últimos seis meses",
        en: "Fluxo dashboard in dark theme with the month's income, expenses and balance and a six-month chart",
      },
    },
    // Recorded from a local production build with a fictitious demo user and
    // generated data; no real account or person appears.
    video: {
      src: "/projects/fluxo/demo.mp4",
      poster: "/projects/fluxo/demo-poster.webp",
      width: 1440,
      height: 810,
      duration: 70,
      description: {
        pt: "O Fluxo em uso, com dados fictícios: o dashboard de dezembro e os valores de cada mês no gráfico, a troca para novembro, a categoria Alimentação levando aos lançamentos filtrados, a busca, o cadastro de uma despesa de R$ 182,40, o orçamento de Alimentação já atualizado, o saldo das contas e o tema claro.",
        en: "Fluxo in use, with fictitious data: the December dashboard and each month's values on the chart, switching to November, the Alimentação (food) category opening its filtered transactions, search, adding an R$ 182.40 expense, the Alimentação budget already updated, the account balances and the light theme.",
      },
    },
    gallery: [
      {
        src: "/projects/fluxo/transactions.webp",
        alt: {
          pt: "Lista de lançamentos do mês com filtros por tipo, categoria e conta",
          en: "The month's transactions with filters by type, category and account",
        },
        caption: {
          pt: "Lançamentos com busca, filtros e exportação em CSV",
          en: "Transactions with search, filters and CSV export",
        },
      },
      {
        src: "/projects/fluxo/new-transaction.webp",
        alt: {
          pt: "Formulário de novo lançamento com tipo, descrição, valor, data, conta e categoria",
          en: "New transaction form with type, description, amount, date, account and category",
        },
        caption: {
          pt: "Novo lançamento em um modal, sem sair da lista",
          en: "A new transaction in a modal, without leaving the list",
        },
      },
      {
        src: "/projects/fluxo/budgets.webp",
        alt: {
          pt: "Orçamentos por categoria com o valor gasto e o limite de cada uma",
          en: "Per-category budgets showing the amount spent against each limit",
        },
        caption: {
          pt: "Orçamentos mensais por categoria; o que passa do limite fica em vermelho",
          en: "Monthly per-category budgets; overspending shows in red",
        },
      },
      {
        src: "/projects/fluxo/accounts.webp",
        alt: {
          pt: "Contas com saldo: carteira, conta corrente, poupança, cartão de crédito e investimento",
          en: "Accounts with balances: wallet, checking, savings, credit card and investment",
        },
        caption: {
          pt: "Várias contas, cada uma com o próprio saldo",
          en: "Several accounts, each with its own balance",
        },
      },
      {
        src: "/projects/fluxo/dashboard-light.webp",
        alt: {
          pt: "Página inteira do dashboard no tema claro, com orçamentos, despesas por categoria e lançamentos recentes",
          en: "The whole dashboard page in light theme, with budgets, spending by category and recent transactions",
        },
        caption: {
          pt: "Dashboard completo no tema claro",
          en: "The full dashboard in light theme",
        },
      },
      {
        src: "/projects/fluxo/mobile-dashboard.webp",
        alt: {
          pt: "Dashboard do Fluxo na tela de um celular",
          en: "Fluxo dashboard on a phone screen",
        },
        caption: { pt: "Layout responsivo no celular", en: "Responsive layout on a phone" },
      },
    ],
    // Renamed on GitHub from controle-financeiro; this is the canonical URL.
    repositoryUrl: "https://github.com/henriquepella/fluxo",
  },
  {
    slug: "demandatrack",
    title: { pt: "DemandaTrack", en: "DemandaTrack" },
    summary: {
      pt: "Sistema web, feito em equipe, para registrar e acompanhar demandas de desenvolvimento, com comentários, histórico e permissões por perfil.",
      en: "Team-built web system for logging and tracking development requests, with comments, history and role-based permissions.",
    },
    description: {
      pt: "Sistema web de acompanhamento de demandas de desenvolvimento, criado em equipe no Projeto Integrador II da PUC-Campinas, com Node.js, TypeScript, Express, SQL, HTML, CSS e JavaScript.",
      en: "Web system for tracking development requests, built as a team for Integrative Project II at PUC-Campinas, with Node.js, TypeScript, Express, SQL, HTML, CSS and JavaScript.",
    },
    accent: "#3b82f6",
    year: 2026,
    // Aug–Dec 2026 per the résumé: still running at the time of writing.
    status: "in-progress",
    visibility: "public",
    featured: false,
    order: 4,
    context: {
      pt: "Projeto Integrador II, Engenharia de Software na PUC-Campinas, de agosto a dezembro de 2026. Trabalho em equipe organizado em branches, pull requests e GitHub Projects.",
      en: "Integrative Project II, Software Engineering at PUC-Campinas, August to December 2026. Teamwork organized through branches, pull requests and GitHub Projects.",
    },
    contribution: {
      description: {
        pt: "Desenvolvi as rotas de detalhes, comentários e edição de demandas (GET e PATCH /demandas/:id), com permissões por perfil, regras de status e histórico automático no Oracle. Também implementei a validação de prazo com uma API externa de feriados e contribuí nas telas de login e cadastro.",
        en: "I built the routes for request details, comments and editing (GET and PATCH /demandas/:id), with role-based permissions, status rules and automatic history in Oracle. I also implemented deadline validation using an external holidays API and contributed to the login and sign-up screens.",
      },
      links: [
        {
          href: "https://github.com/Nathan-Kenzo/PI-II-Time2/pull/69",
          label: { pt: "PR #69: detalhes e comentários", en: "PR #69: request details and comments" },
        },
        {
          href: "https://github.com/Nathan-Kenzo/PI-II-Time2/pull/76",
          label: { pt: "PR #76: edição e histórico no Oracle", en: "PR #76: request editing and history in Oracle" },
        },
        {
          href: "https://github.com/Nathan-Kenzo/PI-II-Time2/pull/57",
          label: { pt: "PR #57: tela de cadastro", en: "PR #57: sign-up screen" },
        },
        {
          href: "https://github.com/Nathan-Kenzo/PI-II-Time2/pull/58",
          label: { pt: "PR #58: ajustes nas telas de login e cadastro", en: "PR #58: login and sign-up screen updates" },
        },
      ],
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
    slug: "geoespacial",
    title: {
      pt: "Plataforma de Análise Geoespacial e Geoestatística",
      en: "Geospatial and Geostatistical Analysis Platform",
    },
    summary: {
      pt: "Plataforma em Python que processa dados georreferenciados, aplica estatística espacial e interpolação e gera mais de 50 visualizações e relatórios técnicos em PDF.",
      en: "Python platform that processes georeferenced data, applies spatial statistics and interpolation, and produces 50+ visualizations and technical PDF reports.",
    },
    description: {
      pt: "Solução para processamento, análise estatística espacial, interpolação geográfica, visualização de dados e geração automatizada de relatórios técnicos. O usuário envia uma planilha de pontos georreferenciados (Excel ou CSV) e confirma as colunas; o sistema valida a base, calcula a estatística espacial, interpola superfícies, compara os métodos por validação cruzada e gera mais de 50 visualizações analíticas e um relatório técnico em PDF.",
      en: "A solution for processing, spatial statistical analysis, geographic interpolation, data visualization and automated technical reporting. The user uploads a spreadsheet of georeferenced points (Excel or CSV) and confirms the columns; the system validates the dataset, computes the spatial statistics, interpolates surfaces, compares the methods by cross-validation and produces 50+ analytical visualizations and a technical PDF report.",
    },
    accent: "#8b5cf6",
    year: 2025,
    status: "completed",
    visibility: "public",
    featured: true,
    order: 2,
    role: {
      pt: "Desenvolvi o sistema em trabalho remoto: importação e validação dos dados, motor de análise, API e geração dos relatórios.",
      en: "I built the system, working remotely: data import and validation, the analysis engine, the API and report generation.",
    },
    problem: {
      pt: "Transformar bases de pontos georreferenciados com várias variáveis em diagnósticos espaciais confiáveis, com estatística espacial e resultados reproduzíveis em relatório técnico.",
      en: "Turn datasets of georeferenced points with many variables into reliable spatial diagnostics, using spatial statistics and delivering reproducible results as a technical report.",
    },
    solution: {
      pt: "Pipeline em Python com pandas, NumPy e SciPy: análise exploratória espacial (ESDA), autocorrelação global e local (I de Moran e LISA, com esda e libpysal), interpolação por IDW e por krigagem ordinária, com deriva externa e cokrigagem (PyKrige), regressão geograficamente ponderada (GWR), conversão de sistemas de coordenadas com pyproj e visualizações e relatórios PDF gerados automaticamente com Matplotlib e ReportLab.",
      en: "A Python pipeline with pandas, NumPy and SciPy: exploratory spatial data analysis (ESDA), global and local autocorrelation (Moran's I and LISA, with esda and libpysal), interpolation by IDW and by ordinary kriging, kriging with external drift and cokriging (PyKrige), geographically weighted regression (GWR), coordinate system conversion with pyproj, and visualizations and PDF reports generated automatically with Matplotlib and ReportLab.",
    },
    architecture: {
      pt: "Front-end em Next.js com TypeScript, API em FastAPI e um motor científico em Python (NumPy, SciPy, pandas, esda, libpysal, PyKrige, mgwr, pyproj e Matplotlib). O relatório em PDF é montado com ReportLab. Localmente roda com SQLite; com Docker Compose sobe PostgreSQL/PostGIS, Redis e um worker Celery para as análises.",
      en: "A Next.js and TypeScript front end, a FastAPI API and a scientific engine in Python (NumPy, SciPy, pandas, esda, libpysal, PyKrige, mgwr, pyproj and Matplotlib). The PDF report is built with ReportLab. Locally it runs on SQLite; Docker Compose brings up PostgreSQL/PostGIS, Redis and a Celery worker for the analyses.",
    },
    decisions: {
      pt: [
        "Motor de análise genérico: não depende de nomes fixos de colunas e adapta as análises ao que cada base permite.",
        "O método de interpolação final é escolhido por validação cruzada (RMSE, MAE e R²), não fixado de antemão.",
      ],
      en: [
        "A generic analysis engine: it does not rely on fixed column names and adapts the analyses to what each dataset allows.",
        "The final interpolation method is chosen by cross-validation (RMSE, MAE and R²), not fixed in advance.",
      ],
    },
    results: {
      pt: [
        "Mais de 50 visualizações analíticas e um relatório técnico em PDF gerados automaticamente a partir de uma planilha",
        "Testes com pytest para detecção de colunas, validação, cada módulo de análise, o pipeline completo até o PDF e o ciclo de vida da API",
      ],
      en: [
        "50+ analytical visualizations and a technical PDF report generated automatically from one spreadsheet",
        "pytest tests for column detection, validation, each analysis module, the full pipeline up to the PDF and the API lifecycle",
      ],
    },
    learnings: {
      pt: "Estatística espacial aplicada, interpolação geográfica, automação de relatórios e a prática de um projeto real: prazos, comunicação com cliente e entrega remota.",
      en: "Applied spatial statistics, geographic interpolation, report automation and the practice of a real project: deadlines, client communication and remote delivery.",
    },
    technologies: [
      "Python",
      "Pandas",
      "PyKrige",
      "PySAL",
      "FastAPI",
      "NumPy",
      "SciPy",
      "mgwr",
      "Matplotlib",
      "ReportLab",
      "Next.js",
      "TypeScript",
      "Docker",
    ],
    // Captures of the web app running on its synthetic demo dataset (fixed
    // seed, local grid), never client data: `synthetic` labels each one.
    cover: {
      src: "/projects/geoespacial/cover.jpg",
      synthetic: true,
      alt: {
        pt: "Painel de resultados da análise geoestatística no tema escuro, com número de pontos, I de Moran e o melhor método de interpolação",
        en: "Geostatistical analysis results panel in dark theme, with point count, Moran's I and the best interpolation method",
      },
    },
    gallery: [
      {
        src: "/projects/geoespacial/column-mapping.webp",
        synthetic: true,
        alt: {
          pt: "Assistente de importação confirmando as colunas de coordenadas, o sistema de referência e as variáveis a analisar",
          en: "Import wizard confirming the coordinate columns, the reference system and the variables to analyze",
        },
        caption: {
          pt: "Colunas detectadas na planilha, para o usuário confirmar",
          en: "Columns detected in the spreadsheet, for the user to confirm",
        },
      },
      {
        src: "/projects/geoespacial/data-diagnostics.webp",
        synthetic: true,
        alt: {
          pt: "Diagnóstico da base: registros, duplicidades, pontos coincidentes, coordenadas inválidas e valores ausentes",
          en: "Dataset diagnostics: records, duplicates, coincident points, invalid coordinates and missing values",
        },
        caption: {
          pt: "Diagnóstico da base de demonstração antes da análise",
          en: "Diagnostics of the demo dataset before the analysis",
        },
      },
      {
        src: "/projects/geoespacial/analysis-pipeline.webp",
        synthetic: true,
        alt: {
          pt: "Tela para executar a análise completa, com a lista das etapas que serão calculadas",
          en: "Screen to run the full analysis, listing the steps that will be computed",
        },
        caption: {
          pt: "Análise completa em sequência: estatística descritiva, ESDA, Moran, IDW, krigagem, GWR e comparação de métodos",
          en: "The full analysis in sequence: descriptive statistics, ESDA, Moran, IDW, kriging, GWR and method comparison",
        },
      },
      {
        src: "/projects/geoespacial/kriging-maps.webp",
        synthetic: true,
        alt: {
          pt: "Resultados da krigagem: métricas de validação, variograma experimental com modelos ajustados e mapa interpolado",
          en: "Kriging results: validation metrics, experimental variogram with fitted models and interpolated map",
        },
        caption: {
          pt: "Krigagem ordinária: variograma e superfície estimada",
          en: "Ordinary kriging: variogram and estimated surface",
        },
      },
      {
        src: "/projects/geoespacial/moran-scatter.webp",
        synthetic: true,
        alt: {
          pt: "Resumo do diagrama de dispersão de Moran por variável, com os gráficos de dispersão",
          en: "Moran scatter plot summary per variable, with the scatter charts",
        },
        caption: {
          pt: "Autocorrelação espacial global (I de Moran) por variável",
          en: "Global spatial autocorrelation (Moran's I) per variable",
        },
      },
      {
        src: "/projects/geoespacial/method-comparison.webp",
        synthetic: true,
        alt: {
          pt: "Comparação dos métodos de interpolação por validação cruzada, com o método vencedor e o ranking por RMSE",
          en: "Cross-validated comparison of interpolation methods, with the winning method and the RMSE ranking",
        },
        caption: {
          pt: "Método escolhido pela validação cruzada (RMSE, MAE e R²)",
          en: "Method chosen by cross-validation (RMSE, MAE and R²)",
        },
      },
      {
        src: "/projects/geoespacial/external-drift-kriging-map.webp",
        synthetic: true,
        alt: {
          pt: "Mapa da estimativa final por krigagem com deriva externa para uma das variáveis analisadas",
          en: "Final estimate map from kriging with external drift for one of the analyzed variables",
        },
        caption: {
          pt: "Mapa final gerado: krigagem com deriva externa",
          en: "Generated final map: kriging with external drift",
        },
      },
      {
        src: "/projects/geoespacial/lisa-map.webp",
        synthetic: true,
        alt: {
          pt: "Mapa LISA (Moran local) com agrupamentos Alto-Alto e Baixo-Baixo e pontos sem significância",
          en: "LISA (local Moran) map with High-High and Low-Low clusters and non-significant points",
        },
        caption: { pt: "Agrupamentos locais (LISA)", en: "Local clusters (LISA)" },
      },
      {
        src: "/projects/geoespacial/generated-report.webp",
        synthetic: true,
        alt: {
          pt: "Páginas do relatório técnico em PDF: capa, sumário, estatística descritiva e diagrama de Moran",
          en: "Technical PDF report pages: cover, contents, descriptive statistics and Moran scatter plot",
        },
        caption: {
          pt: "Relatório técnico em PDF gerado automaticamente",
          en: "Automatically generated technical PDF report",
        },
      },
    ],
    // No repository link for now: the repository stays unlinked until its
    // public exposure has been reviewed.
  },
  {
    slug: "fut360",
    title: { pt: "Fut360", en: "Fut360" },
    summary: {
      pt: "Gestão de clube de futebol que reúne atletas, desempenho em treinos, calendário de jogos e finanças.",
      en: "Football club management that brings together athletes, training performance, the match calendar and finances.",
    },
    description: {
      pt: "Sistema web de gestão de um clube de futebol, desenvolvido em equipe no Projeto Integrador da PUC-Campinas: atletas, desempenho em treinos, calendário de eventos, finanças e relatórios em PDF.",
      en: "A web system for managing a football club, built as a team for the Integrative Project at PUC-Campinas: athletes, training performance, the event calendar, finances and PDF reports.",
    },
    accent: "#f59e0b",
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
      pt: "Centralizar a gestão de um clube de futebol (atletas, jogos, finanças e relatórios), que antes era feita de forma manual e descentralizada, garantindo consistência dos dados entre os módulos.",
      en: "Centralize the management of a football club (athletes, matches, finances and reports), previously handled manually and in silos, while keeping data consistent across modules.",
    },
    solution: {
      pt: "Aplicação web em Java 21 com Spring Boot: páginas em Thymeleaf com JavaScript, persistência em MySQL com Spring Data JPA e módulos de dashboard, atletas e desempenho em treinos, calendário de eventos, financeiro e relatórios exportados em PDF com iText.",
      en: "A Java 21 web application with Spring Boot: Thymeleaf pages with JavaScript, MySQL persistence through Spring Data JPA, and modules for the dashboard, athletes and training performance, the event calendar, finances and reports exported to PDF with iText.",
    },
    learnings: {
      pt: "Modelagem relacional, arquitetura em camadas com Spring Boot (controllers, services e repositories com JPA) e trabalho em equipe com branches de funcionalidade e merges em um projeto de ciclo completo.",
      en: "Relational modeling, a layered Spring Boot architecture (controllers, services and JPA repositories) and teamwork with feature branches and merges on a full-cycle project.",
    },
    contribution: {
      description: {
        pt: "Implementei relatórios de gestão esportiva com filtros por data e categoria e geração de PDF em Java e Spring Boot. Integrei as consultas ao banco de dados e desenvolvi a tela de relatórios para consultar e exportar os resultados.",
        en: "I implemented sports management reports with date and category filters and PDF generation using Java and Spring Boot. I integrated the database queries and built the reporting screen for viewing and exporting the results.",
      },
    },
    technologies: ["Java 21", "Spring Boot", "Spring Data JPA", "Thymeleaf", "MySQL", "iText", "JavaScript", "Maven"],
    // A classmate's name and avatar were painted out of the header of every
    // capture (docs/IMAGE_AUDIT_REPORT.md).
    cover: {
      src: "/projects/fut360/cover.jpg",
      alt: {
        pt: "Dashboard do Fut360 com saldo em caixa, folha salarial, próximos eventos e desempenho recente no treino",
        en: "Fut360 dashboard with cash balance, payroll, upcoming events and recent training performance",
      },
    },
    gallery: [
      {
        src: "/projects/fut360/athletes.webp",
        alt: {
          pt: "Gestão de atletas: elenco em cards com posição e categoria, busca e filtros",
          en: "Athlete management: squad cards with position and category, search and filters",
        },
        caption: {
          pt: "Elenco com busca e filtros por categoria e posição",
          en: "The squad, with search and filters by category and position",
        },
      },
      {
        src: "/projects/fut360/athlete-performance.webp",
        alt: {
          pt: "Ficha do atleta na aba Desempenho, com notas tática, técnica e física e estatísticas do último treino",
          en: "Athlete profile on the Performance tab, with tactical, technical and physical ratings and last-training stats",
        },
        caption: {
          pt: "Desempenho do atleta no último treino",
          en: "An athlete's performance in the last training session",
        },
      },
      {
        src: "/projects/fut360/calendar.webp",
        alt: {
          pt: "Calendário mensal de eventos com jogos, treinos e reuniões",
          en: "Monthly event calendar with matches, training sessions and meetings",
        },
        caption: {
          pt: "Calendário de jogos, treinos e reuniões",
          en: "Calendar of matches, training sessions and meetings",
        },
      },
      {
        src: "/projects/fut360/finances.webp",
        alt: {
          pt: "Gestão financeira com receitas, despesas, balanço e histórico de transações",
          en: "Financial management with income, expenses, balance and transaction history",
        },
        caption: {
          pt: "Fluxo de caixa e histórico de transações",
          en: "Cash flow and transaction history",
        },
      },
    ],
    // Repository (Kouqui/SI-PI4-2025-T101-G03) is private: public visitors
    // get a 404, so no link is shown.
  },
  {
    slug: "registro-riscos",
    title: { pt: "Registro de Riscos", en: "Risk Reporter" },
    summary: {
      pt: "App Android em Kotlin para registrar riscos urbanos com foto e localização e acompanhar o status de cada ocorrência.",
      en: "Kotlin Android app for reporting urban risks with photo and location and tracking each report's status.",
    },
    description: {
      pt: "Aplicativo Android nativo em Kotlin para reporte de riscos urbanos com localização, desenvolvido em equipe como Projeto Integrador na PUC Campinas. O usuário registra ocorrências com tipo, descrição, foto e localização e acompanha o status de cada uma no histórico.",
      en: "Native Android app built in Kotlin for reporting urban risks with location, developed as a team Integrative Project at PUC Campinas. Users register occurrences with type, description, photo and location, and track each report's status in the history.",
    },
    accent: "#f43f5e",
    year: 2025,
    status: "completed",
    visibility: "public",
    featured: false,
    order: 7,
    context: {
      pt: "Projeto Integrador em equipe, Engenharia de Software na PUC-Campinas.",
      en: "Team Integrative Project, Software Engineering at PUC-Campinas.",
    },
    contribution: {
      description: {
        pt: "Desenvolvi a tela de login em Kotlin com Firebase Authentication (layout e Activity) e passei o usuário autenticado para a tela de registro de risco.",
        en: "I built the Kotlin login screen with Firebase Authentication (layout and Activity) and passed the signed-in user on to the risk report screen.",
      },
      links: [
        {
          href: "https://github.com/GuilhermePFA/ProjetoIntegrador_3_2025/commits?author=henriquepella",
          label: { pt: "Meus commits no repositório da equipe", en: "My commits in the team repository" },
        },
      ],
    },
    problem: {
      pt: "Permitir que qualquer pessoa reporte riscos de forma rápida, com foto, localização e descrição, mantendo os dados sincronizados em tempo real entre os usuários e o status de cada ocorrência sempre atualizado.",
      en: "Let anyone report risks quickly, with photo, location and description, while keeping data synchronized in real time across users and each report's status always up to date.",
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
      src: "/projects/registro-riscos/cover.jpg",
      alt: {
        pt: "Quatro telas do aplicativo: login, registro de risco, histórico e detalhes de uma ocorrência",
        en: "Four app screens: login, risk report, history and report details",
      },
    },
    gallery: [
      {
        src: "/projects/registro-riscos/risk-report.webp",
        alt: {
          pt: "Tela de registro de risco preenchida com tipo, localização, descrição e botão de foto",
          en: "Risk report screen filled in with type, location, description and a photo button",
        },
        caption: {
          pt: "Registro de um risco com localização e foto",
          en: "Reporting a risk with location and photo",
        },
      },
      {
        src: "/projects/registro-riscos/history.webp",
        alt: {
          pt: "Histórico de ocorrências com identificador, data e status",
          en: "Report history with ID, date and status",
        },
        caption: {
          pt: "Histórico com o status de cada ocorrência",
          en: "History with each report's status",
        },
      },
      {
        src: "/projects/registro-riscos/risk-details.webp",
        alt: {
          pt: "Detalhes de uma ocorrência: tipo, descrição, status, data e coordenadas",
          en: "Report details: type, description, status, date and coordinates",
        },
        caption: { pt: "Detalhes de uma ocorrência", en: "Details of one report" },
      },
    ],
    repositoryUrl: "https://github.com/GuilhermePFA/ProjetoIntegrador_3_2025",
  },
  {
    slug: "biblioteca-java",
    title: { pt: "Sistema de Biblioteca", en: "Library System" },
    summary: {
      pt: "Gestão de acervo e empréstimos em Java 17 e MySQL. O modelo de domínio, a conexão JDBC e o banco estão prontos.",
      en: "Catalog and loan management in Java 17 and MySQL. The domain model, the JDBC connection and the database are done.",
    },
    description: {
      pt: "Sistema de gerenciamento de biblioteca em Java 17, em desenvolvimento. Já tem o modelo de domínio, a conexão com o MySQL via JDBC puro e os scripts do banco. Os DAOs, os serviços e o menu de console são as próximas etapas.",
      en: "A library management system in Java 17, under development. It already has the domain model, the MySQL connection through plain JDBC and the database scripts. The DAOs, the services and the console menu come next.",
    },
    accent: "#06b6d4",
    year: 2026,
    status: "in-progress",
    visibility: "public",
    featured: false,
    order: 6,
    problem: {
      pt: "Construir um sistema completo e seguro sem framework, modelando um domínio real (funcionários, membros, acervo e empréstimos) e falando direto com o banco via JDBC, com regras de negócio e controle de acesso por perfil.",
      en: "Build a complete, secure system without a framework, modeling a real domain (staff, members, catalog and loans) and talking directly to the database via JDBC, with business rules and role-based access control.",
    },
    solution: {
      pt: "Arquitetura em camadas planejada como MVC + DAO e entregue camada por camada. A primeira está pronta: modelo de domínio com herança e polimorfismo (Pessoa → Funcionário → perfis; Membro), regras de prazo e multa por atraso em Emprestimo.java, conexão JDBC com configuração externa e o banco MySQL em schema.sql, com dados de exemplo em seed.sql.",
      en: "A layered architecture planned as MVC + DAO and delivered one layer at a time. The first one is done: a domain model with inheritance and polymorphism (Pessoa → Funcionário → roles; Membro), due-date and late-fee rules in Emprestimo.java, a JDBC connection with external configuration and the MySQL database in schema.sql, with sample data in seed.sql.",
    },
    learnings: {
      pt: "POO aplicada (encapsulamento, herança, polimorfismo e abstração), modelagem relacional com schema e seed em SQL, conexão com JDBC puro e build com Maven.",
      en: "Applied OOP (encapsulation, inheritance, polymorphism and abstraction), relational modeling with SQL schema and seed scripts, a plain JDBC connection and Maven builds.",
    },
    nextSteps: {
      pt: [
        "DAOs com JDBC e PreparedStatement, contra SQL Injection",
        "Camada de serviços com as regras de negócio, testada com JUnit 5",
        "Senhas com hash BCrypt",
        "Menus de console e o ponto de entrada da aplicação",
      ],
      en: [
        "DAOs with JDBC and PreparedStatement, guarding against SQL injection",
        "A service layer with the business rules, tested with JUnit 5",
        "BCrypt password hashing",
        "Console menus and the application entry point",
      ],
    },
    technologies: ["Java 17", "JDBC", "MySQL", "Maven"],
    cover: {
      src: "/projects/biblioteca/cover.jpg",
      alt: {
        pt: "Saída do JShell executando as classes do modelo: permissões por perfil, multa por atraso e regra de disponibilidade do acervo",
        en: "JShell output running the model classes: role permissions, late fee and the catalog availability rule",
      },
    },
    gallery: [
      {
        src: "/projects/biblioteca/class-diagram.webp",
        alt: {
          pt: "Diagrama de classes do pacote com.biblioteca.model: Pessoa, Funcionario e perfis, Membro, Livro e Emprestimo",
          en: "Class diagram of the com.biblioteca.model package: Pessoa, Funcionario and roles, Membro, Livro and Emprestimo",
        },
        caption: {
          pt: "Diagrama de classes: herança de Pessoa e Funcionario",
          en: "Class diagram: the Pessoa and Funcionario hierarchy",
        },
      },
      {
        src: "/projects/biblioteca/database-model.webp",
        alt: {
          pt: "Modelo do banco MySQL com as tabelas livros, membros, funcionarios e emprestimos",
          en: "MySQL database model with the livros, membros, funcionarios and emprestimos tables",
        },
        caption: { pt: "Modelo relacional do schema.sql", en: "Relational model from schema.sql" },
      },
      {
        src: "/projects/biblioteca/catalog-and-loans.webp",
        alt: {
          pt: "Consultas SQL no terminal listando o acervo e os empréstimos carregados pelo seed",
          en: "SQL queries in the terminal listing the catalog and the loans loaded by the seed",
        },
        caption: {
          pt: "Banco carregado com schema.sql e seed.sql",
          en: "Database loaded from schema.sql and seed.sql",
        },
      },
      {
        src: "/projects/biblioteca/loan-and-fine-code.webp",
        alt: {
          pt: "Código da classe Emprestimo com os métodos de dias de atraso, multa e status efetivo",
          en: "Emprestimo class code with the late-days, fine and effective-status methods",
        },
        caption: {
          pt: "Regras de atraso e multa em Emprestimo.java",
          en: "Late and fine rules in Emprestimo.java",
        },
      },
    ],
    repositoryUrl: "https://github.com/henriquepella/Biblioteca-java",
  },
  {
    // Replaces RPG Adventure. Every fact below comes from the repository's
    // README (github.com/henriquepella/aurora-assistente, 2026).
    slug: "aurora-assistente",
    title: { pt: "Assistente Aurora", en: "Aurora Assistant" },
    summary: {
      pt: "Assistente que encaminha cada pergunta a um agente especializado e responde só com base em documentos, mostrando as fontes usadas.",
      en: "Assistant that routes each question to a specialized agent and answers only from documents, showing the sources it used.",
    },
    description: {
      pt: "Aplicação web em que um orquestrador identifica o domínio de cada pergunta e a encaminha para um de três agentes, Financeiro, Informações Internas ou Ouvidoria. As respostas vêm somente das bases de conhecimento e mostram o domínio usado e as fontes consultadas. Todas as bases são sintéticas e descrevem uma empresa fictícia.",
      en: "A web app where an orchestrator identifies the domain of each question and routes it to one of three agents, Financial, Internal Information or Ombudsman. Answers come only from the knowledge bases and show the domain used and the sources consulted. Every base is synthetic and describes a fictional company.",
    },
    accent: "#84cc16",
    year: 2026,
    status: "completed",
    visibility: "public",
    featured: true,
    order: 3,
    problem: {
      pt: "Em uma empresa, as dúvidas dos colaboradores se espalham por planilhas financeiras, políticas internas e registros de ouvidoria. Um chatbot genérico mistura essas fontes e pode inventar números, regras ou protocolos.",
      en: "In a company, employees' questions are spread across financial spreadsheets, internal policies and ombudsman records. A generic chatbot mixes those sources and can make up numbers, rules or case numbers.",
    },
    solution: {
      pt: "Um orquestrador híbrido classifica a pergunta por regras com pesos (um modelo de linguagem opcional só desempata) e a entrega ao agente do domínio. Cada agente consulta apenas a própria base: busca BM25 escrita em Python puro, valores financeiros calculados de forma determinística com Decimal a partir dos CSVs e uma validação que exige que citações e valores existam nas fontes. Funciona sem chave de API; com uma, usa o SDK da Anthropic ou uma API compatível com OpenAI.",
      en: "A hybrid orchestrator classifies the question with weighted rules (an optional language model only breaks ties) and hands it to the domain's agent. Each agent searches only its own base: BM25 search written in plain Python, financial values computed deterministically with Decimal from the CSVs, and a check that every citation and value exists in the sources. It works without an API key; with one, it uses the Anthropic SDK or an OpenAI-compatible API.",
    },
    features: {
      pt: [
        "Escolha do agente ou encaminhamento automático, com o domínio e a confiança visíveis",
        "Fontes consultadas em cada resposta",
        "Perguntas sugeridas geradas das bases e conversa guiada que pede só os dados que faltam",
        "Pedido de esclarecimento em perguntas ambíguas",
        "Recusa de pedidos de credenciais ou dados pessoais",
        "Registro das interações com mascaramento de dados pessoais",
      ],
      en: [
        "Pick an agent or let the orchestrator route, with the domain and confidence shown",
        "The sources consulted, on every answer",
        "Suggested questions generated from the bases, and a guided conversation that asks only for missing details",
        "A clarification request when a question is ambiguous",
        "Refusal of requests for credentials or personal data",
        "Interaction logs with personal data masked",
      ],
    },
    challenges: {
      pt: [
        "Sem Docker na máquina de desenvolvimento: um workflow do GitHub Actions segue o README, sobe o container e roda os testes dentro dele.",
        "A busca devolvia trechos sem relação com a pergunta: a cobertura de termos passou a ser ponderada por IDF.",
        "A avaliação com um modelo real não foi concluída, porque a API recusou a chamada por falta de crédito. Os resultados publicados são do modo sem modelo.",
      ],
      en: [
        "No Docker on the development machine: a GitHub Actions workflow follows the README, starts the container and runs the tests inside it.",
        "Search returned passages unrelated to the question: term coverage is now weighted by IDF.",
        "Evaluation with a real model was not completed, because the API refused the call for lack of credit. The published results are from the no-model mode.",
      ],
    },
    results: {
      pt: [
        "Roteamento 32/32 no conjunto de avaliação, que também serviu para ajustar regras; no conjunto de validação separado, nunca usado para ajuste, 11/15 no roteamento e 9/14 na recuperação",
        "141 testes automatizados com pytest, sem rede e sem API paga",
        "Execução com Docker Compose verificada no CI a cada push",
      ],
      en: [
        "Routing 32/32 on the evaluation set, which was also used to tune rules; on the separate validation set, never used for tuning, 11/15 for routing and 9/14 for retrieval",
        "141 automated pytest tests, with no network and no paid API",
        "Docker Compose run verified in CI on every push",
      ],
    },
    learnings: {
      pt: "Montar o conjunto de avaliação antes de ajustar pesos, separando casos de ajuste e de teste, e configurar o CI com Docker desde o primeiro dia. O desenvolvimento foi assistido por IA e está registrado no repositório (AGENTS.md e diário de desenvolvimento).",
      en: "Build the evaluation set before tuning weights, keeping tuning and test cases apart, and set up CI with Docker on day one. Development was AI-assisted and is logged in the repository (AGENTS.md and a development diary).",
    },
    nextSteps: {
      pt: [
        "Memória de conversa entre perguntas",
        "Busca por significado (embeddings) como opção à BM25",
        "Avaliação com um modelo de linguagem ativo",
        "Autenticação e limite de requisições antes de qualquer exposição pública",
      ],
      en: [
        "Conversation memory across questions",
        "Meaning-based search (embeddings) as an option next to BM25",
        "Evaluation with a live language model",
        "Authentication and rate limiting before any public exposure",
      ],
    },
    technologies: [
      "Python",
      "FastAPI",
      "Pydantic",
      "BM25",
      "pytest",
      "Docker",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    cover: {
      src: "/projects/aurora/cover.jpg",
      alt: {
        pt: "Assistente Aurora encaminhando uma pergunta sobre receitas ao Agente Financeiro, com a resposta, o critério do cálculo e as fontes",
        en: "Aurora assistant routing a revenue question to the Financial Agent, with the answer, the calculation criteria and the sources",
      },
    },
    gallery: [
      {
        src: "/projects/aurora/agent-selection.webp",
        alt: {
          pt: "Tela inicial com a escolha entre os agentes Financeiro, Informações Internas e Ouvidoria",
          en: "Home screen with the choice between the Financial, Internal Information and Ombudsman agents",
        },
        caption: {
          pt: "Escolha do agente, ou pergunta livre para a Aurora encaminhar",
          en: "Pick an agent, or ask freely and let Aurora route it",
        },
      },
      {
        src: "/projects/aurora/guided-questions.webp",
        alt: {
          pt: "Agente Financeiro com o menu de perguntas sugeridas e os dados que cada uma pede",
          en: "Financial Agent with the menu of suggested questions and the details each one asks for",
        },
        caption: {
          pt: "Perguntas sugeridas, geradas a partir das bases",
          en: "Suggested questions, generated from the knowledge bases",
        },
      },
      {
        src: "/projects/aurora/financial-agent-sources.webp",
        alt: {
          pt: "Resposta do Agente Financeiro com as fontes abertas: o CSV de lançamentos e o JSON de regras",
          en: "Financial Agent answer with the sources open: the transactions CSV and the rules JSON",
        },
        caption: {
          pt: "Valores calculados direto dos CSVs, com as fontes abertas",
          en: "Values computed straight from the CSVs, with the sources open",
        },
      },
      {
        src: "/projects/aurora/internal-information-agent.webp",
        alt: {
          pt: "Agente de Informações Internas respondendo com trechos citados das políticas e do FAQ",
          en: "Internal Information Agent answering with quoted excerpts from the policies and the FAQ",
        },
        caption: {
          pt: "Respostas que citam os documentos de política",
          en: "Answers that cite the policy documents",
        },
      },
      {
        src: "/projects/aurora/ombudsman-agent.webp",
        alt: {
          pt: "Agente de Ouvidoria explicando que não registra manifestações e indicando os canais de abertura",
          en: "Ombudsman Agent explaining that it does not file complaints and pointing to the channels for opening one",
        },
        caption: {
          pt: "Ouvidoria: diz claramente o que não pode fazer",
          en: "Ombudsman: says plainly what it cannot do",
        },
      },
      {
        src: "/projects/aurora/sensitive-request-refusal.webp",
        alt: {
          pt: "Pedido da senha do administrador recusado com base na política de segurança",
          en: "A request for the admin password, refused on the basis of the security policy",
        },
        caption: {
          pt: "Recusa de pedidos de credenciais ou dados pessoais",
          en: "Refusing requests for credentials or personal data",
        },
      },
      {
        src: "/projects/aurora/mobile-clarification.webp",
        alt: {
          pt: "Versão para celular: o Agente Financeiro pede mais detalhes e oferece opções de resposta",
          en: "Mobile version: the Financial Agent asks for more details and offers answer options",
        },
        caption: {
          pt: "No celular, pedido de esclarecimento com opções",
          en: "On a phone, a clarification request with options",
        },
      },
    ],
    repositoryUrl: "https://github.com/henriquepella/aurora-assistente",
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
