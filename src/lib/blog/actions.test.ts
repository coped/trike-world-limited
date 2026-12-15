import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  createPost,
  deletePost,
  login,
  logout,
  updatePost,
  updateUser,
} from "@/app/(blog)/actions";
import { FLASH_COOKIE, SESSION_COOKIE } from "./session";
import { findPost, findUser, listPosts, resetStore } from "./store";
import { NotFoundSignal, cookieJar, form, redirectOf } from "./test-support";

const logInAs = (id: number) => cookieJar.set(SESSION_COOKIE, String(id));
const flash = () => JSON.parse(cookieJar.get(FLASH_COOKIE)?.value ?? "[]");

beforeEach(() => resetStore());

describe("login", () => {
  it("sets the session cookie and redirects to /posts (M1)", async () => {
    const url = await redirectOf(() =>
      login({}, form({ email: "Example@User.COM", password: "foobar" })),
    );
    expect(url).toBe("/posts");
    expect(cookieJar.get(SESSION_COOKIE)?.value).toBe("1");
    expect(cookieJar.get(SESSION_COOKIE)?.options).toMatchObject({ httpOnly: true });
    expect(cookieJar.get(SESSION_COOKIE)?.options.maxAge).toBeUndefined();
  });

  it("keeps the cookie for 20 years with Remember me", async () => {
    await redirectOf(() =>
      login({}, form({ email: "example@user.com", password: "foobar", remember: "1" })),
    );
    expect(cookieJar.get(SESSION_COOKIE)?.options.maxAge).toBe(20 * 365 * 24 * 60 * 60);
  });

  it("warns and stays on the form for bad credentials (M2)", async () => {
    for (const fields of [
      { email: "example@user.com", password: "nope" },
      { email: "nobody@user.com", password: "foobar" },
    ]) {
      await expect(login({}, form(fields))).resolves.toEqual({
        warning: "Incorrect email / password combination.",
        email: fields.email,
      });
    }
    expect(cookieJar.get(SESSION_COOKIE)).toBeUndefined();
  });

  it("redirects an already logged-in user (M3)", async () => {
    logInAs(2);
    expect(await redirectOf(() => login({}, form({})))).toBe("/posts");
  });
});

describe("logout", () => {
  it("clears the session and redirects to /posts (M4)", async () => {
    logInAs(1);
    expect(await redirectOf(() => logout())).toBe("/posts");
    expect(cookieJar.get(SESSION_COOKIE)).toBeUndefined();
  });
});

describe("posts", () => {
  it("creates a post with a flash (M5)", async () => {
    logInAs(1);
    const url = await redirectOf(() => createPost({}, form({ title: "Hello", body: "World" })));
    expect(url).toBe("/posts");
    expect(listPosts(1).posts[0]).toMatchObject({ title: "Hello", body: "World", userId: 1 });
    expect(flash()).toEqual([["info", "Post successfully created."]]);
  });

  it("returns the warning and the input for an invalid post (M6)", async () => {
    logInAs(1);
    const body = "x".repeat(40_001);
    await expect(createPost({}, form({ title: "", body }))).resolves.toEqual({
      warning: "Title can't be blank and Body is too long (maximum is 40000 characters)",
      title: "",
      body,
    });
    expect(listPosts(1).posts).toHaveLength(3);
  });

  it("updates the author's post", async () => {
    logInAs(1);
    const url = await redirectOf(() => updatePost(1, {}, form({ title: "Edited", body: "Body" })));
    expect(url).toBe("/posts");
    expect(findPost(1)?.title).toBe("Edited");
    expect(flash()).toEqual([["info", "Post successfully updated"]]);
  });

  it("keeps the input when an update is invalid (M6)", async () => {
    logInAs(1);
    const title = "x".repeat(256);
    await expect(updatePost(1, {}, form({ title, body: "Body" }))).resolves.toEqual({
      warning: "Title is too long (maximum is 255 characters)",
      title,
      body: "Body",
    });
    expect(findPost(1)?.title).toBe("First Post Title");
  });

  it("deletes the author's post with a flash", async () => {
    logInAs(1);
    expect(await redirectOf(() => deletePost(2))).toBe("/posts");
    expect(findPost(2)).toBeUndefined();
    expect(flash()).toEqual([["info", "'Second Post Title' was deleted."]]);
  });

  it("refuses to edit or delete someone else's post (M7)", async () => {
    logInAs(2);
    expect(await redirectOf(() => updatePost(1, {}, form({ title: "Hack", body: "x" })))).toBe(
      "/posts",
    );
    expect(await redirectOf(() => deletePost(1))).toBe("/posts");
    expect(findPost(1)?.title).toBe("First Post Title");
    expect(cookieJar.get(FLASH_COOKIE)).toBeUndefined();
  });

  it("refuses every post mutation when logged out (M8)", async () => {
    expect(await redirectOf(() => createPost({}, form({ title: "t", body: "b" })))).toBe("/posts");
    expect(await redirectOf(() => updatePost(1, {}, form({ title: "t", body: "b" })))).toBe(
      "/posts",
    );
    expect(await redirectOf(() => deletePost(1))).toBe("/posts");
    expect(listPosts(1).posts).toHaveLength(3);
    expect(findPost(1)?.title).toBe("First Post Title");
  });
});

describe("account settings", () => {
  it("saves the name and road name (M11)", async () => {
    logInAs(1);
    const url = await redirectOf(() =>
      updateUser(1, {}, form({ name: "Dennis Cope", roadName: "Big Daddy" })),
    );
    expect(url).toBe("/users/1/edit");
    expect(findUser(1)).toMatchObject({ name: "Dennis Cope", roadName: "Big Daddy" });
    expect(flash()).toEqual([["info", "Account settings updated"]]);
  });

  it("returns the errors for a blank name (M11)", async () => {
    logInAs(1);
    await expect(updateUser(1, {}, form({ name: " ", roadName: "Rider" }))).resolves.toEqual({
      errors: ["Name can't be blank"],
      name: " ",
      roadName: "Rider",
    });
    expect(findUser(1)?.name).toBe("Example User");
  });

  it("refuses someone else's settings, logged in or out (M12)", async () => {
    logInAs(2);
    expect(await redirectOf(() => updateUser(1, {}, form({ name: "Hack", roadName: "" })))).toBe(
      "/posts",
    );
    cookieJar.clear();
    expect(await redirectOf(() => updateUser(1, {}, form({ name: "Hack", roadName: "" })))).toBe(
      "/posts",
    );
    expect(findUser(1)?.name).toBe("Example User");
  });
});

describe("when the blog is off (M10)", () => {
  it("every action 404s", async () => {
    vi.stubEnv("NODE_ENV", "production");
    try {
      logInAs(1);
      for (const run of [
        () => login({}, form({ email: "example@user.com", password: "foobar" })),
        () => logout(),
        () => createPost({}, form({ title: "t", body: "b" })),
        () => updatePost(1, {}, form({ title: "t", body: "b" })),
        () => deletePost(1),
        () => updateUser(1, {}, form({ name: "n", roadName: "" })),
      ]) {
        await expect(run()).rejects.toBeInstanceOf(NotFoundSignal);
      }
      expect(findPost(1)).toBeDefined();
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
