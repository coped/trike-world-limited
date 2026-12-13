"use client";

import { useTransition } from "react";
import { deletePost } from "@/app/(blog)/actions";

/** A "Delete" link that confirms, then deletes the post through a Server Action. */
export default function DeletePostLink({
  postId,
  className,
  children,
}: {
  postId: number;
  className?: string;
  children: React.ReactNode;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <a
      href={`/posts/${postId}`}
      className={className}
      aria-disabled={pending}
      onClick={(event) => {
        event.preventDefault();
        if (pending || !window.confirm("Are you sure you want to delete this post?")) return;
        startTransition(() => deletePost(postId));
      }}
    >
      {children}
    </a>
  );
}
