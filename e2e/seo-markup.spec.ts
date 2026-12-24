import { FACEBOOK_URL, PUBLIC_PATHS, SITE_URL } from "@/lib/site";
import { expect, test } from "./fixtures";

test.describe("SeoMarkup", () => {
  test("describes the business as JSON-LD", async ({ page }) => {
    await page.goto("/");
    const json = await page.locator('script[type="application/ld+json"]').textContent();
    expect(JSON.parse(json ?? "")).toMatchObject({
      "@type": "LocalBusiness",
      name: "Trike World Ltd.",
      url: SITE_URL,
      sameAs: [FACEBOOK_URL],
    });
  });

  test("gives the page a description", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /V8-powered trike chopper/,
    );
  });

  test("loads Google Analytics with the site's id", async ({ page }) => {
    const analytics = page.waitForRequest(/googletagmanager\.com\/gtag\/js/);
    await page.goto("/");
    expect(new URL((await analytics).url()).searchParams.get("id")).toBe("UA-150301627-1");
  });
});

test.describe("Files for crawlers", () => {
  test("sitemap.xml lists every public page", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.ok()).toBe(true);
    const urls = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
    expect(urls).toEqual(PUBLIC_PATHS.map((path) => `${SITE_URL}${path}`));
  });

  test("robots.txt points at the sitemap", async ({ request }) => {
    const response = await request.get("/robots.txt");
    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });

  for (const icon of ["/favicon.ico", "/apple-touch-icon.png"]) {
    test(`${icon} is served`, async ({ request }) => {
      expect((await request.get(icon)).ok()).toBe(true);
    });
  }
});
