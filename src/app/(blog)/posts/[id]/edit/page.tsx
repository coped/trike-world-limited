import { redirect } from "next/navigation";
import { updatePost } from "@/app/(blog)/actions";
import EditPostView from "@/components/blog/EditPostView";
import { currentUser, readFlash } from "@/lib/blog/session";
import { canModify, findPost, welcomeName } from "@/lib/blog/store";

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const [user, { id }] = await Promise.all([currentUser(), params]);
  const post = findPost(Number(id));
  if (!user || !canModify(user.id, post)) redirect("/posts");

  return (
    <EditPostView
      flash={await readFlash()}
      userId={user.id}
      welcome={welcomeName(user)}
      post={{ id: post.id, title: post.title, body: post.body, imageUrl: post.imageUrl }}
      action={updatePost.bind(null, post.id)}
    />
  );
}
