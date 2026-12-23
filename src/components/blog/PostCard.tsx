import Link from "next/link";
import type { Post, User } from "@/lib/blog/store";
import { formatPosted, timeAgoInWords } from "@/lib/blog/time";
import DeletePostLink from "./DeletePostLink";

export default function PostCard({
  post,
  author,
  isAuthor,
}: {
  post: Post;
  author: User | undefined;
  isAuthor: boolean;
}) {
  return (
    <li id={`post-${post.id}`}>
      <div className="container column is-8">
        <div className="card">
          <div className="card-content">
            <div className="content has-text-centered">
              <h2 className="title has-text-weight-light is-size-2">{post.title}</h2>
            </div>
          </div>
          {post.imageUrl && (
            <div className="card-image has-text-centered">
              <a href={post.imageUrl} aria-label={`Photo from the post "${post.title}"`}>
                <img
                  src={post.imageUrl}
                  style={{ maxWidth: "min(1000px, 100%)", maxHeight: "1000px" }}
                  alt=""
                />
              </a>
            </div>
          )}
          <div className="card-content">
            <p className="paragraph">{post.body}</p>
            <div className="media">
              <div className="media-left">
                <figure className="image is-48x48">
                  <img src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/misc/96x96.png" alt="" />
                </figure>
              </div>
              <div className="media-content columns">
                <div className="column">
                  <p className="title is-size-4">
                    {author && <Link href={`/users/${author.id}`}>{author.name}</Link>}
                  </p>
                  <p className="subtitle is-size-6">
                    Posted: {formatPosted(post.createdAt)} ({timeAgoInWords(post.createdAt)} ago)
                  </p>
                </div>
                <div className="media-right column">
                  {isAuthor && (
                    <p className="column has-text-right">
                      <Link href={`/posts/${post.id}/edit`}>Edit</Link> |{" "}
                      <DeletePostLink postId={post.id}>Delete</DeletePostLink>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
