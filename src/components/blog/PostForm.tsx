"use client";

import { useActionState } from "react";
import type { PostFormState } from "@/app/(blog)/actions";

type Action = (prev: PostFormState, formData: FormData) => Promise<PostFormState>;

/**
 * The title/body form shared by New Post and Edit Post. A failed submission
 * comes back as state: the warning joins the flash area and the input is kept.
 */
export function usePostForm(action: Action, initial: { title: string; body: string }) {
  return useActionState(action, initial);
}

export default function PostForm({
  formAction,
  state,
}: {
  formAction: (formData: FormData) => void;
  state: PostFormState;
}) {
  return (
    <form action={formAction}>
      <div className="field">
        <label className="label" htmlFor="post_title">
          Title
        </label>
        <div className="control">
          <input
            className="input"
            type="text"
            id="post_title"
            name="title"
            placeholder="Your title"
            required
            defaultValue={state.title}
          />
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="post_body">
          Body
        </label>
        <div className="control">
          <textarea
            className="textarea"
            id="post_body"
            name="body"
            rows={7}
            placeholder="Your post content"
            required
            defaultValue={state.body}
          />
        </div>
      </div>

      <div className="field">
        <div className="control">
          <input type="submit" value="submit" className="button is-link" />
        </div>
      </div>
    </form>
  );
}
