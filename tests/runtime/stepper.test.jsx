import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Stepper } from "@/lib";
import { renderWithProvider } from "./test-utils";

describe("Stepper", () => {
  it("renders step titles from steps prop", () => {
    renderWithProvider(
      <Stepper steps={[{ title: "Paso 1" }, { title: "Paso 2" }]} />,
    );
    expect(screen.getByText("Paso 1")).toBeTruthy();
    expect(screen.getByText("Paso 2")).toBeTruthy();
  });

  it("marks current step with aria-current", () => {
    renderWithProvider(
      <Stepper activeStep={0} steps={[{ title: "Primero" }, { title: "Segundo" }]} />,
    );
    const currentStep = screen.getByRole("button", {
      name: "Primero Paso actual 1 de 2",
    });
    const pendingStep = screen.getByRole("button", {
      name: "Segundo Paso 2 de 2, pendiente",
    });
    expect(currentStep.getAttribute("aria-current")).toBe("step");
    expect(pendingStep.hasAttribute("aria-current")).toBe(false);
  });

  it("renders nav landmark", () => {
    renderWithProvider(
      <Stepper steps={[{ title: "Uno" }]} />,
    );
    expect(
      screen.getByRole("navigation", { name: "Progreso" }),
    ).toBeTruthy();
  });

  it("provides accessible names and states for completed, current, and pending steps", () => {
    renderWithProvider(
      <Stepper
        activeStep={1}
        steps={[
          { title: "Datos personales", description: "Tu nombre y correo" },
          { title: "Pago" },
          { title: "Confirmación" },
        ]}
      />,
    );

    const completedStep = screen.getByRole("button", {
      name: "Datos personales Paso 1 de 3, completado",
    });
    const currentStep = screen.getByRole("button", {
      name: "Pago Paso actual 2 de 3",
    });
    const pendingStep = screen.getByRole("button", {
      name: "Confirmación Paso 3 de 3, pendiente",
    });

    expect(completedStep.disabled).toBe(true);
    expect(currentStep.getAttribute("aria-current")).toBe("step");
    expect(pendingStep.disabled).toBe(true);

    const descriptionId = completedStep.getAttribute("aria-describedby");
    expect(descriptionId).toBeTruthy();
    expect(document.getElementById(descriptionId).textContent).toBe(
      "Tu nombre y correo",
    );
  });

  it("supports sequential keyboard focus and Enter/Space activation", async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();

    renderWithProvider(
      <Stepper
        activeStep={0}
        onStepChange={onStepChange}
        steps={[{ title: "Datos" }, { title: "Pago" }]}
      />,
    );

    const dataStep = screen.getByRole("button", {
      name: "Datos Paso actual 1 de 2",
    });
    const paymentStep = screen.getByRole("button", {
      name: "Pago Paso 2 de 2, pendiente",
    });

    await user.tab();
    expect(document.activeElement).toBe(dataStep);
    await user.keyboard("{Enter}");
    expect(onStepChange).toHaveBeenLastCalledWith(0);

    await user.tab();
    expect(document.activeElement).toBe(paymentStep);
    await user.keyboard(" ");
    expect(onStepChange).toHaveBeenLastCalledWith(1);
  });

  it("provides localized accessible names", () => {
    renderWithProvider(
      <Stepper activeStep={0} steps={[{ title: "Payment" }, { title: "Review" }]} />,
      { lang: "en" },
    );

    const currentStep = screen.getByRole("button", {
      name: "Payment Current step, 1 of 2",
    });
    const pendingStep = screen.getByRole("button", {
      name: "Review Step 2 of 2, pending",
    });

    expect(currentStep.getAttribute("aria-current")).toBe("step");
    expect(pendingStep.disabled).toBe(true);
  });

  it("uses a fallback name and keeps explicitly non-clickable steps disabled", async () => {
    const user = userEvent.setup();
    const onStepChange = vi.fn();

    renderWithProvider(
      <Stepper
        activeStep={0}
        onStepChange={onStepChange}
        steps={[{ title: "Datos" }, { clickable: false }]}
      />,
    );

    const pendingStep = screen.getByRole("button", {
      name: "Paso 2 Paso 2 de 2, pendiente",
    });

    expect(pendingStep.disabled).toBe(true);
    await user.click(pendingStep);
    expect(onStepChange).not.toHaveBeenCalled();
  });

  it("localizes generated step names and forwards navigation attributes", () => {
    renderWithProvider(
      <Stepper
        aria-label="Custom progress"
        data-testid="localized-stepper"
        steps={[{}]}
      />,
      { lang: "en" },
    );

    expect(screen.getByRole("navigation", { name: "Custom progress" }).getAttribute("data-testid"))
      .toBe("localized-stepper");
    expect(screen.getByRole("button", { name: "Step 1 Current step, 1 of 1" }))
      .toBeTruthy();
  });
});
