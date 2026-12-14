import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

/**
 * Runs against the production build (`npm run build` first): that is what
 * ships, and the dev server's on-demand compilation makes timings flaky.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    {
      name: "mobile",
      use: { ...devices["Pixel 7"] },
      // Layout-only checks; logic is covered once on desktop.
      grep: /@mobile/,
    },
    // Opt-in: ALL_BROWSERS=1 npm test, after `npx playwright install firefox webkit`.
    ...(process.env.ALL_BROWSERS
      ? [
          { name: "firefox", use: { ...devices["Desktop Firefox"] } },
          { name: "webkit", use: { ...devices["Desktop Safari"] } },
        ]
      : []),
  ],
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}/pt`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
