/** Date helpers that mirror the Rails post card's "Posted: …" line. */

const PHOENIX = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Phoenix",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** `strftime("%m-%d-%Y %l:%M %p")` in America/Phoenix, e.g. "07-04-2026  3:05 PM". */
export function formatPosted(date: Date): string {
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    PHOENIX.formatToParts(date).find((p) => p.type === type)?.value ?? "";
  return `${part("month")}-${part("day")}-${part("year")} ${part("hour").padStart(2, " ")}:${part("minute")} ${part("dayPeriod").toUpperCase()}`;
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** Rails' `time_ago_in_words` (without seconds), e.g. "about 2 hours". */
export function timeAgoInWords(from: Date, to: Date = new Date()): string {
  const minutes = Math.round(Math.abs(to.getTime() - from.getTime()) / 60_000);

  if (minutes < 1) return "less than a minute";
  if (minutes < 2) return "1 minute";
  if (minutes < 45) return `${minutes} minutes`;
  if (minutes < 90) return "about 1 hour";
  if (minutes < 1440) return `about ${plural(Math.round(minutes / 60), "hour")}`;
  if (minutes < 2520) return "1 day";
  if (minutes < 43200) return plural(Math.round(minutes / 1440), "day");
  if (minutes < 86400) return `about ${plural(Math.round(minutes / 43200), "month")}`;
  if (minutes < 525600) return plural(Math.round(minutes / 43200), "month");

  const years = Math.floor(minutes / 525600);
  const remainder = minutes % 525600;
  if (remainder < 131400) return `about ${plural(years, "year")}`;
  if (remainder < 394200) return `over ${plural(years, "year")}`;
  return `almost ${plural(years + 1, "year")}`;
}
