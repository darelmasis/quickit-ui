import { act, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderWithProvider } from "./test-utils";
import ExamplesPage from "@/website/sections/ExamplesPage";
import { EXAMPLE_FLOWS } from "@/website/examples/flows";
import FlowErrorBoundary from "@/website/examples/components/FlowErrorBoundary";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ExamplesPage", () => {
  it("renders without invalid component types", () => {
    renderWithProvider(<ExamplesPage />);

    expect(
      screen.getByRole("heading", { name: "Ejemplos con Quickit UI" }),
    ).toBeTruthy();
  });

  it("groups examples in a labeled navigation landmark with working anchors", () => {
    renderWithProvider(<ExamplesPage />);

    const navigation = screen.getByRole("navigation", {
      name: "Navegación de ejemplos",
    });

    expect(within(navigation).getAllByRole("link")).toHaveLength(
      EXAMPLE_FLOWS.length,
    );
    expect(within(navigation).getByText("Operación")).toBeTruthy();
    for (const flow of EXAMPLE_FLOWS) {
      expect(
        within(navigation).getByRole("link", { name: flow.label }).getAttribute("href"),
      ).toBe(`#${flow.id}`);
      expect(document.getElementById(flow.id)).toBeTruthy();
    }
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
      .querySelector(".min-h-48");
    expect(schedulingContainer.hasAttribute("aria-busy")).toBe(false);
    expect(
      within(schedulingContainer).queryByRole("status", {
        name: "Cargando ejemplo...",
      }),
    ).toBeNull();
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

    expect(schedulingContainer.hasAttribute("aria-busy")).toBe(false);
    expect(schedulingObserver.disconnected).toBe(true);
    expect(
      await screen.findByRole("slider", { name: "Duración (minutos)" }),
    ).toBeTruthy();
  });

  it("loads the requested flow directly from a deep link", async () => {
    const observers = [];
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback) {
        this.callback = callback;
        observers.push(this);
      }

      observe() {}

      disconnect() {}
    },
    );

    renderWithProvider(<ExamplesPage hash="#scheduling" />);

    expect(
    await screen.findByRole("slider", { name: "Duración (minutos)" }),
    ).toBeTruthy();
    expect(
    screen.queryByRole("button", { name: "Invitar persona" }),
    ).toBeNull();
    expect(document.activeElement).toBe(
    document.querySelector("#scheduling-title"),
    );
    expect(observers.length).toBeGreaterThan(0);
  });

  it("renders examples eagerly when IntersectionObserver is unavailable", async () => {
    vi.stubGlobal("IntersectionObserver", undefined);

    renderWithProvider(<ExamplesPage />);

    const schedulingContainer = document
      .getElementById("scheduling")
      .querySelector(".min-h-48");
    expect(schedulingContainer.hasAttribute("aria-busy")).toBe(false);
    expect(
      await screen.findByRole("slider", { name: "Duración (minutos)" }),
    ).toBeTruthy();
  });

  it("copies the source code used by the preview with a public package import", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    renderWithProvider(<ExamplesPage />);
    await user.click(screen.getAllByText("Ver código del ejemplo")[0]);
    await user.click(
      await screen.findByRole(
        "button",
        { name: "Copiar código" },
        { timeout: 10000 },
      ),
    );

    const copiedCode = writeText.mock.calls[0][0];
    expect(copiedCode).toContain('from "quickit-ui";');
    expect(copiedCode).toContain("Acceso al workspace");
    expect(copiedCode).not.toContain("@/lib");
  }, 15000);

  it("shows a recoverable fallback when an example throws", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    function BrokenPreview() {
      throw new Error("Fallo de prueba");
    }

    try {
      renderWithProvider(
        <FlowErrorBoundary flowId="broken">
          <BrokenPreview />
        </FlowErrorBoundary>,
      );

      expect(
        screen.getByRole("alert", { name: /No se pudo mostrar este ejemplo/ }),
      ).toBeTruthy();
      expect(
        screen.getByRole("button", { name: "Recargar página" }),
      ).toBeTruthy();
    } finally {
      consoleError.mockRestore();
    }
  });
});
