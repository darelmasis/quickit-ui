import { describe, expect, it } from "vitest";
import {
  serializePlaygroundCode,
  serializePlaygroundProps,
} from "@/website/playground-serializer";

describe("serializador del Playground", () => {
  it("omite booleanos falsos por defecto y conserva valores true", () => {
    expect(
      serializePlaygroundProps({
        props: {
          disabled: false,
          fullWidth: true,
          clearButton: false,
          loading: null,
          required: undefined,
        },
        allowedProps: [
          "disabled",
          "fullWidth",
          "clearButton",
          "loading",
          "required",
        ],
        defaults: { clearButton: true },
      }),
    ).toBe("fullWidth clearButton={false}");
  });

  it("escapa strings y conserva números como expresiones numéricas", () => {
    expect(
      serializePlaygroundProps({
        props: {
          label: 'Texto "seguro"\nsegunda línea',
          count: 4,
        },
        allowedProps: ["label", "count"],
      }),
    ).toBe('label={"Texto \\"seguro\\"\\nsegunda línea"} count={4}');
  });

  it("serializa arrays y objetos anidados como expresiones JSX válidas", () => {
    expect(
      serializePlaygroundProps({
        props: {
          steps: [{ title: "Paso 1", optional: false }],
          config: { page: 2, filters: ["activos", "recientes"] },
        },
        allowedProps: ["steps", "config"],
      }),
    ).toBe(
      'steps={[{"title":"Paso 1","optional":false}]} config={{"page":2,"filters":["activos","recientes"]}}',
    );
  });

  it("omite propiedades inexistentes y genera imports para los children", () => {
    const code = serializePlaygroundCode({
      componentName: "FormControl",
      props: {
        disabled: false,
        unknownProp: "no debe aparecer",
      },
      allowedProps: ["disabled"],
      children: '<Label>Nombre</Label>\n<Input placeholder="Nombre" />',
    });

    expect(code).toBe(
      'import { FormControl, Input, Label } from "quickit-ui";\n\n<FormControl>\n  <Label>Nombre</Label>\n  <Input placeholder="Nombre" />\n</FormControl>',
    );
    expect(code).not.toContain("unknownProp");
  });

  it("representa children vacíos con un elemento autocerrado", () => {
    expect(
      serializePlaygroundCode({
        componentName: "Button",
        props: { disabled: false },
        allowedProps: ["disabled"],
      }),
    ).toBe('import { Button } from "quickit-ui";\n\n<Button />');
  });

  it("rechaza datos que no pueden representarse sin pérdida", () => {
    expect(() =>
      serializePlaygroundProps({
        props: { value: Number.POSITIVE_INFINITY },
        allowedProps: ["value"],
      }),
    ).toThrow(/número finito/);

    const cyclic = {};
    cyclic.self = cyclic;

    expect(() =>
      serializePlaygroundProps({
        props: { value: cyclic },
        allowedProps: ["value"],
      }),
    ).toThrow(/referencias cíclicas/);
  });
});
