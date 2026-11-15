import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DatePicker } from "@/lib";
import { renderWithProvider } from "./test-utils";

describe("DatePicker", () => {
  it("opens the calendar from the field without rendering a caret button", async () => {
    const user = userEvent.setup();
    renderWithProvider(<DatePicker />);

    const input = screen.getByRole("combobox");
    expect(
      screen.queryByRole("button", { name: "Abrir calendario" }),
    ).toBeNull();

    await user.click(input);
    expect(
      await screen.findByRole("dialog", { name: "Selector de fecha" }),
    ).toBeTruthy();
  });

  it("keeps the field disabled", () => {
    renderWithProvider(<DatePicker disabled />);

    expect(screen.getByRole("combobox").disabled).toBe(true);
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

  it("joins adjacent selected days without changing the calendar cell gaps", async () => {
    const user = userEvent.setup();

    renderWithProvider(
      <DatePicker
        selectionMode="between"
        defaultValue={{
          from: new Date(2025, 4, 5),
          to: new Date(2025, 4, 7),
        }}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    const calendar = await screen.findByRole("dialog", {
      name: "Selector de rango de fechas",
    });
    const start = within(calendar).getByRole("button", {
      name: "5 Mayo 2025",
    });
    const middle = within(calendar).getByRole("button", {
      name: "6 Mayo 2025",
    });
    const end = within(calendar).getByRole("button", {
      name: "7 Mayo 2025",
    });

    expect(start.parentElement.querySelector('[aria-hidden="true"]')).toBeTruthy();
    expect(middle.parentElement.querySelector('[aria-hidden="true"]')).toBeTruthy();
    expect(end.parentElement.querySelector('[aria-hidden="true"]')).toBeNull();
    expect(start.parentElement.parentElement.className).toContain("gap-0.5");
  });

  it("previews a range without outlining each hovered date", async () => {
    const user = userEvent.setup();

    renderWithProvider(
      <DatePicker
        selectionMode="between"
        defaultValue={{ from: new Date(2025, 4, 5), to: null }}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    const calendar = await screen.findByRole("dialog", {
      name: "Selector de rango de fechas",
    });
    const middle = within(calendar).getByRole("button", {
      name: "6 Mayo 2025",
    });

    await user.hover(
      within(calendar).getByRole("button", { name: "7 Mayo 2025" }),
    );

    expect(middle.className).toContain("bg-neutral-400/25");
    expect(middle.className).not.toContain("ring-1");
  });
});
