export type Locale = "pt" | "en";

/** A value with one variant per supported locale. */
export type Localized<T = string> = Record<Locale, T>;

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/** Where the work came from: the projects page groups by it, in this order. */
export const projectCategories = ["academic", "client", "personal"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

/** in-validation: built, under review by the client, not published yet. */
export type ProjectStatus = "completed" | "in-progress" | "in-validation" | "archived";

export interface ProjectImage {
  /** Path under /public. */
  src: string;
  alt: Localized;
  caption?: Localized;
  /**
   * Composed artwork (a diagram, a code card, an abstract cover) rather than
   * a capture of the running software. The UI labels it as such, so it can
   * never be mistaken for a real screenshot.
   */
  illustration?: boolean;
  /**
   * A capture of the real software running on a synthetic demo dataset
   * (generated data, never client data). The UI labels it as such.
   */
  synthetic?: boolean;
}

/** Muted MP4 with a poster. Loads nothing until the visitor presses play. */
export interface ProjectVideo {
  /** Paths under /public. */
  src: string;
  poster: string;
  width: number;
  height: number;
  /** Whole seconds, shown in the caption. */
  duration: number;
  /** What happens on screen: the text alternative, since there is no audio. */
  description: Localized;
}

/**
 * A schematic of how a system fits together, drawn by the site in place of
 * a screenshot when none exists. Built only from what the project entry
 * already says: never add a layer the owner has not described.
 */
export interface ArchitectureDiagram {
  /** Left to right: what the user sees, the server, the data. */
  layers: { title: Localized; stack: string; items: Localized<string[]> }[];
  /** A third-party service the server calls. */
  external?: { title: Localized; note: Localized };
}

/**
 * One entry in src/content/projects.ts. Every optional field maps to a
 * case-study section that is simply omitted when the field is absent:
 * never fill one with guesses.
 */
export interface Project {
  /** URL segment: /[locale]/projects/[slug]. Must be unique. */
  slug: string;
  title: Localized;
  /** One line, shown under the title everywhere. */
  summary: Localized;
  /** Overview paragraph for the case study. */
  description: Localized;
  /** Technologies of the application, not a claim of skill: see `contribution`. */
  technologies: string[];
  category: ProjectCategory;
  /** When the work happened, as written on the résumé: "Ago a dez 2026". */
  period: Localized;
  /** Shown in "Selected work" on the home page, in `order`. */
  featured: boolean;
  /** Ascending sort order across the site; keep each category contiguous. */
  order: number;
  status: ProjectStatus;
  /** `draft` hides the project from every public page, sitemap included. */
  visibility: "public" | "draft";
  /**
   * Identity color (hex) for the project's panels and markers. Decorative
   * only, never used for text.
   */
  accent?: string;
  /** Omit until real images exist: the UI shows a labelled placeholder. */
  cover?: ProjectImage;
  /** Drawn instead of the placeholder when there is no cover. */
  diagram?: ArchitectureDiagram;
  gallery: ProjectImage[];
  /** A screen recording of the real app, shown above the narrative. */
  video?: ProjectVideo;
  /** Omit for private repositories, a 404 link costs more than no link. */
  repositoryUrl?: string;
  /** Client work whose source stays private: the case study says so, plainly. */
  privateSource?: boolean;
  demoUrl?: string;
  /** What Henrique himself did, apart from the team and the tooling. */
  contribution: {
    description: Localized;
    links?: { href: string; label: Localized }[];
  };
  context?: Localized;
  problem?: Localized;
  objective?: Localized;
  /** How the application works, shown as "Como funciona". */
  solution?: Localized;
  architecture?: Localized;
  features?: Localized<string[]>;
  decisions?: Localized<string[]>;
  challenges?: Localized<string[]>;
  /** Verifiable outcomes only: never invented metrics. */
  results?: Localized<string[]>;
  learnings?: Localized;
  /** Planned work, as the repository itself lists it. Never speculation. */
  nextSteps?: Localized<string[]>;
}

/* ------------------------------------------------------------------ */
/* Timeline, skills, services                                          */
/* ------------------------------------------------------------------ */

/** Projects use the project categories, so they are never read as jobs. */
export type TimelineKind = "degree" | "exchange" | "school" | ProjectCategory;

/** The timeline's groups, in display order. */
export type TimelineGroup = "education" | "exchange" | ProjectCategory;

export interface TimelineItem {
  id: string;
  kind: TimelineKind;
  group: TimelineGroup;
  period: Localized;
  title: Localized;
  place: Localized;
  ongoing?: boolean;
  /** One or two plain sentences, taken from what the site already says. */
  description?: Localized;
  /** Case study that came out of this entry. */
  projectSlug?: string;
  /** Optional attached document (e.g. a diploma) opened in a lightbox. */
  image?: { src: string; alt: Localized; width: number; height: number };
}

/** Technologies of the skills section, by group. Names stay as written. */
export interface SkillGroup {
  id: "languages" | "web" | "databases" | "tools";
  items: string[];
}

/** What was learned at university, by subject area. */
export interface CourseArea {
  id: "programming" | "computing" | "data" | "engineering" | "quality" | "management";
  items: Localized[];
}

export interface Service {
  id: string;
  title: Localized;
  description: Localized;
}
