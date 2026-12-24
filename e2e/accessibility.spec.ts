import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { PUBLIC_PATHS } from "@/lib/site";
import { expect, hydrated, PHONE, test } from "./fixtures";

/** WCAG 2.2 levels A and AA. axe tags each rule only with the version that introduced it. */
const WCAG_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/** Scans the page as it is now. A failure lists each broken rule and the elements that break it. */
async function expectNoViolations(page: Page): Promise<void> {
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_AA).analyze();
  expect(
    violations.map(({ id, help, helpUrl, nodes }) => ({
      rule: `${id}: ${help}`,
      helpUrl,
      elements: nodes.map((node) => node.html),
    })),
  ).toEqual([]);
}

test.describe("Accessibility", () => {
  for (const path of PUBLIC_PATHS) {
    test(`${path} has no WCAG A or AA violations`, async ({ page }) => {
      await page.goto(path);
      await expectNoViolations(page);
    });
  }

  test("the not-found page has no violations", async ({ page }) => {
    await page.goto("/no-such-page");
    await expectNoViolations(page);
  });

  test("the open galleries dropdown has no violations", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation");
    await nav.getByText("Galleries", { exact: true }).hover();
    // Half-faded text would fail the contrast rule.
    await expect(nav.locator(".navbar-dropdown")).toHaveCSS("opacity", "1");
    await expectNoViolations(page);
  });

  test.describe("on a phone", () => {
    test.use({ viewport: PHONE });

    for (const path of PUBLIC_PATHS) {
      test(`${path} has no WCAG A or AA violations`, async ({ page }) => {
        await page.goto(path);
        await expectNoViolations(page);
      });
    }

    test("the open menu has no violations", async ({ page }) => {
      await page.goto("/");
      const burger = await hydrated(page.getByRole("button", { name: "Menu" }));
      await burger.click();
      await expect(page.locator("#navbar-options")).toBeVisible();
      await expectNoViolations(page);
    });
  });
});
