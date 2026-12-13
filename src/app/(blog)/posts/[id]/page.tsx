import { redirect } from "next/navigation";

/** There is no single-post page; as in Rails, it sends you to the list. */
export default function PostPage() {
  redirect("/posts");
}
