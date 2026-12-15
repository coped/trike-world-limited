import type { Metadata } from "next";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Page not found") };

export default function NotFound() {
  return (
    <section className="section">
      <div className="container has-text-centered">
        <h1 className="subtitle is-size-1">The page you were looking for doesn&apos;t exist.</h1>
        <p className="is-size-5">You may have mistyped the address or the page may have moved.</p>
      </div>
    </section>
  );
}
