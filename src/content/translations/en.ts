import type { Dictionary } from ".";

export const en: Dictionary = {
  meta: {
    title: "Henrique Pella, software developer",
    description:
      "Portfolio of Henrique Pella, Software Engineering student at PUC-Campinas looking for a back-end and front-end development internship. Projects with Node.js, TypeScript, Python and Java.",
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
    status: "Available for an afternoon internship, 12:00 to 18:00 (BRT)",
    intro:
      "Software Engineering student at PUC-Campinas, looking for a back-end and front-end development internship. I work with Python, Java and JavaScript, and build Node.js and TypeScript APIs backed by SQL databases.",
    primaryCta: "View projects",
    resumeCta: "Download resume",
  },
  home: {
    projects: {
      title: "Selected work.",
      description:
        "A selection of solutions I built, exploring engineering, design and technology.",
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
        title: "Front end",
        text: "Screens in HTML, CSS and JavaScript. In Fluxo, React and Next.js with TypeScript and Tailwind.",
      },
      backend: {
        title: "Back end",
        text: "APIs in Node.js, Express and NestJS, systems in Java and data analysis in Python.",
      },
      data: {
        title: "Databases",
        text: "Relational modeling in MySQL and PostgreSQL, Prisma as the ORM and real-time Firebase.",
      },
      engineering: {
        title: "Software engineering",
        text: "Clean Architecture and DDD, MVC with DAO, JUnit tests and teamwork through pull requests.",
      },
    },
    levels: {
      intermediate: "Intermediate",
      basic: "Basic",
    },
    categories: {
      backend: "Back end",
      frontend: "Front end",
      tools: "Tools",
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
      "Freelance work, academic team projects and personal projects. Each one has a case study covering the problem, the solution and what I learned.",
    filterLabel: "Filter projects by origin",
    all: "All",
    filters: {
      personal: "Personal",
      freelance: "Freelance",
      academic: "Academic",
    },
    categories: {
      personal: "Personal project",
      freelance: "Freelance",
      academic: "Academic project",
    },
    status: {
      completed: "Completed",
      "in-progress": "In development",
      archived: "Archived",
    },
    empty: "No projects in this category yet.",
    emptyAction: "Show all projects",
    resultCount: "{count} of {total} projects",
    caseStudy: "Read case study",
    repository: "Source code",
    demo: "Live demo",
    illustration: "Illustration",
    noImages: "No images published yet",
    diagram: "Diagram",
    diagramNote:
      "Diagram drawn from the responsibilities described: not a capture of the running system.",
    illustrationNote:
      "Illustrative image: not a capture of the running software.",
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
      technologies: "Technologies",
      gallery: "Gallery",
    },
    facts: {
      category: "Origin",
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
      "Henrique Pella: education, background, languages and technologies. Software Engineering student at PUC-Campinas.",
    portraitAlt: "Portrait of Henrique Pella",
    paragraphs: [
      "I'm a Software Engineering student at PUC-Campinas, expected to graduate in December 2027. Before university, I spent a year of high school at Lassen High School in California.",
      "I'm looking for a back-end and front-end development internship. I have intermediate knowledge of Python, Java, HTML, CSS and JavaScript. In the Integrative Project, I built API routes in Node.js and TypeScript backed by a SQL database, along with screens in HTML, CSS and JavaScript.",
    ],
    facts: {
      education: "Education",
      educationValue: "Software Engineering, PUC-Campinas, 2024–2027",
      location: "Based in",
      languages: "Languages",
      languagesValue: "Portuguese (native), English (advanced)",
      availability: "Availability",
      availabilityValue:
        "Internship of 6 hours a day, 12:00 to 18:00 (BRT). Remote, hybrid or on-site in the Campinas area.",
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
    stackTitle: "Technologies.",
    stackDescription: "Each level is my own assessment, the same one on my resume.",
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
      subjectPlaceholder: "Internship opening, project, question…",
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
