import { expect, test } from "@playwright/test";
import { publicProjects } from "@/content/projects";

const routes = ["", "/projects", "/about", "/contact", "/projects/fluxo"];

for (const locale of ["pt", "en"] as const) {
  for (const route of routes) {
    const path = `/${locale}${route}`;
    test(`metadata: ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", locale === "pt" ? "pt-BR" : "en");
      await expect(page).toHaveTitle(/Henrique Pella/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
      for (const [lang, target] of [
        ["pt-BR", `/pt${route}`],
        ["en", `/en${route}`],
        ["x-default", `/pt${route}`],
      ]) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${lang}"]`)).toHaveAttribute(
          "href",
          new RegExp(`${target}$`),
        );
      }
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https?:\/\//);
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    });
  }
}

test("Person JSON-LD is valid JSON", async ({ page }) => {
  await page.goto("/pt");
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  const data = JSON.parse(raw ?? "");
  expect(data["@type"]).toBe("Person");
  expect(data.name).toBe("Henrique Aguiar de Souza Pella");
});

test("sitemap lists every localized page", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(urls).toHaveLength((4 + publicProjects.length) * 2);
  expect(urls).toContain("/en/projects/fluxo");
});

test("robots allows crawling outside preview deployments", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toContain("Allow: /");
  expect(body).toContain("Sitemap:");
});

test("Open Graph image renders", async ({ request }) => {
  for (const locale of ["pt", "en"]) {
    const res = await request.get(`/${locale}/opengraph-image`);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
  }
});

test("icons are served", async ({ request }) => {
  for (const [path, type] of [
    ["/favicon.ico", "image/x-icon"],
    ["/icon.svg", "image/svg+xml"],
    ["/apple-icon.png", "image/png"],
  ]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"], path).toBe(type);
  }
});

test("security headers are sent", async ({ request }) => {
  const headers = (await request.get("/pt")).headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["strict-transport-security"]).toContain("max-age=");
  expect(headers["x-powered-by"]).toBeUndefined();
});
