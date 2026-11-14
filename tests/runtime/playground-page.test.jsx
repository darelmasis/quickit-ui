import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { renderWithProvider } from "./test-utils";
import PlaygroundPage from "@/website/sections/PlaygroundPage";

describe("PlaygroundPage", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/playground");
  });

  it("names color options and exposes the selected color state", async () => {
    const user = userEvent.setup();
    renderWithProvider(<PlaygroundPage />);

    const colorGroup = screen.getByRole("group", { name: "Color" });
    const neutral = within(colorGroup).getByRole("button", {
      name: "Seleccionar el color neutro",
    });
    const primary = within(colorGroup).getByRole("button", {
      name: "Seleccionar el color primario",
    });

    expect(neutral.getAttribute("aria-pressed")).toBe("true");
    expect(primary.getAttribute("aria-pressed")).toBe("false");

    primary.focus();
    await user.keyboard("{Enter}");

    expect(primary.getAttribute("aria-pressed")).toBe("true");
    expect(neutral.getAttribute("aria-pressed")).toBe("false");
  });

  it("keeps the page heading hierarchy at one level per section", () => {
    renderWithProvider(<PlaygroundPage />);

    expect(
      screen.getByRole("heading", { name: "Button", level: 1 }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Apariencia", level: 2 }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Documentación de props", level: 2 }),
    ).toBeTruthy();
  });

  it("names the Range preview and prioritizes a custom accessible label", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/playground#range");

    renderWithProvider(<PlaygroundPage />);

    const slider = screen.getByRole("slider", { name: "Valor del rango" });
    expect(slider).toBeTruthy();

    const labelInput = screen.getByRole("textbox", {
      name: "Etiqueta accesible",
    });
    await user.clear(labelInput);
    await user.type(labelInput, "Nivel de zoom");

    expect(
      screen.getByRole("slider", { name: "Nivel de zoom" }),
    ).toBeTruthy();
    expect(screen.queryByRole("slider", { name: "Valor del rango" })).toBeNull();
  });
});
