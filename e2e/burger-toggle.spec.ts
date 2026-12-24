import { expect, hydrated, PHONE, test } from "./fixtures";

test.describe("BurgerToggle", () => {
  test.describe("on a phone", () => {
    test.use({ viewport: PHONE });

    test("opens and closes the menu", async ({ page }) => {
      await page.goto("/");
      const burger = await hydrated(page.getByRole("button", { name: "Menu" }));
      const menu = page.locator("#navbar-options");

      await expect(burger).toHaveAttribute("aria-controls", "navbar-options");
      await expect(burger).toHaveAttribute("aria-expanded", "false");
      await expect(menu).toBeHidden();

      await burger.click();
      await expect(burger).toHaveAttribute("aria-expanded", "true");
      await expect(menu).toBeVisible();

      await burger.click();
      await expect(burger).toHaveAttribute("aria-expanded", "false");
      await expect(menu).toBeHidden();
    });

    test("works from the keyboard", async ({ page }) => {
      await page.goto("/");
      const burger = await hydrated(page.getByRole("button", { name: "Menu" }));
      await burger.press("Enter");
      await expect(page.locator("#navbar-options")).toBeVisible();
    });

    test("lists the galleries, and closes after a link is followed", async ({ page }) => {
      await page.goto("/");
      const burger = await hydrated(page.getByRole("button", { name: "Menu" }));
      await burger.click();
      await page.getByRole("navigation").getByRole("link", { name: "Tim's build" }).click();

      await expect(page).toHaveURL("/galleries/tim");
      await expect(page.locator("#navbar-options")).toBeHidden();
      await expect(burger).toHaveAttribute("aria-expanded", "false");
    });
  });

  test("is not shown on a desktop", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#navbar-options")).toBeVisible();
    await expect(page.getByRole("button", { name: "Menu" })).toBeHidden();
  });
});
