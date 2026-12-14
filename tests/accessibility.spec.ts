import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/pt",
  "/en",
  "/pt/projects",
  "/pt/projects/fluxo",
  "/pt/projects/demandatrack",
  "/pt/projects/aquacultura-brasil",
  "/en/projects/lp-veiculos",
  "/en/about",
  "/pt/contact",
  "/pt/nao-existe",
];

// Automated WCAG 2.2 AA checks in both themes. They catch contrast, names,
// landmarks and ARIA misuse; keyboard flow is covered in navigation.spec.ts.
for (const theme of ["dark", "light"] as const) {
  test.describe(`axe, ${theme} theme`, () => {
    test.use({ reducedMotion: "reduce" });
    test.beforeEach(async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
    });

    for (const path of pages) {
      test(path, async ({ page }) => {
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        const summary = violations.map(
          (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
        );
        expect(summary).toEqual([]);
      });
    }
  });
}
