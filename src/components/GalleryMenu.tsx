import Link from "next/link";
import { Fragment } from "react";

const MENU_IMAGES = "https://trikeworldlimited.s3-us-west-1.amazonaws.com/menu_images";

const GALLERIES = [
  {
    href: "/galleries/charles",
    image: `${MENU_IMAGES}/IMG_20190521_120955261-300x225-comp.jpg`,
    alt: "Link to Charles's build gallery",
    label: "Charles's build",
  },
  {
    href: "/galleries/tim",
    image: `${MENU_IMAGES}/IMG_20190713_143707371_HDR-300x225-comp.jpg`,
    alt: "Link to Tim's build gallery",
    label: "Tim's build",
  },
  {
    href: "/galleries/red-trike",
    image: `${MENU_IMAGES}/20180515_094812-300x225-comp.jpg`,
    alt: "Link to red trike gallery",
    label: "Red trike",
  },
  {
    href: "/galleries/roth-body",
    image: `${MENU_IMAGES}/IMG_20190421_171638363-300x225-comp.jpg`,
    alt: "Link to Roth body gallery",
    label: "Roth body",
  },
  {
    href: "/galleries/twin-turbo",
    image: `${MENU_IMAGES}/101_1391-300x225-comp.jpg`,
    alt: "Link to twin turbo gallery",
    label: "Twin turbo",
  },
  {
    href: "/galleries/misc",
    image: `${MENU_IMAGES}/20180724_184420-300x225-comp.jpg`,
    alt: "Link to twin miscellaneous gallery",
    label: "Miscellaneous",
  },
];

/**
 * The "Galleries" sidebar, hidden on mobile. Its children stay flat siblings,
 * as in the Rails partial, because Bulma's menu spacing uses :first-child.
 */
export default function GalleryMenu() {
  return (
    <aside
      className="menu has-text-centered is-hidden-mobile"
      aria-labelledby="gallery-menu-heading"
    >
      <h2 id="gallery-menu-heading" className="is-size-3">
        Galleries
      </h2>
      {GALLERIES.map((gallery) => (
        <Fragment key={gallery.href}>
          <hr />
          <ul className="menu-list">
            <li>
              <Link href={gallery.href}>
                <img src={gallery.image} alt={gallery.alt} />
              </Link>
            </li>
          </ul>
          <p className="menu-label">{gallery.label}</p>
        </Fragment>
      ))}
    </aside>
  );
}
