/**
 * The mock blog's data: users and posts held in process memory, seeded from the
 * old Rails fixtures (test/fixtures/{users,posts}.yml). Nothing is persisted;
 * every change is lost when the dev server restarts.
 */

export type User = {
  id: number;
  name: string;
  email: string;
  /** Plain text. This is a development-only mock, not a real account system. */
  password: string;
  roadName: string | null;
};

export type Post = {
  id: number;
  title: string;
  body: string;
  userId: number;
  /** Seeded posts may point at an existing S3 image. New posts never have one. */
  imageUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type PostInput = { title: string; body: string };
export type UserInput = { name: string; roadName: string };

export type Result<T> = { ok: true; value: T } | { ok: false; errors: string[] };

export const POSTS_PER_PAGE = 5;
export const TITLE_MAX = 255;
export const BODY_MAX = 40_000;
export const NAME_MAX = 255;

type Store = { users: User[]; posts: Post[]; nextPostId: number };

const HOUR = 60 * 60 * 1000;

function seed(): Store {
  const now = Date.now();
  const at = (hoursAgo: number) => new Date(now - hoursAgo * HOUR);

  return {
    users: [
      {
        id: 1,
        name: "Example User",
        email: "example@user.com",
        password: "foobar",
        roadName: null,
      },
      {
        id: 2,
        name: "Another User",
        email: "another@user.com",
        password: "foobar",
        roadName: null,
      },
    ],
    posts: [
      {
        id: 1,
        title: "First Post Title",
        body: "First post body",
        userId: 1,
        imageUrl:
          "https://trikeworldlimited.s3-us-west-1.amazonaws.com/galleries/red_trike/20180515_094812_scaled.jpg",
        createdAt: at(1),
        updatedAt: at(1),
      },
      {
        id: 2,
        title: "Second Post Title",
        body: "Second post body",
        userId: 1,
        imageUrl: null,
        createdAt: at(26),
        updatedAt: at(26),
      },
      {
        id: 3,
        title: "Third Post Title",
        body: "Third post body",
        userId: 2,
        imageUrl: null,
        createdAt: at(24 * 9),
        updatedAt: at(24 * 9),
      },
    ],
    nextPostId: 4,
  };
}

// Pinned on globalThis so the data survives hot reloads in `next dev`.
const globalStore = globalThis as typeof globalThis & { __trikeBlogStore?: Store };

function store(): Store {
  globalStore.__trikeBlogStore ??= seed();
  return globalStore.__trikeBlogStore;
}

/** Restores the seed data. Used by the tests. */
export function resetStore(): void {
  globalStore.__trikeBlogStore = seed();
}

// --- Users -----------------------------------------------------------------

export function findUser(id: number): User | undefined {
  return store().users.find((user) => user.id === id);
}

/** The user with this email (matched case-insensitively) and password, if any. */
export function authenticate(email: string, password: string): User | undefined {
  const wanted = email.trim().toLowerCase();
  const user = store().users.find((candidate) => candidate.email.toLowerCase() === wanted);
  return user && user.password === password ? user : undefined;
}

/** The first word of the name, capitalized, as in the Rails `User#first_name`. */
export function firstName(user: User): string {
  const first = user.name.trim().split(/\s+/)[0] ?? "";
  return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
}

/** The name in the "Welcome, …" line: the road name, else the first name. */
export function welcomeName(user: User): string {
  return user.roadName || firstName(user);
}

export function validateUser(input: UserInput): string[] {
  const errors: string[] = [];
  if (input.name.trim() === "") errors.push("Name can't be blank");
  if (input.name.length > NAME_MAX) {
    errors.push(`Name is too long (maximum is ${NAME_MAX} characters)`);
  }
  return errors;
}

/** Saves a new name and road name. A blank road name clears it. */
export function updateUser(id: number, input: UserInput): Result<User> {
  const user = findUser(id);
  if (!user) return { ok: false, errors: ["User not found"] };

  const errors = validateUser(input);
  if (errors.length > 0) return { ok: false, errors };

  user.name = input.name;
  user.roadName = input.roadName.trim() === "" ? null : input.roadName;
  return { ok: true, value: user };
}

// --- Posts -----------------------------------------------------------------

export function findPost(id: number): Post | undefined {
  return store().posts.find((post) => post.id === id);
}

export function validatePost(input: PostInput): string[] {
  const errors: string[] = [];
  if (input.title.trim() === "") errors.push("Title can't be blank");
  if (input.title.length > TITLE_MAX) {
    errors.push(`Title is too long (maximum is ${TITLE_MAX} characters)`);
  }
  if (input.body.trim() === "") errors.push("Body can't be blank");
  if (input.body.length > BODY_MAX) {
    errors.push(`Body is too long (maximum is ${BODY_MAX} characters)`);
  }
  return errors;
}

export type PostPage = {
  posts: Post[];
  page: number;
  totalPages: number;
};

/** One page of posts, newest first. A page past the end is empty. */
export function listPosts(page = 1): PostPage {
  const sorted = [...store().posts].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime() || b.id - a.id,
  );
  const start = (page - 1) * POSTS_PER_PAGE;
  return {
    posts: sorted.slice(start, start + POSTS_PER_PAGE),
    page,
    totalPages: Math.ceil(sorted.length / POSTS_PER_PAGE),
  };
}

export function createPost(userId: number, input: PostInput): Result<Post> {
  const errors = validatePost(input);
  if (errors.length > 0) return { ok: false, errors };

  const data = store();
  const now = new Date();
  const post: Post = {
    id: data.nextPostId++,
    title: input.title,
    body: input.body,
    userId,
    imageUrl: null,
    createdAt: now,
    updatedAt: now,
  };
  data.posts.push(post);
  return { ok: true, value: post };
}

/** Whether this user may edit or delete the post: only its author may. */
export function canModify(userId: number | undefined, post: Post | undefined): post is Post {
  return userId !== undefined && post !== undefined && post.userId === userId;
}

export function updatePost(id: number, input: PostInput): Result<Post> {
  const post = findPost(id);
  if (!post) return { ok: false, errors: ["Post not found"] };

  const errors = validatePost(input);
  if (errors.length > 0) return { ok: false, errors };

  post.title = input.title;
  post.body = input.body;
  post.updatedAt = new Date();
  return { ok: true, value: post };
}

export function deletePost(id: number): Post | undefined {
  const data = store();
  const index = data.posts.findIndex((post) => post.id === id);
  if (index === -1) return undefined;
  return data.posts.splice(index, 1)[0];
}

// --- Messages --------------------------------------------------------------

/** Joins messages the way Rails' `to_sentence` does: "a", "a and b", "a, b, and c". */
export function toSentence(items: string[]): string {
  if (items.length <= 1) return items.join("");
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}
