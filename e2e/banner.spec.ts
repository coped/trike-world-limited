import { expect, test } from "./fixtures";

const BANNERS = [
  { path: "/", image: "home_images/" },
  { path: "/about", image: "about_images/" },
  { path: "/contact", image: "contact_images/" },
];

test.describe("Banner", () => {
  for (const { path, image } of BANNERS) {
    test(`${path} has its own background photo`, async ({ page }) => {
      await page.goto(path);
      const banner = page.locator("#banner");
      await expect(banner).toBeVisible();
      await expect(banner).toHaveCSS("background-image", new RegExp(image));
    });
  }

  test("follows client-side navigation", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation").getByRole("link", { name: "About me" }).click();
    await expect(page).toHaveURL("/about");
    await expect(page.locator("#banner")).toHaveCSS("background-image", /about_images\//);

    await page.getByRole("complementary").getByRole("link", { name: /red trike/i }).click();
    await expect(page).toHaveURL("/galleries/red-trike");
    await expect(page.locator("#banner")).toHaveCount(0);
  });

  test("is left out of the not-found page", async ({ page }) => {
    await page.goto("/no-such-page");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#banner")).toHaveCount(0);
  });
});
