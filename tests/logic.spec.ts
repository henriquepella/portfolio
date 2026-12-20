import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { expect, test } from "@playwright/test";
import { featuredProjects, projects, projectsIn, publicProjects } from "@/content/projects";
import { HONEYPOT_FIELD, contactLimits, validateContact } from "@/lib/contact";
import { getGithubProfile } from "@/lib/github";
import { siteConfig } from "@/content/site";
import { courseAreas, skillGroups } from "@/content/skills";
import { timeline, timelineGroups } from "@/content/timeline";
import { projectCategories } from "@/types/content";
import { getDictionary } from "@/content/translations";

// Pure logic, no browser: content invariants, the shared contact validator
// and the GitHub fallback (its fetch runs on the server, out of reach of
// page.route, so it is exercised here with a stubbed fetch).

test.describe("project content", () => {
  test("slugs are unique and URL-safe", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });

  test("every public project is complete in both languages", () => {
    for (const p of publicProjects) {
      for (const locale of ["pt", "en"] as const) {
        expect(p.title[locale], `${p.slug} title.${locale}`).toBeTruthy();
        expect(p.summary[locale], `${p.slug} summary.${locale}`).toBeTruthy();
        expect(p.description[locale], `${p.slug} description.${locale}`).toBeTruthy();
      }
      expect(p.technologies.length, `${p.slug} technologies`).toBeGreaterThan(0);
    }
  });

  test("drafts are hidden and the home page features two projects of each category", () => {
    expect(publicProjects.every((p) => p.visibility === "public")).toBe(true);
    expect(featuredProjects.map((p) => p.slug)).toEqual([
      "demandatrack",
      "fut360",
      "lp-veiculos",
      "aquacultura-brasil",
      "fluxo",
      "aurora-assistente",
    ]);
    for (const category of projectCategories) {
      expect(featuredProjects.filter((p) => p.category === category), category).toHaveLength(2);
    }
  });

  test("every public project sits in exactly one category, each category is non-empty", () => {
    const grouped = projectCategories.flatMap((category) => projectsIn(category));
    expect(grouped.map((p) => p.slug).sort()).toEqual(publicProjects.map((p) => p.slug).sort());
    for (const category of projectCategories) expect(projectsIn(category).length, category).toBeGreaterThan(0);
  });

  test("every case study says what Henrique did, separately from the stack", () => {
    for (const p of publicProjects) {
      expect(p.contribution.description.pt && p.contribution.description.en, p.slug).toBeTruthy();
      expect(p.period.pt && p.period.en, `${p.slug} period`).toBeTruthy();
    }
  });

  test("every referenced image exists in /public", () => {
    for (const p of projects) {
      for (const image of [p.cover, ...p.gallery].filter(Boolean)) {
        const file = join(process.cwd(), "public", image!.src);
        expect(existsSync(file), `${p.slug}: ${image!.src}`).toBe(true);
        expect(image!.alt.pt && image!.alt.en, `${p.slug}: alt text`).toBeTruthy();
      }
    }
  });

  test("every referenced video and poster exists in /public", () => {
    for (const p of projects.filter((p) => p.video)) {
      for (const src of [p.video!.src, p.video!.poster]) {
        expect(existsSync(join(process.cwd(), "public", src)), `${p.slug}: ${src}`).toBe(true);
      }
      expect(p.video!.description.pt && p.video!.description.en, `${p.slug}: video description`).toBeTruthy();
    }
  });

  test("every file in public/projects is used by a project", () => {
    const used = new Set([
      ...projects.flatMap((p) => [p.cover, ...p.gallery]).flatMap((image) => (image ? [image.src] : [])),
      ...projects.flatMap((p) => (p.video ? [p.video.src, p.video.poster] : [])),
    ]);
    const dir = join(process.cwd(), "public", "projects");
    const files = readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => "/" + relative(join(process.cwd(), "public"), join(entry.parentPath, entry.name)).replaceAll("\\", "/"));
    expect(files.filter((file) => !used.has(file))).toEqual([]);
  });
});

test.describe("résumés", () => {
  // Chromium writes link annotations uncompressed, so the raw bytes are enough.
  for (const [locale, file] of Object.entries(siteConfig.cv)) {
    test(`${locale} résumé is one page, links its own locale and carries no share token`, () => {
      const pdf = readFileSync(join("public", file)).toString("latin1");
      expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
      const uris = [...pdf.matchAll(/\/URI \(([^)]*)\)/g)].map((m) => m[1]);
      expect(uris).toEqual(expect.arrayContaining([siteConfig.links.linkedin, siteConfig.links.github]));
      // The owner's résumés (2026-12-19) link the home and five case studies,
      // all in the résumé's own language. Renaming a slug would break them.
      const portfolio = uris.filter((u) => u.includes("henriquepella.com.br"));
      expect(portfolio).toContain(`https://www.henriquepella.com.br/${locale}`);
      const slugs = new Set(publicProjects.map((p) => p.slug));
      for (const u of portfolio) {
        const path = new URL(u).pathname.split("/").filter(Boolean);
        expect(path[0], u).toBe(locale);
        if (path[1]) {
          expect(path[1], u).toBe("projects");
          expect(slugs.has(path[2]), u).toBe(true);
        }
      }
      expect(pdf).not.toMatch(/_vercel_share|x-vercel-protection-bypass/);
    });
  }
});

const siteText = () =>
  JSON.stringify([projects, timeline, skillGroups, courseAreas, getDictionary("pt"), getDictionary("en"), siteConfig]);

