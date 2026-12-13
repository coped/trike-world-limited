import Link from "next/link";
import { blogEnabled } from "@/lib/blog/flags";
import BurgerToggle from "./BurgerToggle";

export default function Navbar() {
  return (
    <nav
      id="navbar"
      className="navbar is-fixed-top is-dark is-spaced"
      role="navigation"
      aria-label="main navigation"
    >
      <div className="navbar-brand">
        <Link href="/" className="navbar-item">
          <img
            src="https://trikeworldlimited.s3-us-west-1.amazonaws.com/misc/trikeworldltd-logo-light.png"
            id="logo"
            alt="Trike World Ltd."
          />
        </Link>

        <BurgerToggle target="navbar-options" />
      </div>

      <div id="navbar-options" className="navbar-menu is-size-5">
        <div className="navbar-end">
          <Link href="/" className="navbar-item">
            Home
          </Link>
          <Link href="/about" className="navbar-item">
            About me
          </Link>
          <Link href="/contact" className="navbar-item">
            Contact
          </Link>
          {blogEnabled() && (
            <Link href="/posts" className="navbar-item">
              Blog
            </Link>
          )}

          <div className="navbar-item has-dropdown is-hoverable">
            <a className="navbar-link">Galleries</a>

            <div className="navbar-dropdown is-right is-size-5">
              <Link href="/galleries/charles" className="navbar-item">
                Charles&apos;s build
              </Link>
              <Link href="/galleries/tim" className="navbar-item">
                Tim&apos;s build
              </Link>
              <Link href="/galleries/red-trike" className="navbar-item">
                Red trike
              </Link>
              <Link href="/galleries/roth-body" className="navbar-item">
                Roth body
              </Link>
              <Link href="/galleries/twin-turbo" className="navbar-item">
                Twin turbo
              </Link>
              <hr className="navbar-divider" />
              <Link href="/galleries/misc" className="navbar-item">
                Miscellaneous
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
