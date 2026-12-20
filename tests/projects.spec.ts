import { expect, test, type Page } from "@playwright/test";
import { featuredProjects, getNextProject, projectsIn, publicProjects } from "@/content/projects";
import { timeline } from "@/content/timeline";
import { fill, getDictionary } from "@/content/translations";
import { projectCategories } from "@/types/content";

const cards = (page: Page) => page.locator("main article");
// Projects are grouped as academic, client or personal (owner's brief,
// 2026-12-19). These labels were dropped and must not come back.
const oldLabels = /\b(Freelancer|Freelance|Projeto de estudo|Tipo|IA aplicada)\b/;

test("project list works without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/pt/projects");
  await expect(cards(page)).toHaveCount(publicProjects.length);
  await context.close();
});

for (const project of publicProjects) {
  test(`case study renders: ${project.slug}`, async ({ page }) => {
    await page.goto(`/pt/projects/${project.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(project.title.pt);
    const facts = page.locator("main dl").first();
    await expect(facts).toContainText(getDictionary("pt").timeline.kinds[project.category]);
    await expect(facts).toContainText(project.period.pt);
    await expect(facts).not.toContainText(oldLabels);
    await expect(page.getByRole("heading", { name: "Minha contribuição" })).toBeVisible();

    // Bring each lazy image into view (Firefox only loads them close to the
    // viewport), then require every image to have decoded.
    for (const img of await page.locator("main img").all()) await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        page.locator("main img").evaluateAll((imgs) =>
          (imgs as HTMLImageElement[])
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.getAttribute("src")),
        ),
      )
      .toEqual([]);

    const next = getNextProject(project.slug);
    await page.getByRole("link", { name: new RegExp(next.title.pt) }).last().click();
    await expect(page).toHaveURL(new RegExp(`/pt/projects/${next.slug}$`));
  });
}

test("the Fluxo demo video is described and downloads nothing until played", async ({ page, request, browserName }) => {
  // Playwright's Windows WebKit plays media through Windows Media Foundation, which ignores
  // preload="none" and fetches the file outside the browser's network stack, unseen by
  // page.on("request"). Safari uses another media backend. Expected to fail there, so the
  // run reports it if that engine ever starts honoring preload.
  test.fail(browserName === "webkit" && process.platform === "win32", "Media Foundation ignores preload=none");
  const video = publicProjects.find((p) => p.slug === "fluxo")!.video!;
  const mp4Requests: string[] = [];
  page.on("request", (r) => r.url().endsWith(".mp4") && mp4Requests.push(r.url()));
  await page.goto("/pt/projects/fluxo");
  const player = page.locator("main video");
  await expect(player).toHaveAttribute("preload", "none");
  await expect(player).toHaveAttribute("poster", video.poster);
  expect(await player.getAttribute("autoplay")).toBeNull();
  expect(await player.evaluate((v: HTMLVideoElement) => v.controls)).toBe(true);
  await expect(page.getByText(video.description.pt)).toBeVisible();
  // The element settles idle and holds no media data: the browser chose not to fetch.
  await expect(player).toHaveJSProperty("networkState", 1); // NETWORK_IDLE
  await expect(player).toHaveJSProperty("readyState", 0); // HAVE_NOTHING
  expect(mp4Requests).toEqual([]);

  const response = await request.get(video.src);
  expect(response.headers()["content-type"]).toBe("video/mp4");
  expect((await response.body()).length).toBeLessThan(5_000_000);
});

for (const locale of ["pt", "en"] as const) {
  test(`geospatial case study labels synthetic captures and links no repository: ${locale}`, async ({ page, request }) => {
    const t = getDictionary(locale).projects;
    const project = publicProjects.find((p) => p.slug === "geoespacial")!;
    // Every capture of this project runs on the synthetic demo dataset.
    expect(project.cover?.synthetic).toBe(true);
    expect(project.gallery.every((image) => image.synthetic)).toBe(true);
    // The repository stays unlinked until its exposure is reviewed.
    expect(project.repositoryUrl).toBeUndefined();

    // Named as the owner's résumés name it; the repository itself stays unlinked.
    const html = await (await request.get(`/${locale}/projects/geoespacial`)).text();
    expect(html).not.toMatch(/github\.com\/henriquepella\/aldino/i);

    await page.goto(`/${locale}/projects/geoespacial`);
    await expect(page.getByText(t.syntheticNote)).toBeVisible();
    const captions = page.locator("#gallery-title ~ ul figcaption");
    await expect(captions).toHaveCount(project.gallery.length);
    for (const caption of await captions.all()) await expect(caption).toContainText(t.synthetic);
    await expect(page.locator("main a[href*=\"github.com\"]")).toHaveCount(0);

    // The card in the list carries the same tag.
    await page.goto(`/${locale}/projects`);
    await expect(page.locator("main article", { hasText: project.title[locale] })).toContainText(t.synthetic);
  });
}

test("the list groups projects by category, each card with its period and main stack", async ({ page }) => {
  const dictionary = getDictionary("pt");
  const dict = dictionary.projects;
  await page.goto("/pt/projects");
  for (const category of projectCategories) {
    const section = page.locator(`main section[aria-labelledby="${category}-title"]`);
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(dictionary.timeline.groups[category]);
    await expect(section.locator("article")).toHaveCount(projectsIn(category).length);
  }
  for (const project of publicProjects) {
    const card = cards(page).filter({ has: page.getByRole("heading", { name: project.title.pt, exact: true }) });
    await expect(card, project.slug).not.toContainText(oldLabels);
    await expect(card, project.slug).toContainText(project.period.pt);
    const techs = card.getByRole("list", { name: dict.sections.technologies }).getByRole("listitem");
    const hidden = project.technologies.length - 4;
    await expect(techs, project.slug).toHaveCount(Math.min(project.technologies.length, 4) + (hidden > 0 ? 1 : 0));
    if (hidden > 0) await expect(techs.last()).toContainText(fill(dict.moreTechLabel, { count: hidden }));
  }
});

test("back link returns to the project's place in the list", async ({ page }) => {
  const last = publicProjects[publicProjects.length - 1];
  await page.goto(`/pt/projects/${last.slug}`);
  await page.getByRole("link", { name: "Todos os projetos" }).click();
  await expect(page).toHaveURL(new RegExp(`/pt/projects#${last.slug}$`));
  await expect(page.locator(`#${last.slug}`)).toBeInViewport();
});

test("planned work is shown as next steps, not as done", async ({ page }) => {
  for (const project of publicProjects.filter((p) => p.nextSteps)) {
    await page.goto(`/pt/projects/${project.slug}`);
    await expect(page.getByRole("heading", { name: "Próximos passos" }), project.slug).toBeVisible();
  }
});

test("gallery lightbox opens, closes on Escape and returns focus", async ({ page }) => {
  await page.goto("/pt/projects/fluxo");
  const trigger = page.getByRole("button", { name: /^Ampliar imagem/ }).first();
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("img")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

// Client work added at the owner's request: real captures, both languages,
// honest status and nothing that points at private code or private URLs.
const clientSlugs = ["aquacultura-brasil", "lp-veiculos"];

for (const locale of ["pt", "en"] as const) {
  test(`${locale}: client case studies show their status, a private-source note and no private links`, async ({ page, request }) => {
    const t = getDictionary(locale).projects;
    for (const slug of clientSlugs) {
      const project = publicProjects.find((p) => p.slug === slug)!;
      expect(project.repositoryUrl, slug).toBeUndefined();
      expect(project.demoUrl, slug).toBeUndefined();

      const html = await (await request.get(`/${locale}/projects/${slug}`)).text();
      expect(html, slug).not.toMatch(/henriquepella\/(lp-veiculos|aquacultura-brasil)|localhost|127\.0\.0\.1|\.env\b/);

      await page.goto(`/${locale}/projects/${slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(project.title[locale]);
      await expect(page.locator("main dl").first()).toContainText(t.status["completed"]);
      await expect(page.getByText(t.privateSource)).toBeVisible();
      await expect(page.locator("main a[href*=\"github.com\"]")).toHaveCount(0);
      await expect(page.locator("section[aria-labelledby=\"gallery-title\"] figure")).toHaveCount(project.gallery.length);
    }
  });

  test(`${locale}: Trajetória links each client experience to its case study`, async ({ page }) => {
    const dict = getDictionary(locale);
    await page.goto(`/${locale}/about`);
    for (const slug of clientSlugs) {
      const item = timeline.find((i) => i.projectSlug === slug)!;
      expect(item.kind, slug).toBe("client");
      const link = page.locator(`main a[href="/${locale}/projects/${slug}"]`, { hasText: dict.timeline.viewProject });
      await expect(link, slug).toHaveCount(1);
      await expect(page.locator("main")).toContainText(item.place[locale]);
    }
    await page.locator(`main a[href="/${locale}/projects/lp-veiculos"]`).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/projects/lp-veiculos$`));
  });
}

test("home features six projects with their category and every project stays listed", async ({ page }) => {
  const kinds = getDictionary("pt").timeline.kinds;
  await page.goto("/pt");
  const featured = page.locator("#projetos article");
  await expect(featured).toHaveCount(6);
  for (const [i, project] of featuredProjects.entries()) {
    await expect(featured.nth(i)).toContainText(project.title.pt);
    await expect(featured.nth(i)).toContainText(kinds[project.category]);
  }

  await page.goto("/pt/projects");
  const earlier = ["fluxo", "demandatrack", "geoespacial", "fut360", "registro-riscos", "biblioteca-java", "aurora-assistente"];
  for (const slug of [...clientSlugs, ...earlier]) await expect(page.locator(`#${slug}`), slug).toHaveCount(1);
});
