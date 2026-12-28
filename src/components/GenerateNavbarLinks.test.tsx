import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { content } from "../data";
import { sectionIds } from "../sectionIds";
import { GenerateNavbarLinks } from "./GenerateNavbarLinks";
import { NavbarLinks } from "./NavbarLinks";

describe("GenerateNavbarLinks", () => {
  it("renders the site navigation with one same-tab link per section", () => {
    render(
      <NavbarLinks
        linkFirst={content.navLinkFirst}
        linkMiddle={content.navLinkMiddle}
        linkLast={content.navLinkLast}
      />,
    );

    const sections = [
      [content.navLinkFirst, sectionIds.hero],
      [content.navLinkMiddle, sectionIds.info],
      [content.navLinkLast, sectionIds.contact],
    ] as const;
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(sections.length);
    expect(screen.getAllByRole("link")).toHaveLength(sections.length);

    sections.forEach(([name, id], index) => {
      const link = within(items[index]!).getByRole("link", { name });
      expect(link).toHaveAttribute("href", `${import.meta.env.BASE_URL}#${id}`);
      expect(link).toHaveClass("inline-block");
      expect(link).not.toHaveAttribute("target");
      expect(link).not.toHaveAttribute("rel");
    });
  });

  it("opens only HTTP(S) links in a new tab", () => {
    const externalLinks = [
      { linkText: "Docs", href: "http://example.com/docs" },
      { linkText: "Support", href: "https://example.com/support" },
    ];
    render(
      <ul>
        <GenerateNavbarLinks
          navbarLinksData={[{ linkText: "Home", href: "/" }, ...externalLinks]}
        />
      </ul>,
    );

    const home = screen.getByRole("link", { name: "Home" });
    expect(home).not.toHaveAttribute("target");
    expect(home).not.toHaveAttribute("rel");

    for (const { linkText, href } of externalLinks) {
      const link = screen.getByRole("link", { name: linkText });
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noreferrer");
    }
  });
});
