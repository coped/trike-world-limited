import type { Metadata } from "next";
import { fullTitle } from "./title";

/** The site's one public address. Canonical links, the sitemap, robots.txt and JSON-LD all use it. */
export const SITE_URL = "https://www.trike-world-limited.com";

export const FACEBOOK_URL = "https://www.facebook.com/v8trikechoppers";

/** Every public page, in sitemap order. A test checks this against src/app. */
export const PUBLIC_PATHS = [
  "/",
  "/about",
  "/contact",
  "/galleries/charles",
  "/galleries/tim",
  "/galleries/red-trike",
  "/galleries/roth-body",
  "/galleries/twin-turbo",
  "/galleries/misc",
] as const;

export type PublicPath = (typeof PUBLIC_PATHS)[number];

/** A public page's title and canonical link. The canonical resolves against `metadataBase`. */
export function pageMetadata(title: string, path: PublicPath): Metadata {
  return { title: fullTitle(title), alternates: { canonical: path } };
}
