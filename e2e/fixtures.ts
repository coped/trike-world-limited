import { test as base, expect, type BrowserContext, type Locator } from "@playwright/test";

export { expect };

/** A photo-sized stand-in, so layouts are tested with images that take up room. */
const PHOTO =
  '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="750"><rect width="1000" height="750" fill="#888"/></svg>';

/**
 * Keeps the tests off the internet: S3 photos become a placeholder, and Google
 * Fonts and the analytics scripts get empty replies, so no run is counted as a visit.
 */
export async function stubExternalRequests(context: BrowserContext): Promise<void> {
  await context.route(
    // Vercel serves its analytics scripts from the site's own address.
    (url) => url.hostname !== "localhost" || url.pathname.startsWith("/_vercel/"),
    (route) => {
      switch (route.request().resourceType()) {
        case "image":
          return route.fulfill({ contentType: "image/svg+xml", body: PHOTO });
        case "stylesheet":
          return route.fulfill({ contentType: "text/css", body: "" });
        case "script":
          return route.fulfill({ contentType: "text/javascript", body: "" });
        default:
          return route.abort();
      }
    },
  );
}

/**
 * Waits until React has taken over an element. Before that, a click on something
 * that relies on an onClick handler is silently lost.
 */
export async function hydrated(locator: Locator): Promise<Locator> {
  await expect
    .poll(() =>
      locator.evaluate((element) =>
        Object.keys(element).some((key) => key.startsWith("__reactProps$")),
      ),
    )
    .toBe(true);
  return locator;
}

export const test = base.extend({
  context: async ({ context }, provide) => {
    await stubExternalRequests(context);
    await provide(context);
  },
});

/** Bulma's "mobile" layout ends at 768px and its "desktop" one starts at 1024px. */
export const PHONE = { width: 390, height: 844 };
