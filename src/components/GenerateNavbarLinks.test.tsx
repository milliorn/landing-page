import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GenerateNavbarLinks } from "./GenerateNavbarLinks";

describe("GenerateNavbarLinks", () => {
  it("opens only external links in a new tab", () => {
    render(
      <ul>
        <GenerateNavbarLinks
          navbarLinksData={[
            { linkText: "Home", href: "/" },
            { linkText: "Docs", href: "https://example.com/docs" },
          ]}
        />
      </ul>,
    );

    const home = screen.getByRole("link", { name: "Home" });
    expect(home).not.toHaveAttribute("target");
    expect(home).not.toHaveAttribute("rel");

    const docs = screen.getByRole("link", { name: "Docs" });
    expect(docs).toHaveAttribute("href", "https://example.com/docs");
    expect(docs).toHaveAttribute("target", "_blank");
    expect(docs).toHaveAttribute("rel", "noreferrer");
  });
});
