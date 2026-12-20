import { expect, test } from "@playwright/test";
import { publicProjects } from "@/content/projects";

const pages = ["/pt", "/pt/projects", "/pt/projects/fluxo", "/en/about", "/pt/contact"];
const widths = [320, 360, 375, 390, 430, 768, 1024, 1366, 1440, 1920, 2560];

test.describe("responsive layout", () => {
  for (const width of widths) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of pages) {
        await page.goto(path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }

  test("every case study fits a 320px screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    for (const project of publicProjects) {
      for (const locale of ["pt", "en"]) {
        await page.goto(`/${locale}/projects/${project.slug}`);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${locale}/${project.slug}`).toBeLessThanOrEqual(0);
      }
    }
  });

  test("pages render without overflow on a phone @mobile", async ({ page }) => {
    for (const path of pages) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
});

test.describe("motion", () => {
  test("reduced motion: nothing animates and content is visible", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/pt");
    const running = await page.evaluate(() => document.getAnimations().length);
    expect(running).toBe(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Projetos selecionados." })).toBeVisible();
  });

  test("hero entrance settles fully visible", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/pt");
    const line = page.locator(".mask-line > span").first();
    // The entrance must finish well under two seconds and end in place.
    await expect
      .poll(() => line.evaluate((el) => getComputedStyle(el).transform), { timeout: 2_000 })
      .toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  });

  test("content is readable with JavaScript disabled", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/pt");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#projetos article")).toHaveCount(6);
    await expect(page.getByRole("link", { name: "henriquepella34@gmail.com" }).first()).toBeVisible();
    await context.close();
  });
});

test("GitHub block shows real numbers or a plain fallback, never zero", async ({ page }) => {
  await page.goto("/pt/about");
  const section = page.locator('section[aria-labelledby="github-title"]');
  const unavailable = section.getByText("Os dados do GitHub não estão disponíveis agora.");
  if (await unavailable.isVisible()) return;
  const count = Number(await section.locator("dd").first().innerText());
  expect(count).toBeGreaterThan(0);
});