// Owner's request: no em/en dashes or spaced hyphens as punctuation in any
// visible text. Hyphens inside words are fine.
test("visible text uses no dash punctuation", () => {
  expect(siteText().match(/.{0,30}(?:[\u2013\u2014]| - ).{0,30}/g)).toBeNull();
});

// Henrique is available full-time since 2026-12; the old afternoon-only
// availability must not come back anywhere, nor the freelancer title.
test("text carries no old availability and no freelancer title", () => {
  const text = siteText();
  expect(text.match(/.{0,30}(?:12h|18h|12:00|18:00|noon|12 ?PM|6 ?PM|meio per[ií]odo|part-time|part time|freelanc).{0,30}/gi)).toBeNull();
  for (const p of readdirSync("public/cv")) {
    expect(readFileSync(join("public/cv", p)).toString("latin1"), p).not.toMatch(/12h às 18h|12 PM to 6 PM|noon to 6/);
  }
});

test("skills list only what Henrique uses and studied, once each, in both languages", () => {
  const items = skillGroups.flatMap((g) => g.items);
  expect(new Set(items).size).toBe(items.length);
  for (const locale of ["pt", "en"] as const) {
    const learned = courseAreas.flatMap((a) => a.items.map((i) => i[locale]));
    expect(learned.every(Boolean), locale).toBe(true);
    expect(new Set(learned).size, locale).toBe(learned.length);
  }
  const removed = /^(React|Next\.js|TypeScript|Tailwind|Astro|NestJS|FastAPI|Prisma|Docker|PostgreSQL|SQLite|Oracle|Firebase|Kotlin|Spring Boot|PHP|R|Redis|GitHub Actions|Playwright|Jest|Pytest|Pandas|GeoPandas|NumPy|SciPy|PySAL|PyKrige)$/;
  expect(items.filter((i) => removed.test(i))).toEqual([]);
});

test("timeline groups are all used and project periods match their case studies", () => {
  expect(new Set(timeline.map((item) => item.group))).toEqual(new Set(timelineGroups));
  for (const item of timeline.filter((i) => i.projectSlug)) {
    const project = publicProjects.find((p) => p.slug === item.projectSlug);
    expect(project, item.id).toBeTruthy();
    expect(item.period, item.id).toEqual(project!.period);
    expect(item.group, item.id).toBe(project!.category);
  }
});

test.describe("résumés, client experience", () => {
  for (const [locale, file] of Object.entries(siteConfig.cv)) {
    test(`${locale} résumé does not link the private client repositories`, () => {
      const pdf = readFileSync(join("public", file)).toString("latin1");
      expect(pdf).not.toMatch(/henriquepella\/(lp-veiculos|aquacultura-brasil)/);
    });
  }
});

test.describe("client bundle", () => {
  // Runs against the build the suite already requires (npm run build).
  test("ships no source maps and no server-only variable names", () => {
    const dir = join(process.cwd(), ".next", "static");
    const files = readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile());
    expect(files.filter((e) => e.name.endsWith(".map")).map((e) => e.name)).toEqual([]);
    const leaks = files
      .filter((e) => e.name.endsWith(".js"))
      .filter((e) =>
        /GITHUB_TOKEN|FORMSUBMIT_ID|sourceMappingURL/.test(readFileSync(join(e.parentPath, e.name), "utf8")),
      )
      .map((e) => e.name);
    expect(leaks).toEqual([]);
  });
});

test.describe("contact validation", () => {
  const valid = {
    name: "Ana Souza",
    email: "ana@empresa.com",
    subject: "Vaga de desenvolvimento",
    message: "Olá, gostaria de conversar sobre uma vaga.",
  };

  test("accepts a valid message and trims it", () => {
    const { data, errors } = validateContact({ ...valid, name: "  Ana Souza  " });
    expect(errors).toEqual({});
    expect(data.name).toBe("Ana Souza");
  });

  test("flags each invalid field", () => {
    const { errors } = validateContact({ name: "A", email: "nope", subject: "", message: "short" });
    expect(errors).toEqual({
      name: "invalid",
      email: "invalid",
      subject: "invalid",
      message: "invalid",
    });
  });

  test("flags input over the limit as tooLong", () => {
    const { errors } = validateContact({
      ...valid,
      message: "x".repeat(contactLimits.message.max + 1),
    });
    expect(errors).toEqual({ message: "tooLong" });
  });

  test("ignores non-string input instead of throwing", () => {
    const { errors } = validateContact({ name: 42, email: null, [HONEYPOT_FIELD]: [] });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name", "subject"]);
  });
});

test.describe("GitHub data", () => {
  const realFetch = globalThis.fetch;
  test.afterEach(() => {
    globalThis.fetch = realFetch;
  });

  test("returns null, not zeros, when the API refuses", async () => {
    globalThis.fetch = async () => new Response("rate limited", { status: 403 });
    expect(await getGithubProfile()).toBeNull();
  });

  test("returns null when the network fails", async () => {
    globalThis.fetch = async () => {
      throw new TypeError("fetch failed");
    };
    expect(await getGithubProfile()).toBeNull();
  });

  test("returns null for an empty repository list", async () => {
    globalThis.fetch = async () => Response.json([]);
    expect(await getGithubProfile()).toBeNull();
  });

  test("counts owned repositories and their primary languages", async () => {
    globalThis.fetch = async () =>
      Response.json([
        { fork: false, language: "TypeScript" },
        { fork: false, language: "Java" },
        { fork: false, language: "TypeScript" },
        { fork: false, language: null },
        { fork: true, language: "Python" },
      ]);
    expect(await getGithubProfile()).toEqual({
      publicRepos: 4,
      languages: [
        { name: "TypeScript", count: 2 },
        { name: "Java", count: 1 },
      ],
    });
  });
});
