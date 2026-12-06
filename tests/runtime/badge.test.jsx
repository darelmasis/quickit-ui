import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "@/lib";
import { renderWithProvider } from "./test-utils";

describe("Badge", () => {
  it("renders with children", () => {
    renderWithProvider(<Badge>Nuevo</Badge>);
    expect(screen.getByText("Nuevo")).toBeTruthy();
  });

  it("applies semantic colors via color prop", () => {
    renderWithProvider(<Badge color="primary">Primary</Badge>);
    expect(screen.getByText("Primary")).toBeTruthy();
  });

  it("uses accessible contrast for light solid semantic colors", () => {
    const colors = [
      { color: "primary", fill: "blue" },
      { color: "success", fill: "green" },
      { color: "info", fill: "cyan" },
    ];

    renderWithProvider(
      <div>
        {colors.map(({ color }) => (
          <Badge key={color} color={color} variant="solid">
            {color}
          </Badge>
        ))}
      </div>,
    );

    for (const { color, fill } of colors) {
      const badge = screen.getByText(color);
      expect(badge.className).toContain(`bg-${fill}-700`);
      expect(badge.className).toContain("text-white");
    }
  });

  it("renders as a span element", () => {
    renderWithProvider(<Badge>Tag</Badge>);
    expect(screen.getByText("Tag").tagName).toBe("SPAN");
  });
});
