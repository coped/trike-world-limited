import { defineConfig, devices } from "@playwright/test";

/** Not `npm run dev`'s 3000, so the tests can run beside it. */
const PORT = 3100;
const baseURL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { ...devices["Desktop Chrome"], baseURL, trace: "retain-on-failure" },
  // A production build, as visitors get it. A server that is already running is
  // never reused, because it could be serving a stale build.
  webServer: {
    command: `npx next build && npx next start -p ${PORT}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
