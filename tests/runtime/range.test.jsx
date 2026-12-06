import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Range } from "@/lib";
import { renderWithProvider } from "./test-utils";

describe("Range", () => {
  it("keeps neutral and semantic fills distinguishable in light and dark themes", () => {
    const darkView = renderWithProvider(
      <>
        <Range aria-label="Neutral dark" defaultValue={50} />
        <Range aria-label="Dark color" color="dark" defaultValue={50} />
      </>,
      { theme: "dark" },
    );
    const darkNeutral = screen.getByRole("slider", { name: "Neutral dark" });
    const darkTrack = darkNeutral.parentElement.firstElementChild;
    const darkColor = screen.getByRole("slider", { name: "Dark color" });
    const darkColorTrack = darkColor.parentElement.firstElementChild;

    expect(darkTrack.firstElementChild.className).toContain("bg-neutral-400");
    expect(darkColorTrack.className).toContain("bg-neutral-100");
    expect(darkColorTrack.firstElementChild.className).toContain("bg-neutral-950");
    darkView.unmount();

    renderWithProvider(
      <Range aria-label="Light color" color="light" defaultValue={50} />,
    );
    const lightColor = screen.getByRole("slider", { name: "Light color" });
    const lightTrack = lightColor.parentElement.firstElementChild;

    expect(lightTrack.className).toContain("bg-neutral-800");
    expect(lightTrack.firstElementChild.className).toContain("bg-neutral-100");
  });

  it("refleja defaultValue en modo no controlado y emite onValueChange", () => {
    const onValueChange = vi.fn();

    renderWithProvider(
      <Range min={0} max={100} defaultValue={40} onValueChange={onValueChange} />,
    );

    const input = screen.getByRole("slider");
    expect(input.value).toBe("40");

    fireEvent.change(input, { target: { value: "41" } });
    expect(onValueChange).toHaveBeenCalled();
  });

  it("evita NaN cuando max es menor o igual que min", () => {
    renderWithProvider(<Range min={10} max={10} value={10} />);
    const input = screen.getByRole("slider");
    expect(input.value).toBe("10");
  });

  it("soporta rango doble [inicio, fin] y emite tuple", () => {
    const onValueChange = vi.fn();

    renderWithProvider(
      <Range
        min={0}
        max={100}
        range
        defaultValue={[20, 70]}
        onValueChange={onValueChange}
      />,
    );

    const sliders = screen.getAllByRole("slider");
    expect(sliders).toHaveLength(2);
    expect(sliders[0].value).toBe("20");
    expect(sliders[1].value).toBe("70");

    fireEvent.change(sliders[1], { target: { value: "80" } });
    expect(onValueChange).toHaveBeenLastCalledWith([20, 80]);
  });

  it("soporta orientación vertical", () => {
    renderWithProvider(
      <Range orientation="vertical" defaultValue={60} className="h-40" />,
    );
    const input = screen.getByRole("slider");
    expect(input.value).toBe("60");
  });

  it("cambia con la rueda del mouse cuando allowWheel está activo", () => {
    const onValueChange = vi.fn();
    renderWithProvider(<Range defaultValue={40} step={5} onValueChange={onValueChange} />);

    const input = screen.getByRole("slider");
    fireEvent.wheel(input, { deltaY: -120 });
    expect(onValueChange).toHaveBeenLastCalledWith(45);
  });

  it("no bloquea la rueda cuando allowWheel es false", () => {
    const onValueChange = vi.fn();

    renderWithProvider(
      <Range defaultValue={40} step={5} allowWheel={false} onValueChange={onValueChange} />,
    );

    const input = screen.getByRole("slider");
    const wheelEvent = new WheelEvent("wheel", {
      bubbles: true,
      cancelable: true,
      deltaY: -120,
    });

    input.dispatchEvent(wheelEvent);

    expect(wheelEvent.defaultPrevented).toBe(false);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(input.value).toBe("40");
  });

  it("mantiene la actualizacion interna aunque el consumer pase onChange", () => {
    const onChange = vi.fn();

    renderWithProvider(
      <Range
        min={0}
        max={100}
        defaultValue={20}
        onChange={onChange}
      />,
    );

    const input = screen.getByRole("slider");
    fireEvent.change(input, { target: { value: "55" } });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(input.value).toBe("55");
  });

  it("diferencia accesiblemente los thumbs y su orden de foco en modo dual", async () => {
    const user = userEvent.setup();

    renderWithProvider(
      <>
        <span id="range-label">Precio</span>
        <Range
          range
          defaultValue={[10, 70]}
          aria-labelledby="range-label"
        />
      </>,
    );

    const startSlider = screen.getByRole("slider", {
      name: /precio valor mínimo/i,
    });
    const endSlider = screen.getByRole("slider", {
      name: /precio valor máximo/i,
    });

    await user.tab();
    expect(document.activeElement).toBe(startSlider);
    expect(
      [...startSlider.parentElement.querySelectorAll("*")].filter((element) =>
        element.classList.contains("ring-2"),
      ),
    ).toHaveLength(1);

    await user.tab();
    expect(document.activeElement).toBe(endSlider);
    expect(
      [...endSlider.parentElement.querySelectorAll("*")].filter((element) =>
        element.classList.contains("ring-2"),
      ),
    ).toHaveLength(1);
  });

  it("combina aria-label con la etiqueta de cada control en modo rango", () => {
    renderWithProvider(
      <Range range aria-label="Precio" defaultValue={[10, 70]} />,
    );

    expect(
      screen.getByRole("slider", { name: "Precio Valor mínimo" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("slider", { name: "Precio Valor máximo" }),
    ).toBeTruthy();
  });

  it("expone un nombre accesible y permite enfocar el slider con teclado", async () => {
    const user = userEvent.setup();

    renderWithProvider(
      <>
        <span id="volume-label">Volumen</span>
        <Range
          aria-labelledby="volume-label"
          min={0}
          max={100}
          step={5}
          defaultValue={40}
          showValueTooltip={false}
        />
      </>,
    );

    const slider = screen.getByRole("slider", { name: "Volumen" });
    await user.tab();

    expect(document.activeElement).toBe(slider);
    expect(
      [...slider.parentElement.querySelectorAll("*")].some((element) =>
        element.classList.contains("ring-2"),
      ),
    ).toBe(true);
  });

  it("expone nombre y límites, y recibe ArrowRight/ArrowLeft al tener foco", async () => {
    const user = userEvent.setup();
    const onKeyDown = vi.fn();

    renderWithProvider(
      <Range
        aria-label="Volumen"
        min={10}
        max={20}
        step={5}
        defaultValue={15}
        onKeyDown={onKeyDown}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Volumen" });
    expect(slider.min).toBe("10");
    expect(slider.max).toBe("20");
    expect(slider.value).toBe("15");
    expect(slider.getAttribute("aria-valuetext")).toBe("15");

    await user.tab();
    expect(document.activeElement).toBe(slider);

    await user.keyboard("{ArrowRight}");
    await user.keyboard("{ArrowLeft}");
    expect(onKeyDown.mock.calls.map(([event]) => event.key)).toEqual([
      "ArrowRight",
      "ArrowLeft",
    ]);
  });

  it("mantiene value controlado y notifica los cambios sincrónicos", () => {
    const onValueChange = vi.fn();

    renderWithProvider(
      <Range
        aria-label="Zoom"
        min={0}
        max={100}
        step={5}
        value={40}
        onValueChange={onValueChange}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Zoom" });
    expect(slider.min).toBe("0");
    expect(slider.max).toBe("100");
    expect(slider.value).toBe("40");

    fireEvent.change(slider, { target: { value: "45" } });

    expect(onValueChange).toHaveBeenCalledWith(45);
    expect(slider.value).toBe("40");
  });

  it("notifica onChange al mover el slider con puntero", () => {
    const onChange = vi.fn();
    const onValueChange = vi.fn();

    renderWithProvider(
      <Range
        aria-label="Volumen"
        min={0}
        max={100}
        defaultValue={20}
        onChange={onChange}
        onValueChange={onValueChange}
      />,
    );

    const slider = screen.getByRole("slider", { name: "Volumen" });
    const root = slider.parentElement;
    vi.spyOn(root, "getBoundingClientRect").mockReturnValue({
      width: 100,
      height: 40,
      left: 0,
      top: 0,
      right: 100,
      bottom: 40,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.pointerDown(root, { clientX: 75, clientY: 20 });

    expect(slider.value).toBe("75");
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenLastCalledWith(75);
  });

  it("expone el estado disabled del slider", () => {
    renderWithProvider(<Range aria-label="Volumen" disabled defaultValue={40} />);

    expect(screen.getByRole("slider", { name: "Volumen" }).disabled).toBe(true);
  });

  it("serializa ambos valores en formularios cuando recibe name en modo dual", () => {
    renderWithProvider(
      <form aria-label="Filtros">
        <Range range name="priceMin" defaultValue={[15, 85]} />
      </form>,
    );

    const form = screen.getByRole("form", { name: "Filtros" });
    const data = new FormData(form);

    expect(data.get("priceMin")).toBe("15");
    expect(data.get("priceMinEnd")).toBe("85");
  });
});
