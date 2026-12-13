export type PageItem = number | "gap";

/**
 * The page links will_paginate shows (inner window 4, outer window 1), with
 * "gap" where it prints an ellipsis.
 */
export function pageItems(current: number, total: number, inner = 4, outer = 1): PageItem[] {
  let from = current - inner;
  let to = current + inner;
  if (to > total) {
    from -= to - total;
    to = total;
  }
  if (from < 1) {
    to = Math.min(to + (1 - from), total);
    from = 1;
  }

  const range = (a: number, b: number) =>
    Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

  const left: PageItem[] =
    outer + 3 < from ? [...range(1, outer + 1), "gap"] : range(1, from - 1);
  const right: PageItem[] =
    total - outer - 2 > to ? ["gap", ...range(total - outer, total)] : range(to + 1, total);

  return [...left, ...range(from, to), ...right];
}
