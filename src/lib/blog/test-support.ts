/** Test doubles for next/headers and next/navigation (see vitest.setup.ts). */

export class RedirectSignal extends Error {
  constructor(readonly url: string) {
    super(`redirect to ${url}`);
  }
}

export class NotFoundSignal extends Error {
  constructor() {
    super("not found");
  }
}

type Cookie = { name: string; value: string; options: Record<string, unknown> };

class CookieJar {
  private cookies = new Map<string, Cookie>();

  get(name: string) {
    return this.cookies.get(name);
  }

  set(name: string, value: string, options: Record<string, unknown> = {}) {
    this.cookies.set(name, { name, value, options });
  }

  delete(name: string) {
    this.cookies.delete(name);
  }

  clear() {
    this.cookies.clear();
  }
}

export const cookieJar = new CookieJar();

/** Runs an action and returns the URL it redirected to, or fails. */
export async function redirectOf(run: () => Promise<unknown>): Promise<string> {
  try {
    await run();
  } catch (error) {
    if (error instanceof RedirectSignal) return error.url;
    throw error;
  }
  throw new Error("expected a redirect");
}

export function form(fields: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}
