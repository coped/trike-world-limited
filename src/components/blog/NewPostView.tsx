"use client";

import { createPost } from "@/app/(blog)/actions";
import type { FlashMessage } from "@/lib/blog/session";
import Breadcrumb from "./Breadcrumb";
import Flash from "./Flash";
import PostForm, { usePostForm } from "./PostForm";
import PostsNavbar from "./PostsNavbar";

export default function NewPostView({
  flash,
  userId,
  welcome,
}: {
  flash: FlashMessage[];
  userId: number;
  welcome: string;
}) {
  const [state, formAction] = usePostForm(createPost, { title: "", body: "" });

  return (
    <>
      <Flash messages={state.warning ? [["warning", state.warning]] : flash} fromCookie={flash.length > 0} />
      <PostsNavbar userId={userId} welcome={welcome} />
      <Breadcrumb current="New Post" />
      <div className="container column is-8">
        <h1 className="is-size-1 subtitle has-text-centered">New Post</h1>
        <PostForm formAction={formAction} state={state} />
      </div>
    </>
  );
}
