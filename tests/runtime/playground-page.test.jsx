import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithProvider } from "./test-utils";
import PlaygroundPage from "@/website/sections/PlaygroundPage";

function getGeneratedCode(container) {
  return [...container.querySelectorAll("pre code > div")]
    .map((line) => line.lastElementChild?.textContent ?? "")
    .join("\n");
}

describe("PlaygroundPage", () => {
  let originalClipboard;
  let originalRootClassName;

  beforeEach(() => {
    originalClipboard = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    originalRootClassName = document.documentElement.className;
    window.history.replaceState(null, "", "/playground");
  });

  afterEach(() => {
    document.documentElement.className = originalRootClassName;
    if (originalClipboard) {
      Object.defineProperty(navigator, "clipboard", originalClipboard);
    } else {
      Reflect.deleteProperty(navigator, "clipboard");
    }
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

  it("applies the selected theme to the preview and keeps its control inside it", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/playground#badge");
    document.documentElement.classList.add("dark");
    renderWithProvider(<PlaygroundPage />, { theme: "dark" });

    const preview = screen.getByRole("region", {
      name: "Vista previa de Badge",
    });
    const themeButton = within(preview).getByRole("button", {
      name: "Cambiar tema de vista previa. Actual: Sistema, oscuro",
    });
    const badge = within(preview).getByText("Etiqueta");
    const surface = preview.children[0];

    expect(themeButton.className).toContain("absolute");
    expect(themeButton.querySelector("svg")?.getAttribute("viewBox")).toBe(
      "0 0 24 24",
    );
    expect(surface.className).toContain("bg-neutral-800");
    expect(badge.className).toContain("text-neutral-200");

    await user.click(themeButton);

    expect(surface.className).toContain("bg-neutral-50");
    expect(surface.className).not.toContain("bg-neutral-800");
    expect(badge.className).toContain("text-neutral-800");
    expect(themeButton.getAttribute("aria-label")).toBe(
      "Cambiar tema de vista previa. Actual: Claro",
    );
    expect(themeButton.querySelector("svg")?.getAttribute("viewBox")).toBe(
      "0 0 512 512",
    );

    await user.click(themeButton);

    expect(surface.className).toContain("bg-neutral-800");
    expect(badge.className).toContain("text-neutral-200");
    expect(themeButton.querySelector("svg")?.getAttribute("viewBox")).toBe(
      "0 0 384 512",
    );
  });

  it("makes full-width Button previews expand only within a capped width", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/playground#button");
    const { container } = renderWithProvider(<PlaygroundPage />);

    const preview = screen.getByRole("region", {
      name: "Vista previa de Button",
    });
    const getPreviewButton = () =>
      within(preview).getByRole("button", { name: "Botón" });

    expect(getPreviewButton().parentElement.className).not.toContain("max-w-md");

    await user.click(screen.getByRole("checkbox", { name: "Ancho completo" }));

    const previewButton = getPreviewButton();
    expect(previewButton.className).toContain("w-full");
    expect(previewButton.parentElement.className).toContain("max-w-md");
    expect(container.querySelector("pre code")?.textContent).toContain("fullWidth");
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

  it("omits false boolean defaults and keeps the preview aligned with generated props", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProvider(<PlaygroundPage />);
    const generatedCode = () =>
      container.querySelector("pre code")?.textContent ?? "";

    expect(generatedCode()).toContain('import { Button } from "quickit-ui";');
    expect(generatedCode()).not.toContain("fullWidth={false}");
    expect(generatedCode()).not.toContain("loading={false}");
    expect(generatedCode()).not.toContain("disabled={false}");

    const primary = within(screen.getByRole("group", { name: "Color" })).getByRole(
      "button",
      { name: "Seleccionar el color primario" },
    );
    await user.click(primary);

    expect(primary.getAttribute("aria-pressed")).toBe("true");
    expect(generatedCode()).toContain('color={"primary"}');

    const disabled = screen.getByRole("checkbox", { name: "Desactivado" });
    await user.click(disabled);

    expect(screen.getByRole("button", { name: "Botón" }).hasAttribute("disabled")).toBe(
      true,
    );
    expect(generatedCode()).toContain("disabled");
  });

  it("copies the generated code from the accessible copy control", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    renderWithProvider(<PlaygroundPage />);
    await user.click(screen.getByRole("button", { name: "Copiar código" }));

    expect(writeText).toHaveBeenCalledWith(
      'import { Button } from "quickit-ui";\n\n<Button>\n  Botón\n</Button>',
    );
  });

  it("serializes Stepper arrays and numeric values from the preview configuration", () => {
    window.history.replaceState(null, "", "/playground#stepper");
    const { container } = renderWithProvider(<PlaygroundPage />);
    const code = getGeneratedCode(container);

    expect(code).toContain('import { Stepper } from "quickit-ui";');
    expect(code).toContain(
      'steps={[{"title":"Paso 1","description":"Completado"},{"title":"Paso 2","description":"En progreso"},{"title":"Paso 3","description":"Pendiente"}]}',
    );
    expect(code).toContain("activeStep={1}");
  });

  it("names the Range preview and prioritizes a custom accessible label", async () => {
    const user = userEvent.setup();
    window.history.replaceState(null, "", "/playground#range");

    const { container } = renderWithProvider(<PlaygroundPage />);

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

    await user.click(screen.getByRole("checkbox", { name: "Tooltip valor" }));
    expect(getGeneratedCode(container)).toContain("showValueTooltip={false}");
  });
});
