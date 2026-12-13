import { describe, expect, it } from "vitest";
import { pageItems } from "./pagination";
import { timeAgoInWords } from "./time";

describe("pageItems", () => {
  it("lists every page when there are few", () => {
    expect(pageItems(1, 3)).toEqual([1, 2, 3]);
  });

  it("puts gaps around the inner window, as will_paginate does", () => {
    expect(pageItems(10, 20)).toEqual([1, 2, "gap", 6, 7, 8, 9, 10, 11, 12, 13, 14, "gap", 19, 20]);
    expect(pageItems(1, 20)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, "gap", 19, 20]);
  });
});

describe("timeAgoInWords", () => {
  const now = new Date("2026-06-01T12:00:00Z");
  const ago = (minutes: number) => timeAgoInWords(new Date(now.getTime() - minutes * 60_000), now);

  it("matches Rails' wording", () => {
    expect(ago(0)).toBe("less than a minute");
    expect(ago(1)).toBe("1 minute");
    expect(ago(30)).toBe("30 minutes");
    expect(ago(60)).toBe("about 1 hour");
    expect(ago(180)).toBe("about 3 hours");
    expect(ago(1500)).toBe("1 day");
    expect(ago(1440 * 9)).toBe("9 days");
    expect(ago(43200 * 1.2)).toBe("about 1 month");
    expect(ago(43200 * 4)).toBe("4 months");
    expect(ago(525600 * 2 + 1000)).toBe("about 2 years");
  });
});
