import type { Dictionary } from ".";

export const en: Dictionary = {
  meta: {
    title: "Henrique Pella, full-stack software developer",
    description:
      "Full-stack software developer in Campinas, Brazil: web apps, APIs and data analysis with TypeScript, Node.js, Java and Python. Software Engineering at PUC-Campinas.",
    ogLocale: "en_US",
    ogTagline: "Software Engineering, PUC-Campinas",
  },
  nav: {
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    resume: "Resume",
    primary: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    homeLink: "Henrique Pella, home page",
  },
  theme: {
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
  },
  locale: {
    label: "Language",
    switchTo: "Mudar para português",
  },
  common: {
    newTab: "(opens in a new tab)",
    pdf: "PDF",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
  },
  hero: {
    status: "Open to opportunities",
    intro:
      "I build web applications, APIs and data analysis tools with TypeScript, Node.js, Java and Python. As a freelancer, I delivered a geospatial analysis system that produces 50+ visualizations and technical PDF reports. I study Software Engineering at PUC-Campinas.",
    primaryCta: "View projects",
    resumeCta: "Download resume",
    contactCta: "Contact",
  },
  home: {
    projects: {
      title: "Selected work.",
      description:
        "Three projects, each with a full case study: two client websites, now in client review, and a full-stack application.",
      viewAll: "View all {count} projects",
    },
    about: {
      title: "About.",
      more: "Read my background",
    },
    experience: {
      title: "Background.",
      description: "Experience and education, most recent first.",
      more: "See the full background",
    },
    stack: {
      title: "Technologies.",
      description: "Grouped by area, with the projects where each one was used.",
      usedIn: "Used in",
    },
    contact: {
      title: "Let's build something together?",
      description:
        "Available for opportunities in software development or software engineering.",
      form: "Send a message",
    },
  },
  stack: {
    areas: {
      frontend: {
        title: "Front end and mobile",
        text: "Interfaces in React and Next.js with TypeScript and Tailwind, screens in HTML, CSS and JavaScript, and an Android app in Kotlin.",
      },
      backend: {
        title: "Back end",
        text: "REST APIs in NestJS, Express and FastAPI, and Java applications with Spring Boot.",
      },
      databases: {
        title: "Databases",
        text: "Relational modeling in PostgreSQL, MySQL, SQLite and Oracle, Prisma as the ORM and real-time Firebase.",
      },
      data: {
        title: "Data and AI",
        text: "Spatial statistics and geostatistics in Python with Pandas, PySAL and PyKrige, and an assistant that answers from documents, with BM25 search and an optional language model.",
      },
      engineering: {
        title: "Architecture and engineering",
        text: "Clean Architecture and DDD in Fluxo, and automated tests with Jest and pytest.",
      },
      tools: {
        title: "Tools and infrastructure",
        text: "Git and GitHub in teams, CI on GitHub Actions, Docker, Turborepo and Maven.",
      },
    },
  },
  timeline: {
    ongoing: "Ongoing",
    viewDiploma: "View diploma",
    viewProject: "View the project",
    kinds: {
      freelance: "Freelance",
      degree: "Degree",
      exchange: "Exchange",
      school: "High school",
      course: "Course",
    },
  },
  projects: {
    title: "Projects.",
    intro:
      "Each project has a case study covering the problem, the solution and what I learned.",
    moreTech: "+{count}",
    moreTechLabel: "and {count} more in the case study",
    status: {
      completed: "Completed",
      "in-progress": "In development",
      "in-validation": "In validation",
      archived: "Archived",
    },
    caseStudy: "Read case study",
    repository: "Source code",
    privateSource: "Source code private for client confidentiality.",
    demo: "Live demo",
    illustration: "Illustration",
    synthetic: "Synthetic data",
    noImages: "No images published yet",
    diagram: "Diagram",
    diagramNote:
      "Diagram drawn from the responsibilities described: not a capture of the running system.",
    videoNote: "{seconds}-second video, no audio. Recorded from the app running locally, with fictitious data.",
    illustrationNote:
      "Illustrative image: not a capture of the running software.",
    syntheticNote:
      "Capture of the real system running on a synthetic demo dataset: generated data, with no client data, coordinates or information.",
    back: "All projects",
    next: "Next project",
    sections: {
      overview: "Overview",
      context: "Context",
      role: "Responsibilities",
      contribution: "My contribution",
      problem: "Problem",
      solution: "Solution",
      architecture: "Architecture",
      features: "Features",
      decisions: "Technical decisions",
      challenges: "Challenges",
      results: "Results",
      learnings: "Learnings",
      nextSteps: "Next steps",
      technologies: "Technologies",
      gallery: "Gallery",
      demo: "Demo",
    },
    facts: {
      year: "Year",
      status: "Status",
      links: "Links",
    },
  },
  lightbox: {
    open: "Enlarge image: {alt}",
    close: "Close image",
  },
  about: {
    title: "About.",
    description:
      "Henrique Pella: background, freelance web development and data analysis work, a high school year in California and a Software Engineering degree at PUC-Campinas.",
    portraitAlt: "Portrait of Henrique Pella",
    paragraphs: [
      "I'm a software developer studying Software Engineering at PUC-Campinas, expected to graduate in December 2027. I work from the database to the interface, with TypeScript, Python and Java.",
      "In 2025, as a freelancer, I built a Python system for a client that turns spreadsheets of georeferenced data into spatial analyses, maps and technical PDF reports. In 2026, also as a freelancer, I built the Aquacultura Brasil website and the LP Veículos website and admin panel, both now in client review. At university I build software in teams on the integrative projects, using branches and pull requests: on DemandaTrack, I wrote the routes for request details, comments and editing.",
      "Before university, I spent my senior year of high school at Lassen High School in California and graduated there. Studying and living in English every day left me comfortable reading documentation, writing and talking about technical work in English.",
      "I'm looking for opportunities in software development, on the back end, the front end or in data.",
    ],
    facts: {
      education: "Education",
      educationValue: "Software Engineering, PUC-Campinas, 2024 to 2027",
      location: "Based in",
      languages: "Languages",
      languagesValue: "Portuguese (native), English (advanced)",
      availability: "Availability",
      availabilityValue:
        "6 hours a day, 12:00 to 18:00 (BRT). Remote, hybrid or on-site in the Campinas area.",
    },
    journey: "Background.",
    languagesTitle: "Languages.",
    languages: [
      { name: "Portuguese", level: "Native", note: "" },
      {
        name: "English",
        level: "Advanced",
        note: "One year of high school in California, USA, and an English course from 2017 to 2021.",
      },
    ],
    github: {
      title: "On GitHub.",
      description:
        "Public profile data, refreshed once a day. Supporting evidence for the projects above.",
      repos: "Public repositories",
      languages: "Primary language per repository",
      repoCount: "{count} repos",
      profile: "View GitHub profile",
      unavailable:
        "GitHub data is unavailable right now. The profile is still reachable through the link below.",
    },
  },
  contact: {
    title: "Let's build something together?",
    description:
      "Available for opportunities in software development or software engineering. Pick the channel you prefer or send a message through the form.",
    metaDescription:
      "Contact Henrique Pella: email, LinkedIn, GitHub, resume and contact form.",
    channels: "Direct channels",
    labels: {
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      whatsapp: "WhatsApp",
      resume: "Resume",
      location: "Location",
    },
    formTitle: "Message.",
    form: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@company.com",
      subjectPlaceholder: "Professional opportunity, project, question…",
      messagePlaceholder: "Tell me a little about the opportunity or the project.",
      required: "All fields are required.",
      send: "Send message",
      sending: "Sending…",
      success: "Message sent. Thanks for reaching out.",
      errors: {
        name: "Enter your name, at least 2 characters.",
        email: "Enter a valid email, such as name@company.com.",
        subject: "Enter a subject, at least 3 characters.",
        message: "Write a message of at least 10 characters.",
        tooLong: "This field is over the character limit.",
        rateLimited:
          "Too many messages in a short time. Try again in a few minutes or write to {email}.",
        failed:
          "The message was not sent: the email service did not respond. Write directly to {email}.",
      },
    },
    servicesTitle: "Where I can contribute.",
  },
  footer: {
    rights: "All rights reserved.",
    social: "Social",
  },
  notFound: {
    title: "Page not found.",
    text: "This address doesn't exist or has moved.",
    home: "Back to home",
    projects: "View projects",
  },
};
