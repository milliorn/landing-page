import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { content } from "../data";
import { GenerateInformationCards } from "./GenerateInformationCards";

describe("GenerateInformationCards", () => {
  it("pairs each caption with its image and dimensions", () => {
    render(<GenerateInformationCards cards={content.infoCards} />);

    expect(screen.getAllByRole("img")).toHaveLength(content.infoCards.length);
    expect(screen.getAllByRole("paragraph")).toHaveLength(
      content.infoCards.length,
    );

    for (const card of content.infoCards) {
      const caption = screen.getByText(card.pText);
      const image = within(caption.parentElement!).getByRole("img", {
        name: card.alt,
      });
      expect(image).toHaveAttribute("alt", card.alt);
      expect(image).toHaveAttribute("src", card.imgSrc);
      expect(image).toHaveAttribute("width", String(card.width));
      expect(image).toHaveAttribute("height", String(card.height));
    }
  });
});
