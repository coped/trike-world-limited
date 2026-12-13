const BASE_TITLE = "Trike World Limited | Dennis Cope";

/**
 * Port of the Rails `full_title` helper: "<Page> | Trike World Limited | Dennis Cope",
 * or just the base title when no page title is given.
 */
export function fullTitle(title = ""): string {
  return title === "" ? BASE_TITLE : `${title} | ${BASE_TITLE}`;
}
