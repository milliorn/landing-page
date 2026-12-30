import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { content } from "../data";
import { sectionIds } from "../sectionIds";
import { NavbarLinks } from "./NavbarLinks";

describe("NavbarLinks", () => {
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
      expect(link).not.toHaveAttribute("target");
      expect(link).not.toHaveAttribute("rel");
    });
  });
});
