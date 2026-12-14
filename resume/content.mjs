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
      "Desenvolvo aplicações web, APIs e análises de dados com TypeScript, Node.js, Java e Python. Como freelancer, entreguei uma plataforma de análise geoespacial e desenvolvo sites para dois clientes. Curso Engenharia de Software na PUC-Campinas.",
    experience: [
      {
        role: "Desenvolvedor de Software Freelancer",
        org: "Aquacultura Brasil",
        slug: "aquacultura-brasil",
        period: "dez 2026 até o presente",
        bullets: [
          "Site institucional com catálogo de 36 espécies (busca, filtros, pedido pelo WhatsApp) e formulário de proposta técnica, em homologação. Especificação, integração, revisão e testes, com desenvolvimento assistido por IA.",
        ],
        stack: "Astro, TypeScript, CSS, Playwright",
      },
      {
        role: "Desenvolvedor de Software Freelancer",
        org: "LP Veículos",
        slug: "lp-veiculos",
        period: "ago 2026 até o presente",
        bullets: [
          "Site de revenda com estoque filtrável e painel para a loja cadastrar veículos, enviar fotos, publicar e marcar vendidos, na auditoria final. Especificação, integração, revisão e testes, com desenvolvimento assistido por IA.",
        ],
        stack: "Node.js, JavaScript, sharp, CSS",
      },
      {
        role: "Desenvolvedor freelancer",
        org: "Plataforma de Análise Geoespacial e Geoestatística",
        place: "Remoto",
        period: "fev 2025 a mar 2025",
        bullets: [
          "Desenvolvi o sistema completo: importação e validação de planilhas (Excel ou CSV), análise, API e relatórios.",
          "Estatística espacial (I de Moran, LISA) e interpolação (krigagem, IDW, GWR) escolhida por validação cruzada.",
          "Mais de 50 visualizações e relatório técnico em PDF gerados automaticamente, com o pipeline testado com pytest.",
        ],
        stack: "Python, Pandas, NumPy, SciPy, PySAL, PyKrige, Matplotlib, ReportLab, FastAPI, Next.js, TypeScript, Docker",
      },
    ],
    projects: [
      {
        slug: "fluxo",
        name: "Fluxo",
        year: "2026",
        text: "Aplicação full stack de finanças pessoais em monorepo Turborepo: contas, lançamentos, orçamentos e fluxo de caixa mensal. Back-end em NestJS e Prisma com Clean Architecture e DDD; CI com lint, typecheck e testes unitários e e2e.",
        stack: "Next.js, React, TypeScript, Tailwind CSS, NestJS, Prisma, SQLite, Jest, GitHub Actions",
      },
      {
        slug: "aurora-assistente",
        name: "Assistente Aurora",
        year: "2026",
        text: "Orquestrador que encaminha cada pergunta a um de três agentes especializados, que respondem só com base em documentos e mostram as fontes. Busca BM25 em Python puro e 141 testes com pytest.",
        stack: "Python, FastAPI, Pydantic, BM25, pytest, Docker",
      },
      {
        slug: "demandatrack",
        name: "DemandaTrack",
        year: "2026",
        inProgress: true,
        text: "Sistema web, feito em equipe, para acompanhar demandas. Desenvolvi as rotas GET e PATCH /demandas/:id com permissões por perfil, regras de status e histórico no Oracle, e a validação de prazo com uma API de feriados.",
        stack: "Node.js, TypeScript, Express, SQL (Oracle), HTML, CSS, JavaScript",
      },
      {
        slug: "fut360",
        name: "Fut360",
        year: "2025",
        text: "Gestão de clube de futebol, feita em equipe. Implementei os relatórios com filtros e exportação em PDF.",
        stack: "Java 21, Spring Boot, Spring Data JPA, Thymeleaf, MySQL",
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
      "6h por dia, das 12h às 18h. Remoto, híbrido ou presencial em Campinas e região.",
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
      "I build web applications, APIs and data analyses with TypeScript, Node.js, Java and Python. As a freelancer, I delivered a geospatial analysis platform and am building websites for two clients. I study Software Engineering at PUC-Campinas.",
    experience: [
      {
        role: "Freelance Software Developer",
        org: "Aquacultura Brasil",
        slug: "aquacultura-brasil",
        period: "Dec 2026 to present",
        bullets: [
          "Institutional website with a 36-species catalog (search, filters, WhatsApp requests) and a technical proposal form, in client review. Specification, integration, review and tests, with AI-assisted development.",
        ],
        stack: "Astro, TypeScript, CSS, Playwright",
      },
      {
        role: "Freelance Software Developer",
        org: "LP Veículos",
        slug: "lp-veiculos",
        period: "Aug 2026 to present",
        bullets: [
          "Dealership website with a filterable inventory and a panel where the store adds vehicles, uploads photos, publishes and marks them as sold, in final audit. Specification, integration, review and tests, with AI-assisted development.",
        ],
        stack: "Node.js, JavaScript, sharp, CSS",
      },
      {
        role: "Freelance Developer",
        org: "Geospatial and Geostatistical Analysis Platform",
        place: "Remote",
        period: "Feb 2025 to Mar 2025",
        bullets: [
          "Built the whole system: spreadsheet import and validation (Excel or CSV), the analysis engine, the API and reports.",
          "Spatial statistics (Moran's I, LISA) and interpolation (kriging, IDW, GWR) chosen by cross-validation.",
          "50+ visualizations and a technical PDF report generated automatically, with the pipeline tested with pytest.",
        ],
        stack: "Python, Pandas, NumPy, SciPy, PySAL, PyKrige, Matplotlib, ReportLab, FastAPI, Next.js, TypeScript, Docker",
      },
    ],
    projects: [
      {
        slug: "fluxo",
        name: "Fluxo",
        year: "2026",
        text: "Full-stack personal finance app in a Turborepo monorepo: accounts, transactions, budgets and monthly cash flow. NestJS and Prisma back end with Clean Architecture and DDD; CI runs lint, typecheck, unit and e2e tests.",
        stack: "Next.js, React, TypeScript, Tailwind CSS, NestJS, Prisma, SQLite, Jest, GitHub Actions",
      },
      {
        slug: "aurora-assistente",
        name: "Aurora Assistant",
        year: "2026",
        text: "An orchestrator routes each question to one of three specialized agents, which answer only from documents and show their sources. BM25 search in plain Python and 141 pytest tests.",
        stack: "Python, FastAPI, Pydantic, BM25, pytest, Docker",
      },
      {
        slug: "demandatrack",
        name: "DemandaTrack",
        year: "2026",
        inProgress: true,
        text: "Team-built web system for tracking development requests. I built the GET and PATCH /demandas/:id routes with role-based permissions, status rules and history in Oracle, and deadline validation against a holidays API.",
        stack: "Node.js, TypeScript, Express, SQL (Oracle), HTML, CSS, JavaScript",
      },
      {
        slug: "fut360",
        name: "Fut360",
        year: "2025",
        text: "Team-built football club management system. I implemented the reports with filters and PDF export.",
        stack: "Java 21, Spring Boot, Spring Data JPA, Thymeleaf, MySQL",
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
      "6 hours a day, 12:00 to 18:00 (BRT). Remote, hybrid or on-site in the Campinas area.",
  },
};
