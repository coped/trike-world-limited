import { describe, expect, it } from "vitest";
import { fullTitle } from "./title";

describe("fullTitle", () => {
  it("is the base title without a page title", () => {
    expect(fullTitle()).toBe("Trike World Limited | Dennis Cope");
    expect(fullTitle("")).toBe("Trike World Limited | Dennis Cope");
  });

  it("puts the page title in front of the base title", () => {
    expect(fullTitle("About me")).toBe("About me | Trike World Limited | Dennis Cope");
  });
});
