import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  renderInlineText,
  renderRichAnswer,
  stripInlineFormatting,
} from "./format-inline-text";

describe("inline text formatting", () => {
  it("renders bold, inline code, internal links, and safe external links", () => {
    render(
      <div>
        {renderInlineText(
          "Use **bold**, `V = pi r^2 h`, [Mortgage](/tools/calculators/financial/mortgage-calculator), and [Docs](https://example.com).",
        )}
      </div>,
    );

    expect(screen.getByText("bold").tagName).toBe("STRONG");
    expect(screen.getByText("V = pi r^2 h").tagName).toBe("CODE");
    expect(screen.getByRole("link", { name: "Mortgage" })).toHaveAttribute(
      "href",
      "/tools/calculators/financial/mortgage-calculator",
    );
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
  });

  it("ignores unsafe javascript: links", () => {
    render(<div>{renderInlineText("Click [here](javascript:alert(1))")}</div>);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("renders multi-paragraph and bulleted FAQ answers", () => {
    const { container } = render(
      <div>
        {renderRichAnswer("Intro line\n* **First** point\n* Second point\nClosing line")}
      </div>,
    );
    expect(container.querySelectorAll("p")).toHaveLength(2);
    expect(container.querySelectorAll("li")).toHaveLength(2);
    expect(screen.getByText("First").tagName).toBe("STRONG");
  });

  it("strips inline markdown while leaving plain text unchanged", () => {
    expect(stripInlineFormatting("Plain answer without markdown.")).toBe(
      "Plain answer without markdown.",
    );
    expect(
      stripInlineFormatting("Use **bold**, `code`, and [this link](/tools)."),
    ).toBe("Use bold, code, and this link.");
  });
});
