import Link from "next/link";

export default function Breadcrumb({ current }: { current: string }) {
  return (
    <nav className="breadcrumb" aria-label="breadcrumbs">
      <ul>
        <li>
          <Link href="/posts">Not For Sissies!</Link>
        </li>
        <li className="is-active">
          <a href="#" aria-current="page">
            {current}
          </a>
        </li>
      </ul>
    </nav>
  );
}
