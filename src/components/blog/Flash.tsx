"use client";

import { useEffect } from "react";
import type { FlashMessage } from "@/lib/blog/session";

/**
 * The flash area from the Rails layout. Messages that came from the flash
 * cookie (`fromCookie`) are cleared once shown, so they appear on one page only.
 */
export default function Flash({
  messages,
  fromCookie = false,
}: {
  messages: FlashMessage[];
  fromCookie?: boolean;
}) {
  // Depends on `messages` too: a redirect back to the same route keeps this
  // component mounted, and each server render delivers a new messages array.
  useEffect(() => {
    if (fromCookie) document.cookie = "trike_flash=; Max-Age=0; path=/";
  }, [fromCookie, messages]);

  return (
    <div id="flash-messages" className="container center" role="status">
      <ul>
        {messages.map(([type, message], index) => (
          <li key={index} className={`tag is-large is-${type}`}>
            {message}
          </li>
        ))}
      </ul>
    </div>
  );
}
