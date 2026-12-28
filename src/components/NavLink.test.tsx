import { describe, expect, it } from "vitest";
import { navLinkRelAttrs } from "./NavLink";

describe("navLinkRelAttrs", () => {
  it.each([
    "#section",
    "/about",
    "relative/path",
    "mailto:hi@example.com",
    "//example.com",
  ])("omits target and rel for %s", (href) => {
    expect(navLinkRelAttrs(href)).toStrictEqual({});
  });

  it.each(["http://example.com", "https://example.com", "HTTPS://example.com"])(
    "opens %s in a new tab without a referrer",
    (href) => {
      expect(navLinkRelAttrs(href)).toStrictEqual({
        target: "_blank",
        rel: "noreferrer",
      });
    },
  );
});
