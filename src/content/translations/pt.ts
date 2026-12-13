/**
 * Portuguese is the reference dictionary: its shape defines `Dictionary`,
 * so the English file fails to compile if a key is missing.
 * `{placeholders}` are replaced at render time with `fill()`.
 */
export const pt = {
  meta: {
    title: "Henrique Pella, desenvolvedor de software full stack",
    description:
      "Desenvolvedor de software full stack em Campinas: aplicações web, APIs e análise de dados com TypeScript, Node.js, Java e Python. Engenharia de Software na PUC-Campinas.",
    ogLocale: "pt_BR",
    ogTagline: "Engenharia de Software, PUC-Campinas",
  },
  nav: {
    home: "Início",
    projects: "Projetos",
    about: "Sobre",
    contact: "Contato",
    resume: "Currículo",
    primary: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    skip: "Pular para o conteúdo",
    homeLink: "Henrique Pella, página inicial",
  },
  theme: {
    toLight: "Ativar tema claro",
    toDark: "Ativar tema escuro",
  },
  locale: {
    label: "Idioma",
    switchTo: "Switch to English",
  },
  common: {
    newTab: "(abre em nova aba)",
    pdf: "PDF",
    copyEmail: "Copiar e-mail",
    emailCopied: "E-mail copiado",
  },
  hero: {
    status: "Disponível para oportunidades",
    intro:
      "Desenvolvo aplicações web, APIs e análises de dados com TypeScript, Node.js, Java e Python. Como freelancer, entreguei um sistema de análise geoespacial que gera mais de 50 visualizações e relatórios técnicos em PDF. Curso Engenharia de Software na PUC-Campinas.",
    primaryCta: "Ver projetos",
    resumeCta: "Baixar currículo",
    contactCta: "Contato",
  },
  home: {
    projects: {
      title: "Projetos selecionados.",
      description:
        "Três frentes diferentes, cada uma com estudo de caso completo: uma aplicação full stack, um sistema de análise de dados e um assistente com agentes.",
      viewAll: "Ver todos os {count} projetos",
    },
    about: {
      title: "Sobre.",
      more: "Conhecer minha trajetória",
    },
    experience: {
      title: "Trajetória.",
      description: "Experiência e formação, da mais recente para a mais antiga.",
      more: "Ver trajetória completa",
    },
    stack: {
      title: "Tecnologias.",
      description:
        "Agrupadas por área, com os projetos em que cada uma foi usada.",
      usedIn: "Usado em",
    },
    contact: {
      title: "Vamos construir algo juntos?",
      description:
        "Disponível para oportunidades nas áreas de desenvolvimento ou engenharia de software.",
      form: "Enviar uma mensagem",
    },
  },
  stack: {
    areas: {
      frontend: {
        title: "Front-end e mobile",
        text: "Interfaces em React e Next.js com TypeScript e Tailwind, telas em HTML, CSS e JavaScript e um app Android em Kotlin.",
      },
      backend: {
        title: "Back-end",
        text: "APIs REST em NestJS, Express e FastAPI, e aplicações em Java com Spring Boot.",
      },
      databases: {
        title: "Bancos de dados",
        text: "Modelagem relacional em PostgreSQL, MySQL, SQLite e Oracle, Prisma como ORM e Firebase em tempo real.",
      },
      data: {
        title: "Dados e IA",
        text: "Estatística espacial e geoestatística em Python com Pandas, PySAL e PyKrige, e um assistente que responde a partir de documentos, com busca BM25 e modelo de linguagem opcional.",
      },
      engineering: {
        title: "Arquitetura e engenharia",
        text: "Clean Architecture e DDD no Fluxo, e testes automatizados com Jest e pytest.",
      },
      tools: {
        title: "Ferramentas e infraestrutura",
        text: "Git e GitHub em equipe, CI no GitHub Actions, Docker, Turborepo e Maven.",
      },
    },
  },
  timeline: {
    ongoing: "Em andamento",
    viewDiploma: "Ver diploma",
    viewProject: "Ver o projeto",
    kinds: {
      freelance: "Freelance",
      degree: "Graduação",
      exchange: "Intercâmbio",
      school: "Ensino médio",
      course: "Curso",
    },
  },
  projects: {
    title: "Projetos.",
    intro:
      "Cada projeto tem um estudo de caso com problema, solução e aprendizados.",
    moreTech: "+{count}",
    moreTechLabel: "e mais {count} no estudo de caso",
    status: {
      completed: "Concluído",
      "in-progress": "Em desenvolvimento",
      "in-validation": "Em validação",
      archived: "Arquivado",
    },
    caseStudy: "Ler estudo de caso",
    repository: "Código-fonte",
    privateSource: "Código-fonte privado por confidencialidade do cliente.",
    demo: "Demonstração",
    illustration: "Ilustração",
    synthetic: "Dados sintéticos",
    noImages: "Sem imagens publicadas",
    diagram: "Diagrama",
    diagramNote:
      "Diagrama montado a partir das responsabilidades descritas: não é uma captura do sistema.",
    videoNote: "Vídeo de {seconds} s, sem áudio. Gravado no app rodando localmente, com dados fictícios.",
    illustrationNote:
      "Imagem ilustrativa: não é uma captura do sistema em funcionamento.",
    syntheticNote:
      "Captura do sistema real rodando com uma base de demonstração sintética: dados gerados, sem dados, coordenadas ou informações de cliente.",
    back: "Todos os projetos",
    next: "Próximo projeto",
    sections: {
      overview: "Visão geral",
      context: "Contexto",
      role: "Responsabilidades",
      contribution: "Minha contribuição",
      problem: "Problema",
      solution: "Solução",
      architecture: "Arquitetura",
      features: "Funcionalidades",
      decisions: "Decisões técnicas",
      challenges: "Desafios",
      results: "Resultados",
      learnings: "Aprendizados",
      nextSteps: "Próximos passos",
      technologies: "Tecnologias",
      gallery: "Galeria",
      demo: "Demonstração",
    },
    facts: {
      year: "Ano",
      status: "Status",
      links: "Links",
    },
  },
  lightbox: {
    open: "Ampliar imagem: {alt}",
    close: "Fechar imagem",
  },
  about: {
    title: "Sobre.",
    description:
      "Henrique Pella: trajetória, experiência freelance em análise de dados, intercâmbio na Califórnia e formação em Engenharia de Software na PUC-Campinas.",
    portraitAlt: "Retrato de Henrique Pella",
    paragraphs: [
      "Sou desenvolvedor de software e curso Engenharia de Software na PUC-Campinas, com conclusão prevista para dezembro de 2027. Trabalho do banco de dados à interface, com TypeScript, Python e Java.",
      "Em 2025, como freelancer, desenvolvi para um cliente um sistema em Python que transforma planilhas de dados georreferenciados em análises espaciais, mapas e relatórios técnicos em PDF. Em 2026, também como freelancer, desenvolvi o site da Aquacultura Brasil e o site com painel administrativo da LP Veículos, os dois em validação com os clientes. Na faculdade, desenvolvo em equipe nos projetos integradores, com branches e pull requests: no DemandaTrack, fiz as rotas de detalhes, comentários e edição de demandas.",
      "Antes da graduação, cursei o último ano do ensino médio na Lassen High School, na Califórnia, e me formei lá. Estudar e conviver em inglês todos os dias me deixou à vontade para ler documentação, escrever e conversar sobre trabalho técnico nesse idioma.",
      "Busco oportunidades em desenvolvimento de software, no back-end, no front-end ou em dados.",
    ],
    facts: {
      education: "Formação",
      educationValue: "Engenharia de Software, PUC-Campinas, 2024 a 2027",
      location: "Base",
      languages: "Idiomas",
      languagesValue: "Português nativo, inglês avançado",
      availability: "Disponibilidade",
      availabilityValue:
        "6h por dia, das 12h às 18h. Remoto, híbrido ou presencial em Campinas e região.",
    },
    journey: "Trajetória.",
    languagesTitle: "Idiomas.",
    languages: [
      { name: "Português", level: "Nativo", note: "" },
      {
        name: "Inglês",
        level: "Avançado",
        note: "Um ano de ensino médio na Califórnia, EUA, e curso de inglês de 2017 a 2021.",
      },
    ],
    github: {
      title: "No GitHub.",
      description:
        "Dados públicos do perfil, atualizados uma vez por dia. Evidência complementar aos projetos acima.",
      repos: "Repositórios públicos",
      languages: "Linguagem principal por repositório",
      repoCount: "{count} repos",
      profile: "Ver perfil no GitHub",
      unavailable:
        "Os dados do GitHub não estão disponíveis agora. O perfil continua acessível pelo link abaixo.",
    },
  },
  contact: {
    title: "Vamos construir algo juntos?",
    description:
      "Disponível para oportunidades nas áreas de desenvolvimento ou engenharia de software. Escolha o canal que preferir ou envie uma mensagem pelo formulário.",
    metaDescription:
      "Contato com Henrique Pella: e-mail, LinkedIn, GitHub, currículo e formulário.",
    channels: "Canais diretos",
    labels: {
      email: "E-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
      whatsapp: "WhatsApp",
      resume: "Currículo",
      location: "Localização",
    },
    formTitle: "Mensagem.",
    form: {
      name: "Nome",
      email: "E-mail",
      subject: "Assunto",
      message: "Mensagem",
      namePlaceholder: "Seu nome",
      emailPlaceholder: "voce@empresa.com",
      subjectPlaceholder: "Oportunidade profissional, projeto, dúvida…",
      messagePlaceholder: "Conte um pouco sobre a oportunidade ou o projeto.",
      required: "Todos os campos são obrigatórios.",
      send: "Enviar mensagem",
      sending: "Enviando…",
      success: "Mensagem enviada. Obrigado pelo contato.",
      errors: {
        name: "Informe seu nome, com pelo menos 2 caracteres.",
        email: "Informe um e-mail válido, como nome@empresa.com.",
        subject: "Informe um assunto, com pelo menos 3 caracteres.",
        message: "Escreva uma mensagem com pelo menos 10 caracteres.",
        tooLong: "Este campo passou do limite de caracteres.",
        rateLimited:
          "Muitas mensagens em pouco tempo. Tente de novo em alguns minutos ou escreva para {email}.",
        failed:
          "A mensagem não foi enviada: o serviço de e-mail não respondeu. Escreva diretamente para {email}.",
      },
    },
    servicesTitle: "Onde posso contribuir.",
  },
  footer: {
    rights: "Todos os direitos reservados.",
    social: "Redes",
  },
  notFound: {
    title: "Página não encontrada.",
    text: "Este endereço não existe ou mudou de lugar.",
    home: "Voltar ao início",
    projects: "Ver projetos",
  },
};
