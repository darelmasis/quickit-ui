import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TimePicker } from "@/lib";
import { renderWithProvider } from "./test-utils";

describe("TimePicker", () => {
  it("selects a time and emits the normalized value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    renderWithProvider(
      <TimePicker
        defaultValue="10:00"
        placeholder="Hora"
        minuteStep={30}
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    expect(screen.getByRole("dialog", { name: "Selector de hora" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Aumentar minuto" }));
    await user.click(screen.getByRole("button", { name: "PM" }));
    await user.click(screen.getByRole("button", { name: "Aplicar" }));

    expect(screen.getAllByRole("combobox")[0].value).toBe("10:30 PM");
    expect(onChange).toHaveBeenLastCalledWith("22:30");
  }, 15000);

  it("clears the current time from the action button", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    renderWithProvider(
      <TimePicker
        defaultValue="14:30"
        clearButtonLabel="Limpiar hora"
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Limpiar hora" }));

    expect(screen.getAllByRole("combobox")[0].value).toBe("");
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it("supports keyboard activation and wraps the hour in a 24-hour cycle", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    renderWithProvider(
      <TimePicker
        defaultValue="23:30"
        hourCycle="24h"
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    const incrementHour = screen.getByRole("button", { name: "Aumentar hora" });
    incrementHour.focus();
    await user.keyboard("{Enter}");
    await user.click(screen.getByRole("button", { name: "Aplicar" }));

    expect(onChange).toHaveBeenLastCalledWith("00:30");
  });

  it("localizes its default accessible labels", async () => {
    renderWithProvider(
      <TimePicker hourCycle="24h" />,
      { lang: "en" },
    );

    expect(screen.getByRole("button", { name: "Open time picker" })).toBeTruthy();
    await userEvent.setup().click(screen.getByRole("button", { name: "Open time picker" }));
    expect(screen.getByRole("dialog", { name: "Time picker" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Increase hour" })).toBeTruthy();
  });
});
