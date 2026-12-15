import { redirect } from "next/navigation";
import NewPostView from "@/components/blog/NewPostView";
import { currentUser, readFlash } from "@/lib/blog/session";
import { welcomeName } from "@/lib/blog/store";

export default async function NewPostPage() {
  const user = await currentUser();
  if (!user) redirect("/posts");

  return <NewPostView flash={await readFlash()} userId={user.id} welcome={welcomeName(user)} />;
}
