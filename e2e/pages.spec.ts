import { PUBLIC_PATHS, SITE_URL, type PublicPath } from "@/lib/site";
import { expect, test } from "./fixtures";

// A Record, so adding a path to PUBLIC_PATHS without a line here fails the typecheck.
const PAGES: Record<PublicPath, { title: string; heading: string }> = {
  "/": { title: "Home", heading: "Trike World Ltd." },
  "/about": { title: "About me", heading: "About me" },
  "/contact": { title: "Contact", heading: "Contact" },
  "/galleries/charles": { title: "Charles's Build", heading: "Charles's build" },
  "/galleries/tim": { title: "Tim's Build", heading: "Tim's build" },
  "/galleries/red-trike": { title: "Red Trike", heading: "Red trike" },
  "/galleries/roth-body": { title: "Roth Body", heading: "Roth body" },
  "/galleries/twin-turbo": { title: "Twin Turbo", heading: "Twin turbo" },
  "/galleries/misc": { title: "Miscellaneous", heading: "Miscellaneous" },
};

const galleries = PUBLIC_PATHS.filter((path) => path.startsWith("/galleries/"));

test.describe("Public pages", () => {
  for (const path of PUBLIC_PATHS) {
    test(`${path} loads with its title, heading and canonical link`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));

      const response = await page.goto(path);
      expect(response?.status()).toBe(200);

      const { title, heading } = PAGES[path];
      await expect(page).toHaveTitle(`${title} | Trike World Limited | Dennis Cope`);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();

      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(new URL(canonical ?? "").href).toBe(new URL(path, SITE_URL).href);
      expect(errors).toEqual([]);
    });
  }
});

test.describe("Gallery pages", () => {
  for (const path of galleries) {
    test(`${path} links each photo to its full-size file and describes it`, async ({ page }) => {
      await page.goto(path);
      const photos = await page
        .getByRole("main")
        .locator("img")
        .evaluateAll((images) =>
          (images as HTMLImageElement[]).map((image) => ({
            src: image.src,
            alt: image.alt,
            href: image.closest("a")?.href,
          })),
        );

      expect(photos.length).toBeGreaterThan(0);
      for (const photo of photos) {
        // Decoded, because one file name has a colon that only its src escapes.
        expect.soft(decodeURIComponent(photo.href ?? "")).toBe(decodeURIComponent(photo.src));
        expect.soft(photo.alt, `alt text of ${photo.src}`).not.toBe("");
      }
    });
  }
});

test.describe("Not-found page", () => {
  test("an unknown address gets a 404 that keeps the site's navigation", async ({ page }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle("Page not found | Trike World Limited | Dennis Cope");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "The page you were looking for doesn't exist.",
    );

    await page.getByRole("navigation").getByRole("link", { name: "Home" }).click();
    await expect(page).toHaveURL("/");
  });
});
