import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginView from "@/components/blog/LoginView";
import { currentUser, readFlash } from "@/lib/blog/session";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Log in") };

export default async function LoginPage() {
  if (await currentUser()) redirect("/posts");
  return <LoginView flash={await readFlash()} />;
}
