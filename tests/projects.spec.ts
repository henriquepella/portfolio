import { expect, test, type Page } from "@playwright/test";
import { getNextProject, publicProjects } from "@/content/projects";
import { fill, getDictionary } from "@/content/translations";

const cards = (page: Page) => page.locator("main article");
// Projects are not labelled by origin or type (owner's decision).
const classification = /\b(Freelancer|Acadêmico|Pessoal|Projeto de estudo|Tipo|IA aplicada)\b/;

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
    await expect(page.locator("main dl").first()).not.toContainText(classification);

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

test("the Fluxo demo video is described and downloads nothing until played", async ({ page, request }) => {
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
  await page.waitForLoadState("networkidle");
  expect(mp4Requests).toEqual([]);

  const response = await request.get(video.src);
  expect(response.headers()["content-type"]).toBe("video/mp4");
  expect((await response.body()).length).toBeLessThan(5_000_000);
});

for (const locale of ["pt", "en"] as const) {
  test(`geospatial case study labels synthetic captures and names no client: ${locale}`, async ({ page, request }) => {
    const t = getDictionary(locale).projects;
    const project = publicProjects.find((p) => p.slug === "geoespacial")!;
    // Every capture of this project runs on the synthetic demo dataset.
    expect(project.cover?.synthetic).toBe(true);
    expect(project.gallery.every((image) => image.synthetic)).toBe(true);
    // The repository stays unlinked until its exposure is reviewed.
    expect(project.repositoryUrl).toBeUndefined();

    const html = await (await request.get(`/${locale}/projects/geoespacial`)).text();
    expect(html).not.toMatch(/aldino/i);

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

test("cards show year and the main stack, with no project classification", async ({ page }) => {
  const dict = getDictionary("pt").projects;
  await page.goto("/pt/projects");
  for (const project of publicProjects) {
    const card = cards(page).filter({ has: page.getByRole("heading", { name: project.title.pt }) });
    await expect(card, project.slug).not.toContainText(classification);
    if (project.year) await expect(card, project.slug).toContainText(String(project.year));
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
