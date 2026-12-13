// Résumé content, PT and EN. Every fact here is also on the site
// (src/content/*.ts). Education and languages are copied word for word from
// the previous résumés and must not change without the owner's confirmation
// (the Colégio Anglo line was confirmed by the owner, dates as on the site).

export const person = {
  name: "Henrique Aguiar de Souza Pella",
  phone: { display: "+55 (19) 99737-8470", href: "tel:+5519997378470" },
  email: "henriquepella34@gmail.com",
  linkedin: "https://www.linkedin.com/in/henriquepella",
  github: "https://github.com/henriquepella",
};

export const resumes = {
  pt: {
    file: "Curriculo_Henrique_Pella_PT",
    docTitle: "Currículo de Henrique Aguiar de Souza Pella",
    title: "Desenvolvedor de Software Full Stack",
    location: "Campinas, SP, Brasil",
    portfolioLabel: "Portfólio",
    headings: {
      summary: "Perfil",
      experience: "Experiência",
      projects: "Projetos",
      skills: "Habilidades técnicas",
      education: "Formação",
      languages: "Idiomas",
      availability: "Disponibilidade",
      more: "Idiomas e disponibilidade",
    },
    stackLabel: "Tecnologias",
    inProgress: "em andamento",
    summary:
      "Desenvolvo aplicações web, APIs e análises de dados com TypeScript, Node.js, Java e Python. Como freelancer, entreguei uma plataforma de análise geoespacial e desenvolvo dois sites para clientes, em validação. Trabalho do banco de dados à interface, com testes automatizados e integração contínua. Curso Engenharia de Software na PUC-Campinas.",
    experience: [
      {
        role: "Desenvolvedor de Software Freelancer",
        org: "Aquacultura Brasil",
        slug: "aquacultura-brasil",
        period: "2026, em andamento",
        bullets: [
          "Site institucional com catálogo de 36 espécies (busca, filtros, pedido pelo WhatsApp) e formulário de proposta técnica, em homologação. Especificação, integração, revisão e testes com Playwright, com desenvolvimento assistido por IA.",
        ],
        stack: "Astro, TypeScript, CSS, Playwright",
      },
      {
        role: "Desenvolvedor de Software Freelancer",
        org: "LP Veículos",
        slug: "lp-veiculos",
        period: "2026, em andamento",
        bullets: [
          "Site de revenda com estoque filtrável e painel para a loja cadastrar veículos, enviar fotos, publicar e marcar vendidos, na auditoria final. Especificação, integração, revisão e testes com node:test, com desenvolvimento assistido por IA.",
        ],
        stack: "Node.js, JavaScript, sharp, CSS",
      },
      {
        role: "Desenvolvedor freelancer",
        org: "Plataforma de Análise Geoespacial e Geoestatística",
        place: "Remoto",
        period: "fev 2025 a mar 2025",
        bullets: [
          "Desenvolvi o sistema completo: importação e validação dos dados, motor de análise, API e geração dos relatórios.",
          "Importação de planilhas (Excel ou CSV) com detecção das colunas e diagnóstico da base.",
          "Estatística espacial (I de Moran, LISA) e interpolação por krigagem, IDW e GWR, com o método escolhido por validação cruzada.",
          "Mais de 50 visualizações e relatório técnico em PDF gerados automaticamente; pipeline completo testado com pytest.",
        ],
        stack: "Python, Pandas, NumPy, SciPy, PySAL, PyKrige, Matplotlib, ReportLab, FastAPI, Next.js, TypeScript, Docker",
      },
    ],
    projects: [
      {
        slug: "fluxo",
        name: "Fluxo",
        year: "2026",
        text: "Aplicação full stack de finanças pessoais em monorepo Turborepo: contas, lançamentos, orçamentos por categoria e fluxo de caixa mês a mês. Back-end em NestJS e Prisma com Clean Architecture e DDD; CI no GitHub Actions com lint, typecheck, testes unitários e e2e e build a cada push.",
        stack: "Next.js, React, TypeScript, Tailwind CSS, NestJS, Prisma, SQLite, Jest, GitHub Actions",
      },
      {
        slug: "aurora-assistente",
        name: "Assistente Aurora",
        year: "2026",
        text: "Orquestrador que encaminha cada pergunta a um de três agentes especializados, que respondem só com base em documentos e mostram as fontes. Busca BM25 em Python puro, cálculos financeiros determinísticos e 141 testes com pytest; Docker Compose verificado no CI.",
        stack: "Python, FastAPI, Pydantic, BM25, pytest, Docker",
      },
      {
        slug: "demandatrack",
        name: "DemandaTrack",
        year: "2026",
        inProgress: true,
        text: "Sistema web, feito em equipe, para acompanhar demandas de desenvolvimento. Desenvolvi as rotas GET e PATCH /demandas/:id (detalhes, comentários e edição) com permissões por perfil, regras de status e histórico automático no Oracle, a validação de prazo com uma API de feriados e partes das telas de login e cadastro.",
        stack: "Node.js, TypeScript, Express, SQL (Oracle), HTML, CSS, JavaScript",
      },
      {
        slug: "fut360",
        name: "Fut360",
        year: "2025",
        text: "Sistema web de gestão de clube de futebol, feito em equipe. Implementei os relatórios com filtros por data e categoria e exportação em PDF, integrando as consultas ao banco de dados e a tela de relatórios.",
        stack: "Java 21, Spring Boot, Spring Data JPA, Thymeleaf, MySQL",
      },
      {
        slug: "registro-riscos",
        name: "Registro de Riscos",
        year: "2025",
        text: "App Android, feito em equipe, para registrar riscos urbanos com foto e localização. Desenvolvi a tela de login com Firebase Authentication e a passagem do usuário autenticado para a tela de registro de risco.",
        stack: "Kotlin, Android, Firebase",
      },
      {
        slug: "biblioteca-java",
        name: "Sistema de Biblioteca",
        year: "2026",
        inProgress: true,
        text: "Gestão de acervo e empréstimos sem framework: modelo de domínio, conexão JDBC e banco MySQL prontos; faltam DAOs e serviços.",
        stack: "Java 17, JDBC, MySQL, Maven",
      },
    ],
    skills: [
      ["Linguagens", "TypeScript, JavaScript, Java, Python, Kotlin, SQL, HTML, CSS"],
      ["Front-end e mobile", "React, Next.js, Tailwind CSS, Android"],
      ["Back-end", "Node.js, NestJS, Express, FastAPI, Spring Boot, APIs REST, Prisma"],
      ["Bancos de dados", "PostgreSQL, MySQL, Oracle, SQLite, Firebase"],
      ["Dados e IA", "Pandas, NumPy, SciPy, PySAL, PyKrige, BM25, Anthropic SDK"],
      ["Qualidade e DevOps", "Jest, pytest, Git, GitHub Actions, Docker, Turborepo, Maven, Clean Architecture, DDD"],
    ],
    // Word for word from the previous résumé.
    education: [
      { degree: "Bacharelado em Engenharia de Software", school: "PUC-Campinas, Campinas, SP", period: "2024 a 2027 (previsão)" },
      { degree: "Ensino Médio Internacional", school: "Lassen High School, Califórnia, EUA", period: "2022 a 2023" },
      { degree: "Ensino Médio", school: "Colégio Anglo, São João da Boa Vista, SP", period: "2019 a 2021" },
    ],
    languages: "Português: Nativo · Inglês: Avançado",
    availability:
      "6h por dia, das 12h às 18h (aulas pela manhã, das 8h às 11h). Remoto, híbrido ou presencial em Campinas e região.",
  },
  en: {
    file: "Resume_Henrique_Pella_EN",
    docTitle: "Résumé of Henrique Aguiar de Souza Pella",
    title: "Full-Stack Software Developer",
    location: "Campinas, SP, Brazil",
    portfolioLabel: "Portfolio",
    headings: {
      summary: "Summary",
      experience: "Experience",
      projects: "Projects",
      skills: "Technical skills",
      education: "Education",
      languages: "Languages",
      availability: "Availability",
      more: "Languages and availability",
    },
    stackLabel: "Stack",
    inProgress: "in progress",
    summary:
      "I build web applications, APIs and data analyses with TypeScript, Node.js, Java and Python. As a freelancer, I delivered a geospatial analysis platform and am building two client websites, now in client review. I work from the database to the interface, with automated tests and continuous integration. I study Software Engineering at PUC-Campinas.",
    experience: [
      {
        role: "Freelance Software Developer",
        org: "Aquacultura Brasil",
        slug: "aquacultura-brasil",
        period: "2026, in progress",
        bullets: [
          "Institutional website with a 36-species catalog (search, filters, WhatsApp requests) and a technical proposal form, in client review. Specification, integration, review and Playwright tests, with AI-assisted development.",
        ],
        stack: "Astro, TypeScript, CSS, Playwright",
      },
      {
        role: "Freelance Software Developer",
        org: "LP Veículos",
        slug: "lp-veiculos",
        period: "2026, in progress",
        bullets: [
          "Dealership website with a filterable inventory and a panel where the store adds vehicles, uploads photos, publishes and marks them as sold, in final audit. Specification, integration, review and node:test tests, with AI-assisted development.",
        ],
        stack: "Node.js, JavaScript, sharp, CSS",
      },
      {
        role: "Freelance Developer",
        org: "Geospatial and Geostatistical Analysis Platform",
        place: "Remote",
        period: "Feb 2025 to Mar 2025",
        bullets: [
          "Built the whole system: data import and validation, the analysis engine, the API and report generation.",
          "Spreadsheet import (Excel or CSV) with column detection and dataset diagnostics.",
          "Spatial statistics (Moran's I, LISA) and interpolation by kriging, IDW and GWR, with the final method chosen by cross-validation.",
          "50+ analytical visualizations and a technical PDF report generated automatically, with pytest tests covering the full pipeline.",
        ],
        stack: "Python, Pandas, NumPy, SciPy, PySAL, PyKrige, Matplotlib, ReportLab, FastAPI, Next.js, TypeScript, Docker",
      },
    ],
    projects: [
      {
        slug: "fluxo",
        name: "Fluxo",
        year: "2026",
        text: "Full-stack personal finance app in a Turborepo monorepo: accounts, transactions, per-category budgets and month-by-month cash flow. NestJS and Prisma back end with Clean Architecture and DDD; GitHub Actions CI runs lint, typecheck, unit and e2e tests and the build on every push.",
        stack: "Next.js, React, TypeScript, Tailwind CSS, NestJS, Prisma, SQLite, Jest, GitHub Actions",
      },
      {
        slug: "aurora-assistente",
        name: "Aurora Assistant",
        year: "2026",
        text: "An orchestrator routes each question to one of three specialized agents, which answer only from documents and show their sources. BM25 search in plain Python, deterministic financial calculations and 141 pytest tests; Docker Compose verified in CI.",
        stack: "Python, FastAPI, Pydantic, BM25, pytest, Docker",
      },
      {
        slug: "demandatrack",
        name: "DemandaTrack",
        year: "2026",
        inProgress: true,
        text: "Team-built web system for tracking development requests. I built the request details, comments and editing routes (GET and PATCH /demandas/:id) with role-based permissions, status rules and automatic history in Oracle, and deadline validation against an external holidays API, and contributed to the login and sign-up screens.",
        stack: "Node.js, TypeScript, Express, SQL (Oracle), HTML, CSS, JavaScript",
      },
      {
        slug: "fut360",
        name: "Fut360",
        year: "2025",
        text: "Team-built web system for managing a football club. I implemented the reports with date and category filters and PDF export, wiring up the database queries and the reports screen.",
        stack: "Java 21, Spring Boot, Spring Data JPA, Thymeleaf, MySQL",
      },
      {
        slug: "registro-riscos",
        name: "Risk Reporter",
        year: "2025",
        text: "Team-built Android app for reporting urban risks with photo and location. I built the login screen with Firebase Authentication and passed the signed-in user on to the risk report screen.",
        stack: "Kotlin, Android, Firebase",
      },
      {
        slug: "biblioteca-java",
        name: "Library System",
        year: "2026",
        inProgress: true,
        text: "Catalog and loan management without a framework: the domain model, the JDBC connection and the MySQL database are done; DAOs and services come next.",
        stack: "Java 17, JDBC, MySQL, Maven",
      },
    ],
    skills: [
      ["Languages", "TypeScript, JavaScript, Java, Python, Kotlin, SQL, HTML, CSS"],
      ["Front end and mobile", "React, Next.js, Tailwind CSS, Android"],
      ["Back end", "Node.js, NestJS, Express, FastAPI, Spring Boot, REST APIs, Prisma"],
      ["Databases", "PostgreSQL, MySQL, Oracle, SQLite, Firebase"],
      ["Data and AI", "Pandas, NumPy, SciPy, PySAL, PyKrige, BM25, Anthropic SDK"],
      ["Quality and DevOps", "Jest, pytest, Git, GitHub Actions, Docker, Turborepo, Maven, Clean Architecture, DDD"],
    ],
    // Word for word from the previous résumé.
    education: [
      { degree: "Bachelor's Degree in Software Engineering", school: "PUC Campinas, Brazil", period: "Jan 2024 to Dec 2027 · In progress" },
      { degree: "International High School", school: "Lassen High School, California, USA", period: "Jun 2022 to Jun 2023" },
      { degree: "High School", school: "Colégio Anglo, São João da Boa Vista, Brazil", period: "2019 to 2021" },
    ],
    languages: "Portuguese: Native · English: Advanced",
    availability:
      "6 hours a day, 12:00 to 18:00 (BRT), with classes in the morning. Remote, hybrid or on-site in the Campinas area.",
  },
};
