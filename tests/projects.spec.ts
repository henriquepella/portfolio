import { expect, test, type Page } from "@playwright/test";
import { getNextProject, publicProjects } from "@/content/projects";

const cards = (page: Page) => page.locator("main article");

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

    // Scroll so lazy images load, then require every image to have decoded.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForLoadState("networkidle");
    const broken = await page.locator("main img").evaluateAll((imgs) =>
      (imgs as HTMLImageElement[])
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src")),
    );
    expect(broken).toEqual([]);

    const next = getNextProject(project.slug);
    await page.getByRole("link", { name: new RegExp(next.title.pt) }).last().click();
    await expect(page).toHaveURL(new RegExp(`/pt/projects/${next.slug}$`));
  });
}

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
