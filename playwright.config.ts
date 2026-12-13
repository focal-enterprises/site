import { defineConfig, devices } from "@playwright/test";

// CI installs Playwright's Chromium. Locally, point CHROME_PATH at an installed
// Chrome if the Playwright download isn't available.
const executablePath = process.env.CHROME_PATH || undefined;
// PORT lets two checkouts test side by side (another wrangler dev may hold 4321).
const PORT = Number(process.env.PORT) || 4321;

export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts", // tests/unit/*.test.ts run under node --test
  outputDir: "test-results",
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    launchOptions: { executablePath },
  },
  projects: [
    {
      // A low-cost Android phone: 360 px wide, touch, 2.75× screen.
      name: "phone",
      use: {
        ...devices["Galaxy S9+"],
        viewport: { width: 360, height: 780 },
        deviceScaleFactor: 2,
        browserName: "chromium",
      },
    },
    {
      name: "desktop",
      use: { viewport: { width: 1280, height: 800 }, browserName: "chromium" },
    },
  ],
  // Wrangler serves dist/ exactly as Cloudflare will: _headers, trailing-slash
  // handling and the 404 page included.
  webServer: {
    command: `npx wrangler dev --port ${PORT} --ip 127.0.0.1 --var ENQUIRY_MODE:test`,
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
