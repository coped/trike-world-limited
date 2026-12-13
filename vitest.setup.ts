import { beforeEach, vi } from "vitest";
import { cookieJar } from "./src/lib/blog/test-support";

// Server Actions run outside Next.js in the tests: cookies come from an
// in-memory jar, and redirect()/notFound() throw errors the tests can inspect.
vi.mock("next/headers", async () => {
  const { cookieJar } = await import("./src/lib/blog/test-support");
  return { cookies: async () => cookieJar };
});

vi.mock("next/navigation", async () => {
  const { RedirectSignal, NotFoundSignal } = await import("./src/lib/blog/test-support");
  return {
    redirect: (url: string) => {
      throw new RedirectSignal(url);
    },
    notFound: () => {
      throw new NotFoundSignal();
    },
    // Lets client components such as the navbar burger render on the server.
    usePathname: () => "/",
  };
});

beforeEach(() => {
  cookieJar.clear();
});
