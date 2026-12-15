import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import BlogLayout from "@/app/(blog)/layout";
import LoginPage from "@/app/(blog)/login/page";
import EditPostPage from "@/app/(blog)/posts/[id]/edit/page";
import NewPostPage from "@/app/(blog)/posts/new/page";
import EditUserPage from "@/app/(blog)/users/[id]/edit/page";
import Navbar from "@/components/Navbar";
import { SESSION_COOKIE } from "./session";
import { resetStore } from "./store";
import { NotFoundSignal, cookieJar, redirectOf } from "./test-support";

/** The page-level guards: what a GET of each blog page does before it renders. */

const logInAs = (id: number) => cookieJar.set(SESSION_COOKIE, String(id));
const params = (id: number) => ({ params: Promise.resolve({ id: String(id) }) });

beforeEach(() => resetStore());

describe("visiting /login", () => {
  it("redirects a logged-in user to /posts (M3)", async () => {
    logInAs(1);
    expect(await redirectOf(() => LoginPage())).toBe("/posts");
  });

  it("renders the form when logged out", async () => {
    await expect(LoginPage()).resolves.toBeTruthy();
  });
});

describe("visiting the post forms", () => {
  it("redirects a logged-out visitor to /posts (M8)", async () => {
    expect(await redirectOf(() => NewPostPage())).toBe("/posts");
    expect(await redirectOf(() => EditPostPage(params(1)))).toBe("/posts");
  });

  it("redirects a non-author away from the edit form (M7)", async () => {
    logInAs(2);
    expect(await redirectOf(() => EditPostPage(params(1)))).toBe("/posts");
  });

  it("renders both forms for the author", async () => {
    logInAs(1);
    await expect(NewPostPage()).resolves.toBeTruthy();
    await expect(EditPostPage(params(1))).resolves.toBeTruthy();
  });
});

describe("visiting account settings", () => {
  it("redirects to /posts for someone else's settings, logged in or out (M12)", async () => {
    expect(await redirectOf(() => EditUserPage(params(1)))).toBe("/posts");
    logInAs(2);
    expect(await redirectOf(() => EditUserPage(params(1)))).toBe("/posts");
  });

  it("renders the user's own settings (M11)", async () => {
    logInAs(1);
    await expect(EditUserPage(params(1))).resolves.toBeTruthy();
  });
});

describe("the blog layout", () => {
  it("renders its pages, and the navbar links to them, in development and tests", () => {
    expect(BlogLayout({ children: "page" })).toBe("page");
    expect(renderToStaticMarkup(createElement(Navbar))).toContain('href="/posts"');
  });

  it("404s every blog page and drops the Blog link in production (M10)", () => {
    vi.stubEnv("NODE_ENV", "production");
    try {
      expect(() => BlogLayout({ children: "page" })).toThrow(NotFoundSignal);
      expect(renderToStaticMarkup(createElement(Navbar))).not.toContain('href="/posts"');
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
