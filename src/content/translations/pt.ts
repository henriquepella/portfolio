/**
 * Portuguese is the reference dictionary: its shape defines `Dictionary`,
 * so the English file fails to compile if a key is missing.
 * `{placeholders}` are replaced at render time with `fill()`.
 */
export const pt = {
  meta: {
    title: "Henrique Pella | Engenharia de Software e Desenvolvimento Web",
    description:
      "Estudante de Engenharia de Software na PUC-Campinas, com conhecimentos em Python, Java, JavaScript, Node.js e MySQL. Disponível para estágio e oportunidades júnior.",
    ogLocale: "pt_BR",
    ogTagline: "PUC-Campinas. Disponível para estágio e oportunidades júnior.",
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
  resume: {
    title: "Currículo",
    versions: { pt: "Português", en: "Inglês" },
    versionLabel: { pt: "currículo em português", en: "currículo em inglês" },
    view: "Visualizar",
    download: "Baixar",
    /** The other language's résumé, next to the main button. */
    alternate: "Currículo em inglês",
  },
  hero: {
    status: "Disponível para estágio e oportunidades júnior",
    intro: [
      "Curso Engenharia de Software na PUC-Campinas. Na graduação, trabalhei em projetos de desenvolvimento web, programação orientada a objetos e bancos de dados.",
      "Também participei de projetos para empresas reais, do levantamento de requisitos à revisão e validação das funcionalidades.",
    ],
    facts: ["Campinas, SP", "Disponibilidade integral", "Inglês avançado"],
    primaryCta: "Ver projetos",
    resumeCta: "Baixar currículo",
    contactCta: "Entrar em contato",
  },
  home: {
    projects: {
      title: "Projetos selecionados.",
      description:
        "Dois projetos acadêmicos, dois para clientes e dois pessoais. Cada página separa o que a aplicação faz da minha contribuição.",
      viewAll: "Ver todos os {count} projetos",
    },
    about: {
      title: "Sobre.",
      more: "Conhecer minha trajetória",
    },
    experience: {
      title: "Trajetória.",
      description: "Formação na PUC-Campinas, intercâmbio nos Estados Unidos e projetos para clientes.",
      more: "Ver trajetória completa",
    },
    skills: {
      title: "Habilidades.",
      description: "As tecnologias que uso e o que já aprendi na graduação.",
    },
    contact: {
      title: "Vamos conversar?",
      description:
        "Busco estágio ou vaga júnior em desenvolvimento de software, com disponibilidade em tempo integral.",
      form: "Enviar uma mensagem",
    },
  },
  skills: {
    used: "Tecnologias que uso",
    learned: "O que aprendi na graduação",
    learnedNote: "Seis semestres concluídos de Engenharia de Software na PUC-Campinas.",
    groups: {
      languages: "Linguagens",
      web: "Desenvolvimento web",
      databases: "Banco de dados",
      tools: "Ferramentas",
    },
    areas: {
      programming: "Programação e algoritmos",
      computing: "Matemática e infraestrutura",
      data: "Dados e interfaces",
      engineering: "Engenharia e processos",
      quality: "Qualidade e arquitetura",
      management: "Gestão e inovação",
    },
  },
  timeline: {
    ongoing: "Em andamento",
    viewDiploma: "Ver diploma",
    viewProject: "Ver o projeto",
    kinds: {
      degree: "Graduação",
      exchange: "Intercâmbio",
      school: "Ensino médio",
      academic: "Projeto acadêmico",
      client: "Projeto para cliente",
      personal: "Projeto pessoal",
    },
    groups: {
      education: "Formação acadêmica",
      exchange: "Intercâmbio internacional",
      academic: "Projetos acadêmicos",
      client: "Projetos para clientes",
      personal: "Projetos pessoais",
    },
  },
  projects: {
    title: "Projetos.",
    intro:
      "Projetos acadêmicos, para clientes e pessoais. Cada página mostra o contexto, a minha contribuição e as tecnologias que a aplicação usa.",
    groupIntros: {
      academic: "Feitos na graduação em Engenharia de Software da PUC-Campinas.",
      client: "Sites e ferramentas feitos para empresas.",
      personal: "Feitos por conta própria, fora da faculdade.",
    },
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
      "Diagrama montado a partir das funcionalidades descritas: não é uma captura do sistema.",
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
      contribution: "Minha contribuição",
      problem: "Problema",
      objective: "Objetivo",
      solution: "Como funciona",
      architecture: "Arquitetura",
      features: "Funcionalidades",
      decisions: "Detalhes técnicos",
      challenges: "Desafios",
      results: "Resultados",
      learnings: "Aprendizados",
      nextSteps: "Próximos passos",
      technologies: "Tecnologias utilizadas",
      gallery: "Galeria",
      demo: "Demonstração",
    },
    facts: {
      category: "Categoria",
      period: "Período",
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
      "Henrique Pella, estudante de Engenharia de Software na PUC-Campinas: formação, intercâmbio na Califórnia, projetos acadêmicos e para clientes e disponibilidade para estágio ou vaga júnior.",
    portraitAlt: "Retrato de Henrique Pella",
    paragraphs: [
      "Sou estudante de Engenharia de Software na PUC-Campinas, com seis semestres concluídos e formatura prevista para dezembro de 2027.",
      "Na graduação, aprendi programação, estruturas de dados, orientação a objetos, bancos de dados e desenvolvimento web. Também trabalhei em projetos em equipe, da análise de requisitos à construção de sistemas para contextos diferentes, como a gestão de demandas de desenvolvimento e a de um clube de futebol.",
      "Fora da faculdade, participei de projetos para empresas reais: acompanhei as necessidades dos clientes, revisei funcionalidades e contribuí para a entrega das aplicações.",
      "Entre 2022 e 2023, fiz intercâmbio na Lassen High School, na Califórnia. Lá desenvolvi minha comunicação em inglês e aprendi a me adaptar a um ambiente diferente.",
      "Hoje busco um estágio ou uma vaga júnior em desenvolvimento de software, com disponibilidade em tempo integral.",
    ],
    facts: {
      education: "Formação",
      educationValue: "Engenharia de Software, PUC-Campinas",
      educationPeriod: "2024 a 2027",
      educationStatus: "Seis semestres concluídos, formatura prevista para dezembro de 2027",
      location: "Base",
      languages: "Idiomas",
      languagesValue: "Português nativo, inglês avançado",
      availability: "Disponibilidade",
      availabilityValue: "Tempo integral, presencial, híbrido ou remoto",
    },
    journey: "Trajetória.",
    languagesTitle: "Idiomas.",
    languages: [
      { name: "Português", level: "Nativo", note: "" },
      {
        name: "Inglês",
        level: "Avançado",
        note: "Um ano de ensino médio na Califórnia, EUA, e curso de inglês de 2017 a 2021 na America, em São João da Boa Vista.",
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
    title: "Vamos conversar?",
    description:
      "Busco estágio ou vaga júnior em desenvolvimento de software, com disponibilidade em tempo integral, presencial, híbrida ou remota. Escolha o canal que preferir ou envie uma mensagem pelo formulário.",
    metaDescription:
      "Contato com Henrique Pella: e-mail, LinkedIn, GitHub, currículo em português e inglês e formulário.",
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
      subjectPlaceholder: "Estágio, vaga júnior, dúvida…",
      messagePlaceholder: "Conte um pouco sobre a vaga ou o assunto.",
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
