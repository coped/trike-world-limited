"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * The Bulma navbar burger. Under 1024px it toggles `is-active` on itself and on
 * the menu named by `target`, as app/javascript/application.js did in Rails.
 * The menu counts as open only on the page it was opened on, so it closes
 * again after a client-side navigation.
 */
export default function BurgerToggle({ target }: { target: string }) {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const active = openOn === pathname;

  useEffect(() => {
    document.getElementById(target)?.classList.toggle("is-active", active);
  }, [active, target]);

  return (
    <button
      type="button"
      className={`navbar-burger burger${active ? " is-active" : ""}`}
      aria-label="Menu"
      aria-expanded={active}
      aria-controls={target}
      onClick={() => setOpenOn(active ? null : pathname)}
    >
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
    </button>
  );
}
