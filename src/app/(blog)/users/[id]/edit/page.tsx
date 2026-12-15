import { redirect } from "next/navigation";
import { updateUser } from "@/app/(blog)/actions";
import UserSettingsView from "@/components/blog/UserSettingsView";
import { currentUser, readFlash } from "@/lib/blog/session";
import { welcomeName } from "@/lib/blog/store";

export default async function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const [user, { id }] = await Promise.all([currentUser(), params]);
  if (!user || user.id !== Number(id)) redirect("/posts");

  return (
    <UserSettingsView
      // Remount after a save so the form shows the saved values, not stale state.
      key={`${user.name}\n${user.roadName ?? ""}`}
      flash={await readFlash()}
      user={{ id: user.id, name: user.name, roadName: user.roadName ?? "" }}
      welcome={welcomeName(user)}
      action={updateUser.bind(null, user.id)}
    />
  );
}
