import type { Metadata } from "next";
import Link from "next/link";
import Flash from "@/components/blog/Flash";
import Pagination from "@/components/blog/Pagination";
import PostCard from "@/components/blog/PostCard";
import PostsNavbar from "@/components/blog/PostsNavbar";
import { currentUser, readFlash } from "@/lib/blog/session";
import { findUser, listPosts, welcomeName } from "@/lib/blog/store";
import { fullTitle } from "@/lib/title";

export const metadata: Metadata = { title: fullTitle("Blog Name") };

function parsePage(value: string | string[] | undefined): number {
  const page = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

export default async function PostsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const [user, flash, params] = await Promise.all([currentUser(), readFlash(), searchParams]);
  const { posts, page, totalPages } = listPosts(parsePage(params.page));

  return (
    <>
      <Flash messages={flash} fromCookie />
      <div className="container">
        <div className="has-text-right">
          {user ? (
            <PostsNavbar userId={user.id} welcome={welcomeName(user)} />
          ) : (
            <Link href="/login" className="button is-link">
              Log in
            </Link>
          )}
        </div>
      </div>

      <h1 className="title is-size-1 has-text-centered">Not For Sissies!</h1>
      {posts.length > 0 && (
        <ul className="posts">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              author={findUser(post.userId)}
              isAuthor={user?.id === post.userId}
            />
          ))}
        </ul>
      )}
      <div className="center">
        <div className="column is-7 digg_pagination">
          <Pagination page={page} totalPages={totalPages} />
        </div>
      </div>
    </>
  );
}
