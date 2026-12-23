import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { PUBLIC_PATHS, SITE_URL, pageMetadata } from "./site";

const APP_DIR = fileURLToPath(new URL("../app", import.meta.url));

/** The routes of every page.tsx outside the development-only (blog) group. */
const publicRoutes = readdirSync(APP_DIR, { recursive: true, encoding: "utf8" })
  .map((file) => file.replaceAll("\\", "/"))
  .filter((file) => /(^|\/)page\.tsx$/.test(file) && !file.startsWith("(blog)/"))
  .map((file) => `/${file.replace(/\/?page\.tsx$/, "")}`);

describe("site addresses", () => {
  it("lists every public page", () => {
    expect([...PUBLIC_PATHS].sort()).toEqual(publicRoutes.sort());
  });

  it("puts every public page in the sitemap, on the site's domain", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual(
      PUBLIC_PATHS.map((path) => `${SITE_URL}${path}`),
    );
  });

  it("points robots.txt at the sitemap and lets crawlers in", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${SITE_URL}/sitemap.xml`,
    });
  });

  it("gives a page its title and canonical path", () => {
    expect(pageMetadata("About me", "/about")).toEqual({
      title: "About me | Trike World Limited | Dennis Cope",
      alternates: { canonical: "/about" },
    });
  });
});
