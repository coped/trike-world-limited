import { notFound } from "next/navigation";
import { blogEnabled } from "@/lib/blog/flags";

/** The mock blog exists only in development (and tests); elsewhere it 404s. */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  if (!blogEnabled()) notFound();
  return children;
}
