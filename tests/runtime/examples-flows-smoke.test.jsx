import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderWithProvider } from "./test-utils";
import ExamplesPage from "@/website/sections/ExamplesPage";
import { EXAMPLE_FLOWS } from "@/website/examples/flows";
import { SchedulingFlow } from "@/website/examples/flows/SchedulingFlow";
import { DashboardTableFlow } from "@/website/examples/flows/DashboardTableFlow";
import { SettingsThemeFlow } from "@/website/examples/flows/SettingsThemeFlow";

describe("Examples flows smoke", () => {
  it("renders all flow headings", async () => {
    renderWithProvider(<ExamplesPage />);

    for (const flow of EXAMPLE_FLOWS) {
      const headings = await screen.findAllByRole("heading", { name: flow.title });
      expect(headings.length).toBeGreaterThan(0);
    }
  }, 30000);

  it("gives the scheduling duration slider an accessible name", () => {
    renderWithProvider(<SchedulingFlow />);

    expect(
      screen.getByRole("slider", { name: "Duración (minutos)" }),
    ).toBeTruthy();
  });

  it("filters dashboard rows and only announces loading while it is active", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProvider(<DashboardTableFlow />);

    expect(screen.getByText("6 resultados")).toBeTruthy();
    await user.type(screen.getByRole("textbox", { name: "Buscar flujos" }), "Billing");

    expect(screen.getByText("1 resultados")).toBeTruthy();
    expect(screen.getByText("Billing portal")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Simular carga" }));
    expect(container.querySelector("[aria-busy='true']")).toBeTruthy();
    expect(screen.getByRole("status", { name: "Cargando flujos" })).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Mostrar datos" }));
    expect(container.querySelector("[aria-busy='true']")).toBeNull();
    expect(screen.getByText("Billing portal")).toBeTruthy();
  });

  it("updates settings locally without claiming persistence", async () => {
    const user = userEvent.setup();
    renderWithProvider(<SettingsThemeFlow />);

    await user.click(screen.getByRole("radio", { name: "Oscuro" }));
    await user.click(screen.getByRole("button", { name: "Guardar cambios" }));

    expect(
      screen.getByText(/Los cambios se mantienen solo durante esta sesión/),
    ).toBeTruthy();
    expect(screen.getByText(/Tema: dark/)).toBeTruthy();
  });
});
