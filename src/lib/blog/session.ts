import { cookies } from "next/headers";
import { findUser, type User } from "./store";

/**
 * Cookie helpers for the mock blog. The session cookie holds the user id with
 * no signing, which is acceptable only because the blog runs in development.
 */

export const SESSION_COOKIE = "trike_session";
export const FLASH_COOKIE = "trike_flash";

/** Rails' `cookies.permanent` lasted 20 years; "Remember me" does the same. */
const REMEMBER_SECONDS = 20 * 365 * 24 * 60 * 60;
/** Flash messages are for the very next page only. */
const FLASH_SECONDS = 60;

export type FlashType = "info" | "warning" | "success" | "danger";
export type FlashMessage = [type: FlashType, message: string];

export async function currentUser(): Promise<User | undefined> {
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  const id = Number(value);
  return value && Number.isInteger(id) ? findUser(id) : undefined;
}

export async function logIn(user: User, remember: boolean): Promise<void> {
  (await cookies()).set(SESSION_COOKIE, String(user.id), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: REMEMBER_SECONDS } : {}),
  });
}

export async function logOut(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

/**
 * Queues a message for the next page. Readable by client code so the page that
 * shows it can clear it (see src/components/blog/Flash.tsx).
 */
export async function setFlash(type: FlashType, message: string): Promise<void> {
  (await cookies()).set(FLASH_COOKIE, JSON.stringify([[type, message]]), {
    sameSite: "lax",
    path: "/",
    maxAge: FLASH_SECONDS,
  });
}

/** The queued flash messages, or none if the cookie is missing or malformed. */
export async function readFlash(): Promise<FlashMessage[]> {
  const raw = (await cookies()).get(FLASH_COOKIE)?.value;
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter(
          (item): item is FlashMessage =>
            Array.isArray(item) && typeof item[0] === "string" && typeof item[1] === "string",
        )
      : [];
  } catch {
    return [];
  }
}
