import { expect, test } from "@playwright/test";
import { publicProjects } from "@/content/projects";
import { siteConfig } from "@/content/site";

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

test("structured data parses and names the right entities", async ({ page }) => {
  const nodes = async (path: string) => {
    await page.goto(path);
    const raws = await page.locator('script[type="application/ld+json"]').allTextContents();
    return raws.flatMap((raw) => {
      const data = JSON.parse(raw);
      return (data["@graph"] ?? [data]) as Record<string, unknown>[];
    });
  };
  const home = await nodes("/pt");
  expect(home.find((n) => n["@type"] === "Person")?.name).toBe("Henrique Aguiar de Souza Pella");
  expect(home.map((n) => n["@type"])).toContain("WebSite");
  expect((await nodes("/pt/about")).map((n) => n["@type"])).toContain("ProfilePage");
  expect((await nodes("/en/projects/fluxo")).map((n) => n["@type"])).toEqual(
    expect.arrayContaining(["BreadcrumbList", "SoftwareSourceCode"]),
  );
});

test("old project URLs redirect to the renamed project", async ({ request }) => {
  for (const [from, to] of [
    ["/pt/projects/aldino", "/pt/projects/geoespacial"],
    ["/projects/aldino/lisa-map.webp", "/projects/geoespacial/lisa-map.webp"],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(res.headers()["location"], from).toBe(to);
  }
});

test("résumés are served as PDF", async ({ request }) => {
  for (const path of Object.values(siteConfig.cv)) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"], path).toBe("application/pdf");
  }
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
  expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
  expect(headers["strict-transport-security"]).toContain("max-age=");
  expect(headers["x-powered-by"]).toBeUndefined();
});
