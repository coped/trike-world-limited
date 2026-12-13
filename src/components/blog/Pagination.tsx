import Link from "next/link";
import { pageItems } from "@/lib/blog/pagination";

const href = (page: number) => (page === 1 ? "/posts" : `/posts?page=${page}`);

/** The will_paginate markup the `.digg_pagination` styles expect. Hidden for one page. */
export default function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination" role="navigation" aria-label="Pagination">
      {page > 1 ? (
        <Link className="previous_page" rel="prev" href={href(page - 1)}>
          &#8592; Previous
        </Link>
      ) : (
        <span className="previous_page disabled" aria-disabled="true">
          &#8592; Previous
        </span>
      )}{" "}
      {pageItems(page, totalPages).map((item, index) =>
        item === "gap" ? (
          <span key={`gap-${index}`} className="gap">
            &hellip;
          </span>
        ) : item === page ? (
          <em key={item} className="current" aria-label={`Page ${item}`} aria-current="page">
            {item}
          </em>
        ) : (
          <Link key={item} aria-label={`Page ${item}`} href={href(item)}>
            {item}
          </Link>
        ),
      )}{" "}
      {page < totalPages ? (
        <Link className="next_page" rel="next" href={href(page + 1)}>
          Next &#8594;
        </Link>
      ) : (
        <span className="next_page disabled" aria-disabled="true">
          Next &#8594;
        </span>
      )}
    </div>
  );
}
