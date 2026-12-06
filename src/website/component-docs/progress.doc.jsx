/* eslint-disable react-refresh/only-export-components */
import { Progress } from "@/lib";
const PROGRESS_PREVIEW_CODE = `import { Progress } from "quickit-ui";

export function ProgressPreview() {
  return (
    <div className="w-full max-w-md flex flex-col gap-4">
      <Progress value={80} color="neutral" aria-label="Progreso general" />
      <Progress value={65} color="primary" aria-label="Progreso primario" />
      <Progress value={55} color="success" aria-label="Progreso exitoso" />
      <Progress value={50} color="danger" aria-label="Progreso de peligro" />
      <Progress value={45} color="warning" aria-label="Progreso de advertencia" />
      <Progress value={40} color="info" aria-label="Progreso informativo" />
    </div>
  );
}`;
function ProgressPreviewCanvas() {
  return <div className="w-full max-w-md flex flex-col gap-4">
      <Progress value={80} color="neutral" aria-label="Progreso general" />
      <Progress value={65} color="primary" aria-label="Progreso primario" />
      <Progress value={55} color="success" aria-label="Progreso exitoso" />
      <Progress value={50} color="danger" aria-label="Progreso de peligro" />
      <Progress value={45} color="warning" aria-label="Progreso de advertencia" />
      <Progress value={40} color="info" aria-label="Progreso informativo" />
    </div>;
}
export const progressDoc = {
  name: "Progress",
  description: "Indicador de progreso lineal con color y tamaño.",
  previewCode: PROGRESS_PREVIEW_CODE,
  preview: <ProgressPreviewCanvas />,
  installCode: `import { Progress } from "quickit-ui";`,
  examples: [{
    id: "ejemplos-basico",
    title: "Básico",
    description: "Progress simple con value.",
    preview: <div className="w-full max-w-md flex flex-col gap-3">
          <Progress value={45} aria-label="Progreso del proceso" />
          <Progress value={78} aria-label="Progreso de la tarea" />
        </div>,
    code: `import { Progress } from "quickit-ui";

export function ProgressBasico() {
  return (
    <div className="w-full max-w-md flex flex-col gap-3">
      <Progress value={45} aria-label="Progreso del proceso" />
      <Progress value={78} aria-label="Progreso de la tarea" />
    </div>
  );
}`
  }, {
    id: "ejemplos-colores",
    title: "Colores",
    description: "Selecciona color por semántica.",
    preview: <div className="w-full max-w-md flex flex-col gap-3">
          <Progress value={30} color="neutral" aria-label="Progreso neutral" />
          <Progress value={60} color="primary" aria-label="Progreso primario" />
          <Progress value={45} color="secondary" aria-label="Progreso secundario" />
          <Progress value={80} color="success" aria-label="Progreso exitoso" />
        </div>,
    code: `import { Progress } from "quickit-ui";

export function ProgressColores() {
  return (
    <div className="w-full max-w-md flex flex-col gap-3">
      <Progress value={30} color="neutral" aria-label="Progreso neutral" />
      <Progress value={60} color="primary" aria-label="Progreso primario" />
      <Progress value={45} color="secondary" aria-label="Progreso secundario" />
      <Progress value={80} color="success" aria-label="Progreso exitoso" />
    </div>
  );
}`
  }, {
    id: "ejemplos-tamanos",
    title: "Tamaños",
    description: "Altura sm, md, lg.",
    preview: <div className="w-full max-w-md flex flex-col gap-3">
          <Progress value={40} size="sm" aria-label="Progreso pequeño" />
          <Progress value={60} size="md" aria-label="Progreso mediano" />
          <Progress value={80} size="lg" aria-label="Progreso grande" />
        </div>,
    code: `import { Progress } from "quickit-ui";

export function ProgressTamanos() {
  return (
    <div className="w-full max-w-md flex flex-col gap-3">
      <Progress value={40} size="sm" aria-label="Progreso pequeño" />
      <Progress value={60} size="md" aria-label="Progreso mediano" />
      <Progress value={80} size="lg" aria-label="Progreso grande" />
    </div>
  );
}`
  }, {
    id: "ejemplos-props",
    title: "Props",
    props: [{
      name: "value",
      type: "number",
      defaultValue: "0",
      description: "Valor actual del progreso."
    }, {
      name: "min",
      type: "number",
      defaultValue: "0",
      description: "Valor mínimo."
    }, {
      name: "max",
      type: "number",
      defaultValue: "100",
      description: "Valor máximo."
    }, {
      name: "valueText",
      type: "string",
      defaultValue: "undefined",
      description: "Texto accesible que describe el valor actual del progreso."
    }, {
      name: "color",
      type: "QuickitSemanticColor",
      defaultValue: `"neutral"`,
      description: "Color de la barra activa."
    }, {
      name: "size",
      type: `"sm" | "md" | "lg"`,
      defaultValue: `"md"`,
      description: "Altura del progreso."
    }],
    notes: ["Usa max > min para valor accesible coherente."]
  }]
};
