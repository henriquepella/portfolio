import { expect, test } from "@playwright/test";

test.describe("locale routing", () => {
  test.describe("Portuguese browser", () => {
    test.use({ locale: "pt-BR" });
    test("/ redirects to /pt", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL(/\/pt$/);
      await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    });
  });

  test.describe("English browser", () => {
    test.use({ locale: "en-US" });
    test("/ redirects to /en and keeps the path", async ({ page }) => {
      await page.goto("/projects");
      await expect(page).toHaveURL(/\/en\/projects$/);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
    });
  });

  test("switching language keeps the page and is remembered", async ({ page }) => {
    await page.goto("/pt/projects/fluxo");
    await page.getByRole("link", { name: "Switch to English" }).click();
    await expect(page).toHaveURL(/\/en\/projects\/fluxo$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Fluxo");

    await page.goto("/about");
    await expect(page).toHaveURL(/\/en\/about$/);
  });
});

test("primary navigation marks the current page", async ({ page }) => {
  await page.goto("/pt");
  const nav = page.getByRole("navigation", { name: "Navegação principal" }).first();
  await nav.getByRole("link", { name: "Projetos" }).click();
  await expect(page).toHaveURL(/\/pt\/projects$/);
  await expect(nav.getByRole("link", { name: "Projetos" })).toHaveAttribute("aria-current", "page");
  await expect(nav.getByRole("link", { name: "Início" })).not.toHaveAttribute("aria-current", "page");
});

test("skip link moves focus to the main content", async ({ page, browserName }) => {
  await page.goto("/pt");
  const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
  // Safari's default Tab skips links (Option+Tab reaches them, and Playwright's
  // WebKit can't send that), so there the tab order is left to the other browsers.
  if (browserName === "webkit") await skip.focus();
  else await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main")).toBeFocused();
});

test("theme toggle switches and persists", async ({ page }) => {
  await page.goto("/pt");
  const html = page.locator("html");
  await expect(html).toHaveClass(/\bdark\b/);

  await page.getByRole("button", { name: "Ativar tema claro" }).click();
  await expect(html).not.toHaveClass(/\bdark\b/);

  await page.reload();
  await expect(html).not.toHaveClass(/\bdark\b/);
  await expect(page.getByRole("button", { name: "Ativar tema escuro" })).toBeVisible();
});

test("résumé downloads in the page language", async ({ page }) => {
  for (const [path, file] of [
    ["/pt", "Curriculo_Henrique_Pella_PT.pdf"],
    ["/en", "Resume_Henrique_Pella_EN.pdf"],
  ] as const) {
    await page.goto(path);
    const link = page.locator("header").getByRole("link", { name: /Currículo|Resume/ });
    const [download] = await Promise.all([page.waitForEvent("download"), link.click()]);
    expect(download.suggestedFilename()).toBe(file);
  }
});

test("external links open safely in a new tab", async ({ page }) => {
  for (const path of ["/pt", "/pt/contact", "/pt/projects/fluxo", "/en/about"]) {
    await page.goto(path);
    const links = page.locator('a[target="_blank"]');
    expect(await links.count(), path).toBeGreaterThan(0);
    for (const rel of await links.evaluateAll((els) => els.map((el) => el.getAttribute("rel")))) {
      expect(rel).toContain("noopener");
      expect(rel).toContain("noreferrer");
    }
  }
});

test("pages and client-side navigation log no errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));

  for (const path of ["/pt", "/pt/projects", "/pt/projects/geoespacial", "/en/about", "/pt/contact"]) {
    await page.goto(path);
  }
  // Client navigation renders the pages' JSON-LD scripts through React.
  await page.goto("/pt");
  const nav = page.getByRole("navigation", { name: "Navegação principal" }).first();
  await nav.getByRole("link", { name: "Sobre" }).click();
  await expect(page).toHaveURL(/\/pt\/about$/);
  await nav.getByRole("link", { name: "Projetos" }).click();
  await page.getByRole("heading", { name: "Fluxo" }).getByRole("link").click();
  await expect(page).toHaveURL(/\/pt\/projects\/fluxo$/);

  // A theme change while the window resizes used to reject the transition.
  await page.getByRole("button", { name: "Ativar tema claro" }).click();
  await page.setViewportSize({ width: 800, height: 700 });
  await page.waitForTimeout(500);
  expect(errors).toEqual([]);
});

test.describe("404", () => {
  for (const path of ["/pt/nao-existe", "/en/projects/nope", "/qualquer-coisa"]) {
    test(`${path} answers 404 with a way back`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada.");
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await page.getByRole("link", { name: "Back to home" }).click();
      await expect(page).toHaveURL(/\/en$/);
    });
  }
});

test("mobile menu opens, navigates and closes @mobile", async ({ page, isMobile }) => {
  test.skip(!isMobile, "menu is only shown below the md breakpoint");
  await page.goto("/pt");
  await page.getByRole("button", { name: "Abrir menu" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir menu" })).toBeFocused();

  await page.getByRole("button", { name: "Abrir menu" }).click();
  await dialog.getByRole("link", { name: "Sobre" }).click();
  await expect(page).toHaveURL(/\/pt\/about$/);
  await expect(dialog).toBeHidden();
});
