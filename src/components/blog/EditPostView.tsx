"use client";

import type { PostFormState } from "@/app/(blog)/actions";
import type { FlashMessage } from "@/lib/blog/session";
import Breadcrumb from "./Breadcrumb";
import DeletePostLink from "./DeletePostLink";
import Flash from "./Flash";
import PostForm, { usePostForm } from "./PostForm";
import PostsNavbar from "./PostsNavbar";

export default function EditPostView({
  flash,
  userId,
  welcome,
  post,
  action,
}: {
  flash: FlashMessage[];
  userId: number;
  welcome: string;
  post: { id: number; title: string; body: string; imageUrl: string | null };
  /** `updatePost` bound to this post's id. */
  action: (prev: PostFormState, formData: FormData) => Promise<PostFormState>;
}) {
  const [state, formAction] = usePostForm(action, {
    title: post.title,
    body: post.body,
  });

  return (
    <>
      <Flash messages={state.warning ? [["warning", state.warning]] : flash} fromCookie={flash.length > 0} />
      <PostsNavbar userId={userId} welcome={welcome} />
      <Breadcrumb current="Edit Post" />
      <h1 className="is-size-1 subtitle has-text-centered">Edit Post</h1>
      <div className={`container columns ${post.imageUrl ? "" : "center"} level`}>
        {post.imageUrl && (
          <div className="column is-4 level-left">
            <img
              src={post.imageUrl}
              style={{ maxWidth: "min(450px, 100%)", maxHeight: "450px" }}
              alt=""
            />
          </div>
        )}
        <div className="column is-8">
          <PostForm formAction={formAction} state={state} />
          <div className="has-text-right">
            <DeletePostLink postId={post.id} className="button is-danger">
              Delete post
            </DeletePostLink>
          </div>
        </div>
      </div>
    </>
  );
}
