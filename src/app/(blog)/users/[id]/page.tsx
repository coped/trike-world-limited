import { redirect } from "next/navigation";

/** There is no profile page; as in Rails, an author link leads to About me. */
export default function UserPage() {
  redirect("/about");
}
