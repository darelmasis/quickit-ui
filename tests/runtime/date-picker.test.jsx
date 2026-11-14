import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DatePicker } from "@/lib";
import { renderWithProvider } from "./test-utils";

describe("DatePicker", () => {
  it("provides a 24px calendar target without enlarging its icon", () => {
    renderWithProvider(<DatePicker />);

    const calendarButton = screen.getByRole("button", {
      name: "Abrir calendario",
    });

    expect(calendarButton.className).toContain("p-1");
    expect(calendarButton.querySelector("svg")?.getAttribute("class")).toContain(
      "size-4",
    );
  });

  it("keeps the calendar button disabled when the field is disabled", () => {
    renderWithProvider(<DatePicker disabled />);

    const calendarButton = screen.getByRole("button", {
      name: "Abrir calendario",
    });

    expect(calendarButton.disabled).toBe(true);
  });

  it("opens and closes the calendar with the keyboard", async () => {
    const user = userEvent.setup();

    renderWithProvider(
      <>
        <span id="delivery-date-label">Fecha de entrega</span>
        <DatePicker aria-labelledby="delivery-date-label" />
      </>,
    );

    const input = screen.getByRole("combobox", { name: "Fecha de entrega" });
    input.focus();
    expect(document.activeElement).toBe(input);

    await user.keyboard("{ArrowDown}");
    expect(
      await screen.findByRole("dialog", { name: "Selector de fecha" }),
    ).toBeTruthy();
    expect(input.getAttribute("aria-expanded")).toBe("true");

    await user.keyboard("{Escape}");
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(input.hasAttribute("aria-controls")).toBe(false);
  });

  it("switches between day, month, and year views", async () => {
    const user = userEvent.setup();

    renderWithProvider(<DatePicker value={new Date(2026, 3, 18)} />);

    await user.click(screen.getByRole("combobox"));
    const dialog = await screen.findByRole("dialog", {
      name: "Selector de fecha",
    });
    await user.click(
      within(dialog).getByRole("button", { name: "Abril 2026" }),
    );

    await user.click(within(dialog).getByRole("button", { name: "2026" }));

    expect(screen.getByText("2016 - 2027")).toBeTruthy();

    await user.click(
      within(dialog).getByRole("button", { name: "2027", exact: true }),
    );
    await user.click(within(dialog).getByRole("button", { name: "May" }));

    expect(
      within(dialog).getByRole("button", { name: /^1 mayo 2027$/i }),
    ).toBeTruthy();
    expect(
      within(dialog).getByRole("button", { name: "Mayo 2027" }),
    ).toBeTruthy();
  }, 10000);
});
