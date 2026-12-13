"use client";

import { usePathname } from "next/navigation";

// Only these pages carry the hero banner, each with its own background image
// (the `.has-<page>-bg-img` rules in src/styles/_static_pages.scss).
const BANNER_PAGES: Record<string, string> = {
  "/": "home",
  "/about": "about",
  "/contact": "contact",
};

export default function Banner() {
  const page = BANNER_PAGES[usePathname()];
  if (!page) return null;

  return (
    <section id="banner" className={`hero is-large has-${page}-bg-img`}>
      <div className="hero-body"></div>
    </section>
  );
}
