"use server";

import { notFound, redirect } from "next/navigation";
import { blogEnabled } from "@/lib/blog/flags";
import { currentUser, logIn, logOut, setFlash } from "@/lib/blog/session";
import * as store from "@/lib/blog/store";

/** Server Actions for the mock blog. Each one 404s when the blog is off. */

export type LoginState = { warning?: string; email?: string };
export type PostFormState = { warning?: string; title?: string; body?: string };
export type UserFormState = { errors?: string[]; name?: string; roadName?: string };

function guard() {
  if (!blogEnabled()) notFound();
}

const field = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
};

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  guard();
  if (await currentUser()) redirect("/posts");

  const email = field(formData, "email");
  const user = store.authenticate(email, field(formData, "password"));
  if (!user) {
    return { warning: "Incorrect email / password combination.", email };
  }

  await logIn(user, field(formData, "remember") === "1");
  redirect("/posts");
}

export async function logout(): Promise<void> {
  guard();
  await logOut();
  redirect("/posts");
}

export async function createPost(_prev: PostFormState, formData: FormData): Promise<PostFormState> {
  guard();
  const user = await currentUser();
  if (!user) redirect("/posts");

  const input = { title: field(formData, "title"), body: field(formData, "body") };
  const result = store.createPost(user.id, input);
  if (!result.ok) return { warning: store.toSentence(result.errors), ...input };

  await setFlash("info", "Post successfully created.");
  redirect("/posts");
}

export async function updatePost(
  id: number,
  _prev: PostFormState,
  formData: FormData,
): Promise<PostFormState> {
  guard();
  const user = await currentUser();
  if (!store.canModify(user?.id, store.findPost(id))) redirect("/posts");

  const input = { title: field(formData, "title"), body: field(formData, "body") };
  const result = store.updatePost(id, input);
  if (!result.ok) return { warning: store.toSentence(result.errors), ...input };

  await setFlash("info", "Post successfully updated");
  redirect("/posts");
}

export async function deletePost(id: number): Promise<void> {
  guard();
  const user = await currentUser();
  const post = store.findPost(id);
  if (!store.canModify(user?.id, post)) redirect("/posts");

  store.deletePost(post.id);
  await setFlash("info", `'${post.title}' was deleted.`);
  redirect("/posts");
}

export async function updateUser(
  id: number,
  _prev: UserFormState,
  formData: FormData,
): Promise<UserFormState> {
  guard();
  const user = await currentUser();
  if (!user || user.id !== id) redirect("/posts");

  const input = { name: field(formData, "name"), roadName: field(formData, "roadName") };
  const result = store.updateUser(id, input);
  if (!result.ok) return { errors: result.errors, ...input };

  await setFlash("info", "Account settings updated");
  redirect(`/users/${id}/edit`);
}
