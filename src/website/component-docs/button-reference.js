export const BUTTON_REFERENCE_DOC = {
  slug: "button",
  title: "Button",
  description:
    "Button es la acción base de Quickit. Soporta variantes visuales, tamaños, formas, loading, active states, press effects y ripple sin cambiar de componente.",
  installCode: `import { Button } from "quickit-ui";`,
  usageCode: `import { Button } from "quickit-ui";

export function SaveAction() {
  return (
    <Button color="neutral" size="lg">
      Guardar cambios
    </Button>
  );
}`,
  previewCode: `import { Button } from "quickit-ui";

export function ButtonPreview() {
  return <Button color="neutral">Guardar cambios</Button>;
}`,
  tokenGroups: [
    {
      label: "Variantes",
      values: ["soft", "solid", "outline", "ghost"],
    },
    {
      label: "Tamaños",
      values: ["xs", "sm", "md", "lg", "xl", "2xl"],
    },
    {
      label: "Shapes",
      values: ["default", "square", "circle", "pill"],
    },
    {
      label: "Colores compatibles",
      values: [
        "neutral",
        "primary",
        "success",
        "danger",
        "warning",
        "info",
        "light",
        "dark",
      ],
    },
  ],
  props: [
    {
      name: "children",
      type: "ReactNode",
      defaultValue: "undefined",
      description: "Contenido visual que renderiza el botón en estado normal.",
    },
    {
      name: "variant",
      type: `"solid" | "outline" | "soft" | "ghost"`,
      defaultValue: `"soft"`,
      description: "Define el tratamiento visual principal del botón.",
    },
    {
      name: "color",
      type: "QuickitSemanticColor",
      defaultValue: `"neutral"`,
      description: "`QuickitSemanticColor` se mantiene por compatibilidad; conceptualmente `primary` es acento, `success`/`danger`/`warning`/`info` son estados y el resto son neutros/superficies.",
    },
    {
      name: "size",
      type: `"xs" | "sm" | "md" | "lg" | "xl" | "2xl"`,
      defaultValue: `"md"`,
      description: "Controla altura, padding y tipografía del botón.",
    },
    {
      name: "shape",
      type: `"default" | "square" | "circle" | "pill"`,
      defaultValue: `"default"`,
      description: "Ajusta la geometría del control según el caso de uso.",
    },
    {
      name: "type",
      type: `"button" | "submit" | "reset"`,
      defaultValue: `"button"`,
      description: "Tipo nativo del elemento button.",
    },
    {
      name: "disabled",
      type: "boolean",
      defaultValue: "false",
      description: "Deshabilita interacción, foco y puntero.",
    },
    {
      name: "fullWidth",
      type: "boolean",
      defaultValue: "false",
      description: "Hace que el botón ocupe el ancho completo del contenedor.",
    },
    {
      name: "align",
      type: `"left" | "center" | "right"`,
      defaultValue: `"center"`,
      description: "Alineación del contenido interno del botón.",
    },
    {
      name: "loading",
      type: "boolean",
      defaultValue: "false",
      description: "Deshabilita la interacción y muestra spinner opcional.",
    },
    {
      name: "loadingText",
      type: "ReactNode",
      defaultValue: "undefined",
      description: "Contenido mostrado mientras loading está activo.",
    },
    {
      name: "spinner",
      type: "boolean",
      defaultValue: "true",
      description: "Muestra u oculta el spinner interno en loading.",
    },
    {
      name: "active",
      type: "boolean",
      defaultValue: "false",
      description: "Fuerza el estado visual activo sin depender del pointer.",
    },
    {
      name: "pressed",
      type: "boolean",
      defaultValue: "false",
      description: "Marca el botón como presionado y activa aria-pressed.",
    },
    {
      name: "pressEffect",
      type: `"none" | "transform" | "ripple"`,
      defaultValue: "provider",
      description: "Permite sobrescribir el efecto de presión por instancia. Con \"none\" se desactiva todo feedback de presión (ni scale, ni ripple).",
    },
    {
      name: "ripple",
      type: "boolean",
      defaultValue: "provider",
      description: "Activa o desactiva el ripple manualmente en ese botón.",
    },
    {
      name: "activeMotion",
      type: "boolean",
      defaultValue: "auto",
      description:
        "Habilita o deshabilita el motion de presión cuando el effect es transform.",
    },
    {
      name: "className",
      type: "string",
      defaultValue: "undefined",
      description: "Extiende las clases calculadas por Quickit para el botón.",
    },
    {
      name: "style",
      type: "CSSProperties",
      defaultValue: "undefined",
      description: "Permite inyectar estilos inline adicionales.",
    },
    {
      name: "aria-label",
      type: "string",
      defaultValue: "undefined",
      description:
        "Necesario sobre todo en shape square o circle cuando no hay texto visible.",
    },
    {
      name: "aria-labelledby",
      type: "string",
      defaultValue: "undefined",
      description: "Alternativa accesible para nombrar el botón desde otro nodo.",
    },
    {
      name: "title",
      type: "string",
      defaultValue: "undefined",
      description: "Tooltip nativo y fallback accesible adicional.",
    },
    {
      name: "onClick",
      type: "(event) => void",
      defaultValue: "undefined",
      description: "Handler nativo de click del botón.",
    },
    {
      name: "onPointerDown",
      type: "(event) => void",
      defaultValue: "undefined",
      description:
        "Se ejecuta antes de que Quickit resuelva ripple o press effect.",
    },
    {
      name: "onKeyDown",
      type: "(event) => void",
      defaultValue: "undefined",
      description:
        "Permite interceptar teclado antes de que Quickit active ripple desde teclado.",
    },
  ],
  notes: [
    "Además de estas props, Button acepta el resto de atributos nativos de HTMLButtonElement.",
    "Cuando uses shape=\"square\" o shape=\"circle\", añade aria-label, aria-labelledby o title.",
  ],
};
