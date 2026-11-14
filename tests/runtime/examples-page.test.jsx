import { act, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderWithProvider } from "./test-utils";
import ExamplesPage from "@/website/sections/ExamplesPage";
import { EXAMPLE_FLOWS } from "@/website/examples/flows";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ExamplesPage", () => {
  it("renders without invalid component types", () => {
    renderWithProvider(<ExamplesPage />);

    expect(
      screen.getByRole("heading", { name: "Ejemplos de producto reales" }),
    ).toBeTruthy();
  });

  it("uses a labeled navigation landmark for flow links", () => {
    renderWithProvider(<ExamplesPage />);

    const navigation = screen.getByRole("navigation", {
      name: "Navegación de flujos reales",
    });

    expect(within(navigation).getAllByRole("link")).toHaveLength(
      EXAMPLE_FLOWS.length,
    );
    expect(screen.queryByRole("tablist")).toBeNull();
  });

  it("loads a demo when its section approaches the viewport", async () => {
    const observers = [];

    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback) {
          this.callback = callback;
          this.target = null;
          observers.push(this);
        }

        observe(target) {
          this.target = target;
        }

        disconnect() {
          this.disconnected = true;
        }
      },
    );

    renderWithProvider(<ExamplesPage />);

    const schedulingContainer = document
      .getElementById("scheduling")
      .querySelector("[aria-busy]");
    expect(schedulingContainer.getAttribute("aria-busy")).toBe("true");
    expect(
      screen.queryByRole("slider", { name: "Duración (minutos)" }),
    ).toBeNull();

    const schedulingObserver = observers.find(
      ({ target }) => target.closest("#scheduling"),
    );

    await act(async () => {
      schedulingObserver.callback([
        { isIntersecting: true, target: schedulingObserver.target },
      ]);
    });

    expect(schedulingContainer.getAttribute("aria-busy")).toBe("false");
    expect(schedulingObserver.disconnected).toBe(true);
    expect(
      await screen.findByRole("slider", { name: "Duración (minutos)" }),
    ).toBeTruthy();
  });

  it("renders examples eagerly when IntersectionObserver is unavailable", async () => {
    vi.stubGlobal("IntersectionObserver", undefined);

    renderWithProvider(<ExamplesPage />);

    const schedulingContainer = document
      .getElementById("scheduling")
      .querySelector("[aria-busy]");
    expect(schedulingContainer.getAttribute("aria-busy")).toBe("false");
    expect(
      await screen.findByRole("slider", { name: "Duración (minutos)" }),
    ).toBeTruthy();
  });
});
