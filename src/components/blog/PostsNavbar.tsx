import Link from "next/link";
import { logout } from "@/app/(blog)/actions";

/** The logged-in bar: welcome line, "Create new post" and the Account dropdown. */
export default function PostsNavbar({ userId, welcome }: { userId: number; welcome: string }) {
  return (
    <>
      <div className="container">
        <div className="columns">
          <div className="column has-text-left">
            <h2 className="is-size-4">Welcome, {welcome}</h2>
          </div>
          <div className="column has-text-right">
            <Link href="/posts/new" className="button is-primary">
              Create new post
            </Link>{" "}
            <div className="dropdown is-hoverable">
              <div className="dropdown-trigger">
                <button className="button" aria-haspopup="true" aria-controls="dropdown-menu">
                  <span>Account</span>
                  <span className="icon is-small">
                    <img
                      src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/misc/angle-down-solid-black.svg"
                      className="dropdown-arrow"
                      alt=""
                    />
                  </span>
                </button>
              </div>
              <div className="dropdown-menu" id="dropdown-menu" role="menu">
                <div className="dropdown-content">
                  <Link href={`/users/${userId}/edit`} className="dropdown-item">
                    Account settings
                  </Link>
                  <hr className="dropdown-divider" />
                  <form action={logout} className="logout-form">
                    <button className="dropdown-item" type="submit">
                      Log out
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr />
    </>
  );
}
