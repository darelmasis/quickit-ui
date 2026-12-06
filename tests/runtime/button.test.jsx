import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "@/lib";
import { renderWithProvider } from "./test-utils";

describe("action controls", () => {
  it("disables Button and exposes busy state while loading", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    renderWithProvider(
      <Button loading loadingText="Guardando" onClick={onClick}>
        Guardar
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Guardando" });

    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(button.hasAttribute("disabled")).toBe(true);

    await user.click(button);

    expect(onClick).not.toHaveBeenCalled();
  });

  it("applies shape classes to buttons", () => {
    renderWithProvider(
      <Button
        shape="square"
        color="neutral"
        aria-label="Abrir panel"
      >
        +
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Abrir panel" });

    expect(button.className).toContain("size-11");
    expect(button.className).toContain("border");
    expect(button.className).toContain("active:translate-y-px");
  });

  it("applies active motion by default on square and circle buttons", () => {
    renderWithProvider(
      <div>
        <Button shape="square" color="neutral" aria-label="Abrir acciones">
          +
        </Button>
        <Button shape="circle" color="neutral" aria-label="Abrir favorito">
          +
        </Button>
      </div>,
    );

    const button = screen.getByRole("button", { name: "Abrir acciones" });
    const circleButton = screen.getByRole("button", { name: "Abrir favorito" });

    expect(button.className).toContain("active:translate-y-px");
    expect(circleButton.className).toContain("active:translate-y-px");
  });

  it("applies active color classes to button states", () => {
    renderWithProvider(
      <Button variant="outline" color="neutral" active>
        Activo
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Activo" });

    expect(button.className).toContain("bg-neutral-300");
    expect(button.className).toContain("border-neutral-600");
  });

  it("uses accessible foreground contrast for light semantic button colors", () => {
    const colorStates = [
      { color: "primary", fill: "blue" },
      { color: "success", fill: "green" },
      { color: "info", fill: "cyan" },
    ];

    renderWithProvider(
      <div>
        {colorStates.flatMap(({ color }) => [
          <Button key={`${color}-solid`} color={color} variant="solid">
            {color} sólido
          </Button>,
          <Button key={`${color}-soft`} color={color} variant="soft">
            {color} suave
          </Button>,
        ])}
      </div>,
    );

    for (const { color, fill } of colorStates) {
      const solid = screen.getByRole("button", { name: `${color} sólido` });
      const soft = screen.getByRole("button", { name: `${color} suave` });

      expect(solid.className).toContain(`bg-${fill}-700`);
      expect(solid.className).toContain(`hover:bg-${fill}-800`);
      expect(soft.className).toContain(`hover:bg-${fill}-700`);
      expect(soft.className).toContain("hover:text-white");
    }
  });

  it("switches the default press effect from transform to ripple through QuickitProvider", () => {
    renderWithProvider(
      <Button color="neutral">Guardar</Button>,
      { pressEffect: "ripple" },
    );

    const button = screen.getByRole("button", { name: "Guardar" });

    expect(button.className).not.toContain("active:translate-y-px");
    expect(button.className).toContain("qk-ripple-host");
  });
});
