import { PUBLIC_PATHS } from "@/lib/site";
import { expect, PHONE, test } from "./fixtures";

test.describe("Root layout", () => {
  test("the skip link appears on the first Tab and moves focus past the navbar", async ({
    page,
  }) => {
    await page.goto("/");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).not.toBeInViewport();

    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();

    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();
  });

  for (const { name, script } of [
    { name: "Vercel Web Analytics", script: "/_vercel/insights/script.js" },
    { name: "Vercel Speed Insights", script: "/_vercel/speed-insights/script.js" },
  ]) {
    test(`loads ${name}`, async ({ page }) => {
      const request = page.waitForRequest((candidate) => candidate.url().endsWith(script));
      await page.goto("/");
      await request;
    });
  }

  test.describe("in a dark colour scheme", () => {
    test.use({ colorScheme: "dark" });

    test("keeps the light theme", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("html")).toHaveCSS("background-color", "rgb(255, 255, 255)");
    });
  });

  test.describe("on a phone", () => {
    test.use({ viewport: PHONE });

    for (const path of PUBLIC_PATHS) {
      test(`${path} does not scroll sideways`, async ({ page }) => {
        await page.goto(path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow).toBe(0);
      });
    }
  });
});
