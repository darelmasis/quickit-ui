import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress } from "@/lib";
import { renderWithProvider } from "./test-utils";

describe("Progress", () => {
  it("keeps dark neutral and light/dark semantic fills distinguishable", () => {
    const darkView = renderWithProvider(
      <>
        <Progress value={50} />
        <Progress color="dark" value={50} />
      </>,
      { theme: "dark" },
    );
    const [darkNeutral, darkColor] = screen.getAllByRole("progressbar");

    expect(darkNeutral.className).toContain("bg-neutral-800");
    expect(darkNeutral.firstElementChild.className).toContain("bg-neutral-400");
    expect(darkColor.className).toContain("bg-neutral-100");
    expect(darkColor.firstElementChild.className).toContain("bg-neutral-950");
    darkView.unmount();

    renderWithProvider(<Progress color="light" value={50} />);
    const lightColor = screen.getByRole("progressbar");

    expect(lightColor.className).toContain("bg-neutral-800");
    expect(lightColor.firstElementChild.className).toContain("bg-neutral-100");
  });

  it("renders with progressbar role", () => {
    renderWithProvider(<Progress value={50} />);
    expect(screen.getByRole("progressbar")).toBeTruthy();
  });

  it("sets aria-valuenow correctly", () => {
    renderWithProvider(<Progress value={75} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("75");
  });

  it("clamps value between min and max", () => {
    renderWithProvider(<Progress value={150} min={0} max={100} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });

  it("sets aria-valuemin and aria-valuemax", () => {
    renderWithProvider(<Progress value={5} min={0} max={10} />);
    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuemin")).toBe("0");
    expect(bar.getAttribute("aria-valuemax")).toBe("10");
  });
});
