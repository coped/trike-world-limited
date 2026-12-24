import { FACEBOOK_URL, PUBLIC_PATHS } from "@/lib/site";
import { expect, test } from "./fixtures";

test.describe("Footer", () => {
  for (const path of PUBLIC_PATHS) {
    test(`${path} ends with the logo and the Facebook button`, async ({ page }) => {
      await page.goto(path);
      const footer = page.getByRole("contentinfo");
      await expect(footer.getByRole("img", { name: "Trike World Ltd." })).toBeVisible();
      await expect(footer.getByRole("link", { name: "Find us on Facebook" })).toHaveAttribute(
        "href",
        FACEBOOK_URL,
      );
    });
  }
});

test.describe("FacebookButton", () => {
  test("is also the contact page's way to get in touch", async ({ page }) => {
    await page.goto("/contact");
    const button = page.getByRole("main").getByRole("link", { name: "Find us on Facebook" });
    await expect(button).toBeVisible();
    await expect(button).toHaveAttribute("href", FACEBOOK_URL);
  });
});
