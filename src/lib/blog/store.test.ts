import { beforeEach, describe, expect, it } from "vitest";
import {
  authenticate,
  canModify,
  createPost,
  deletePost,
  findPost,
  findUser,
  firstName,
  listPosts,
  resetStore,
  toSentence,
  updatePost,
  updateUser,
  welcomeName,
} from "./store";

beforeEach(() => resetStore());

describe("authenticate", () => {
  it("matches a seeded email in any case with its password (M1)", () => {
    expect(authenticate("EXAMPLE@User.com", "foobar")?.id).toBe(1);
  });

  it("rejects a wrong password or an unknown email (M2)", () => {
    expect(authenticate("example@user.com", "wrong")).toBeUndefined();
    expect(authenticate("nobody@user.com", "foobar")).toBeUndefined();
  });
});

describe("posts", () => {
  it("creates a valid post at the top of the list (M5)", () => {
    const result = createPost(1, { title: "New", body: "Fresh" });
    expect(result.ok).toBe(true);
    expect(listPosts(1).posts[0].title).toBe("New");
  });

  it.each([
    [{ title: "", body: "b" }, ["Title can't be blank"]],
    [{ title: "t", body: "  " }, ["Body can't be blank"]],
    [{ title: "", body: "" }, ["Title can't be blank", "Body can't be blank"]],
    [{ title: "x".repeat(256), body: "b" }, ["Title is too long (maximum is 255 characters)"]],
    [{ title: "t", body: "x".repeat(40_001) }, ["Body is too long (maximum is 40000 characters)"]],
  ])("rejects invalid input %# (M6)", (input, errors) => {
    expect(createPost(1, input)).toEqual({ ok: false, errors });
  });

  it("accepts the maximum lengths", () => {
    expect(createPost(1, { title: "x".repeat(255), body: "x".repeat(40_000) }).ok).toBe(true);
  });

  it("only lets the author modify a post (M7)", () => {
    expect(canModify(1, findPost(1))).toBe(true);
    expect(canModify(2, findPost(1))).toBe(false);
    expect(canModify(undefined, findPost(1))).toBe(false);
    expect(canModify(1, findPost(999))).toBe(false);
  });

  it("updates and deletes posts", () => {
    expect(updatePost(1, { title: "Changed", body: "Body" }).ok).toBe(true);
    expect(findPost(1)?.title).toBe("Changed");
    expect(updatePost(1, { title: "", body: "Body" }).ok).toBe(false);
    expect(findPost(1)?.title).toBe("Changed");
    expect(deletePost(1)?.id).toBe(1);
    expect(findPost(1)).toBeUndefined();
  });

  it("pages 5 at a time, newest first, with an empty page past the end (M9)", () => {
    for (let i = 1; i <= 4; i++) createPost(2, { title: `Post ${i}`, body: "b" });
    const first = listPosts(1);
    expect(first.totalPages).toBe(2);
    expect(first.posts).toHaveLength(5);
    expect(first.posts[0].title).toBe("Post 4");
    expect(listPosts(2).posts.map((p) => p.title)).toEqual(["Second Post Title", "Third Post Title"]);
    expect(listPosts(3).posts).toEqual([]);
  });
});

describe("users", () => {
  it("uses the capitalized first word of the name, or the road name", () => {
    const user = findUser(1)!;
    expect(firstName({ ...user, name: "dennis cope" })).toBe("Dennis");
    expect(welcomeName(user)).toBe("Example");
    expect(welcomeName({ ...user, roadName: "Shadow Rider" })).toBe("Shadow Rider");
  });

  it("saves the name and road name, clearing a blank road name (M11)", () => {
    expect(updateUser(1, { name: "New Name", roadName: "Shadow Rider" }).ok).toBe(true);
    expect(findUser(1)).toMatchObject({ name: "New Name", roadName: "Shadow Rider" });
    updateUser(1, { name: "New Name", roadName: " " });
    expect(findUser(1)?.roadName).toBeNull();
  });

  it("rejects a blank or overlong name (M11)", () => {
    expect(updateUser(1, { name: "", roadName: "" })).toEqual({
      ok: false,
      errors: ["Name can't be blank"],
    });
    expect(updateUser(1, { name: "x".repeat(256), roadName: "" })).toEqual({
      ok: false,
      errors: ["Name is too long (maximum is 255 characters)"],
    });
    expect(findUser(1)?.name).toBe("Example User");
  });
});

describe("toSentence", () => {
  it("joins like Rails", () => {
    expect(toSentence(["a"])).toBe("a");
    expect(toSentence(["a", "b"])).toBe("a and b");
    expect(toSentence(["a", "b", "c"])).toBe("a, b, and c");
  });
});
