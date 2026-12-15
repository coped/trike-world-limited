/**
 * The mock blog (posts, log in, account settings) exists only in development
 * and in the test runner. Production builds leave it off, so its routes 404 and
 * the navbar has no Blog link.
 */
export const blogEnabled = () =>
  process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test";
