import { expect, PHONE, test } from "./fixtures";

const GALLERIES = [
  { label: "Charles's build", path: "/galleries/charles" },
  { label: "Tim's build", path: "/galleries/tim" },
  { label: "Red trike", path: "/galleries/red-trike" },
  { label: "Roth body", path: "/galleries/roth-body" },
  { label: "Twin turbo", path: "/galleries/twin-turbo" },
  { label: "Miscellaneous", path: "/galleries/misc" },
];

test.describe("GalleryMenu", () => {
  test("lists every gallery with a label", async ({ page }) => {
    await page.goto("/");
    const menu = page.getByRole("complementary", { name: "Galleries" });
    await expect(menu.getByRole("link")).toHaveCount(GALLERIES.length);
    await expect(menu.locator(".menu-label")).toHaveText(GALLERIES.map(({ label }) => label));
  });

  for (const { label, path } of GALLERIES) {
    test(`the "${label}" photo leads to ${path}`, async ({ page }) => {
      await page.goto("/");
      await page.getByRole("complementary").locator(`a[href="${path}"]`).click();
      await expect(page).toHaveURL(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(label);
    });
  }

  test.describe("on a phone", () => {
    test.use({ viewport: PHONE });

    test("is hidden", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("aside.menu")).toBeHidden();
    });
  });
});
