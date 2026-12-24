import { expect, test } from "./fixtures";

const PAGES = [
  { link: "Home", path: "/" },
  { link: "About me", path: "/about" },
  { link: "Contact", path: "/contact" },
];

const GALLERIES = [
  { link: "Charles's build", path: "/galleries/charles" },
  { link: "Tim's build", path: "/galleries/tim" },
  { link: "Red trike", path: "/galleries/red-trike" },
  { link: "Roth body", path: "/galleries/roth-body" },
  { link: "Twin turbo", path: "/galleries/twin-turbo" },
  { link: "Miscellaneous", path: "/galleries/misc" },
];

test.describe("Navbar", () => {
  for (const { link, path } of PAGES) {
    test(`"${link}" leads to ${path}`, async ({ page }) => {
      await page.goto("/galleries/misc");
      await page.getByRole("navigation").getByRole("link", { name: link, exact: true }).click();
      await expect(page).toHaveURL(path);
    });
  }

  test("the logo leads home", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("navigation").getByRole("link", { name: "Trike World Ltd." }).click();
    await expect(page).toHaveURL("/");
  });

  test.describe("Galleries dropdown", () => {
    // Bulma hides a spaced navbar's dropdown by making it transparent, which
    // Playwright still counts as visible, so these look at the opacity.
    test("opens on hover and closes again", async ({ page }) => {
      await page.goto("/");
      const nav = page.getByRole("navigation");
      const dropdown = nav.locator(".navbar-dropdown");

      await expect(dropdown).toHaveCSS("opacity", "0");
      await nav.getByText("Galleries", { exact: true }).hover();
      await expect(dropdown).toHaveCSS("opacity", "1");
      await expect(dropdown.getByRole("link")).toHaveText(GALLERIES.map(({ link }) => link));

      await page.getByRole("contentinfo").hover();
      await expect(dropdown).toHaveCSS("opacity", "0");
    });

    test("opens when tabbed into", async ({ page }) => {
      await page.goto("/");
      const nav = page.getByRole("navigation");
      await nav.getByRole("link", { name: "Contact" }).focus();
      await page.keyboard.press("Tab");
      await expect(nav.getByRole("link", { name: GALLERIES[0].link })).toBeFocused();
      await expect(nav.locator(".navbar-dropdown")).toHaveCSS("opacity", "1");
    });
  });

  for (const { link, path } of GALLERIES) {
    test(`the galleries dropdown leads to ${path}`, async ({ page }) => {
      await page.goto("/");
      const nav = page.getByRole("navigation");
      await nav.getByText("Galleries", { exact: true }).hover();
      await nav.getByRole("link", { name: link, exact: true }).click();
      await expect(page).toHaveURL(path);
    });
  }

  test("stays at the top while the page scrolls", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await expect(page.getByRole("navigation")).toBeInViewport({ ratio: 1 });
  });
});
