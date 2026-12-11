/**
 * Portuguese is the reference dictionary: its shape defines `Dictionary`,
 * so the English file fails to compile if a key is missing.
 * `{placeholders}` are replaced at render time with `fill()`.
 */
export const pt = {
  meta: {
    title: "Henrique Pella, desenvolvedor de software",
    description:
      "Portfólio de Henrique Pella, estudante de Engenharia de Software na PUC-Campinas em busca de estágio em desenvolvimento back-end e front-end. Projetos com Node.js, TypeScript, Python e Java.",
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
    status: "Disponível para estágio à tarde, das 12h às 18h",
    intro:
      "Estudante de Engenharia de Software na PUC-Campinas, em busca de estágio em desenvolvimento back-end e front-end. Trabalho com Python, Java e JavaScript, e desenvolvo APIs em Node.js e TypeScript integradas a bancos SQL.",
    primaryCta: "Ver projetos",
    resumeCta: "Baixar currículo",
  },
  home: {
    projects: {
      title: "Projetos selecionados.",
      description:
        "Uma seleção de soluções que desenvolvi, explorando engenharia, design e tecnologia.",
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
        title: "Front-end",
        text: "Telas em HTML, CSS e JavaScript. No Fluxo, React e Next.js com TypeScript e Tailwind.",
      },
      backend: {
        title: "Back-end",
        text: "APIs em Node.js, Express e NestJS, sistemas em Java e análise de dados em Python.",
      },
      data: {
        title: "Banco de dados",
        text: "Modelagem relacional em MySQL e PostgreSQL, Prisma como ORM e Firebase em tempo real.",
      },
      engineering: {
        title: "Engenharia de software",
        text: "Clean Architecture e DDD, MVC com DAO, testes com JUnit e trabalho em equipe com pull requests.",
      },
    },
    levels: {
      intermediate: "Intermediário",
      basic: "Básico",
    },
    categories: {
      backend: "Back-end",
      frontend: "Front-end",
      tools: "Ferramentas",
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
      "Trabalho freelance, projetos acadêmicos em equipe e projetos pessoais. Cada um tem um estudo de caso com problema, solução e aprendizados.",
    filterLabel: "Filtrar projetos por origem",
    all: "Todos",
    filters: {
      personal: "Pessoais",
      freelance: "Freelance",
      academic: "Acadêmicos",
    },
    categories: {
      personal: "Projeto pessoal",
      freelance: "Freelance",
      academic: "Projeto acadêmico",
    },
    status: {
      completed: "Concluído",
      "in-progress": "Em desenvolvimento",
      archived: "Arquivado",
    },
    empty: "Nenhum projeto nesta categoria por enquanto.",
    emptyAction: "Mostrar todos os projetos",
    resultCount: "{count} de {total} projetos",
    caseStudy: "Ler estudo de caso",
    repository: "Código-fonte",
    demo: "Demonstração",
    illustration: "Ilustração",
    noImages: "Sem imagens publicadas",
    diagram: "Diagrama",
    diagramNote:
      "Diagrama montado a partir das responsabilidades descritas: não é uma captura do sistema.",
    illustrationNote:
      "Imagem ilustrativa: não é uma captura do sistema em funcionamento.",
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
      technologies: "Tecnologias",
      gallery: "Galeria",
    },
    facts: {
      category: "Origem",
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
      "Henrique Pella: formação, trajetória, idiomas e tecnologias. Estudante de Engenharia de Software na PUC-Campinas.",
    portraitAlt: "Retrato de Henrique Pella",
    paragraphs: [
      "Sou estudante de Engenharia de Software na PUC-Campinas, com conclusão prevista para dezembro de 2027. Antes da graduação, cursei um ano de ensino médio na Lassen High School, na Califórnia.",
      "Busco um estágio em desenvolvimento back-end e front-end. Tenho conhecimento intermediário em Python, Java, HTML, CSS e JavaScript. No Projeto Integrador, desenvolvi rotas de API em Node.js e TypeScript integradas a um banco SQL, além de telas em HTML, CSS e JavaScript.",
    ],
    facts: {
      education: "Formação",
      educationValue: "Engenharia de Software, PUC-Campinas, 2024–2027",
      location: "Base",
      languages: "Idiomas",
      languagesValue: "Português nativo, inglês avançado",
      availability: "Disponibilidade",
      availabilityValue:
        "Estágio de 6h por dia, das 12h às 18h. Remoto, híbrido ou presencial em Campinas e região.",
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
    stackTitle: "Tecnologias.",
    stackDescription:
      "O nível de cada uma é a minha própria avaliação, a mesma do currículo.",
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
      subjectPlaceholder: "Vaga de estágio, projeto, dúvida…",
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
