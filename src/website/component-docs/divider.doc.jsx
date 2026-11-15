/* eslint-disable react-refresh/only-export-components */
import { Button, Divider } from "@/lib";

function DividerLabelExample() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-700 dark:bg-neutral-900">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          Crear una cuenta
        </h3>
        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
          Elige cómo quieres continuar.
        </p>
      </div>
      <Button fullWidth>Continuar con correo</Button>
      <div className="my-4">
        <Divider label="O" />
      </div>
      <Button fullWidth variant="outline" color="neutral">
        Usar otra opción
      </Button>
    </div>
  );
}

function DividerSectionsExample() {
  return (
    <div className="w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-700 dark:bg-neutral-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            Plan Pro
          </p>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Renovación el 24 de junio
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
          Activo
        </span>
      </div>
      <Divider className="my-4" />
      <div className="flex items-center justify-between text-sm">
        <span className="text-neutral-500 dark:text-neutral-400">
          Próximo cobro
        </span>
        <span className="font-medium text-neutral-900 dark:text-neutral-100">
          $12.00 USD
        </span>
      </div>
    </div>
  );
}

function DividerToolbarExample() {
  return (
    <div className="flex w-full flex-wrap items-center gap-1 rounded-xl border border-neutral-200 bg-white p-1 dark:border-neutral-700 dark:bg-neutral-900">
      <Button color="neutral" variant="ghost" size="sm">
        Resumen
      </Button>
      <Divider orientation="vertical" />
      <Button color="neutral" variant="ghost" size="sm">
        Actividad
      </Button>
      <Divider orientation="vertical" />
      <Button color="neutral" variant="ghost" size="sm">
        Archivos
      </Button>
    </div>
  );
}

const DIVIDER_PREVIEW_CODE = `import { Button, Divider } from "quickit-ui";

export function DividerPreview() {
  return (
    <div className="w-full max-w-sm rounded-2xl border p-5">
      <h3 className="text-sm font-semibold">Crear una cuenta</h3>
      <p className="mt-1 text-xs text-neutral-500">
        Elige cómo quieres continuar.
      </p>
      <Button fullWidth>Continuar con correo</Button>
      <div className="my-4">
        <Divider label="O" />
      </div>
      <Button fullWidth variant="outline" color="neutral">
        Usar otra opción
      </Button>
    </div>
  );
}`;

export const dividerDoc = {
  name: "Divider",
  description:
    "Separa contenido con una línea horizontal o vertical, con una etiqueta opcional para hacer explícita una alternativa.",
  previewCode: DIVIDER_PREVIEW_CODE,
  preview: <DividerLabelExample />,
  installCode: `import { Divider } from "quickit-ui";`,
  examples: [
    {
      id: "ejemplos-secciones",
      title: "Separar secciones",
      description:
        "Ordena información relacionada sin añadir ruido visual, como los datos de un plan y su próximo cobro.",
      preview: <DividerSectionsExample />,
      code: `import { Divider } from "quickit-ui";

export function DividerSections() {
  return (
    <div className="w-full max-w-lg rounded-2xl border p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold">Plan Pro</p>
          <p className="mt-1 text-xs text-neutral-500">
            Renovación el 24 de junio
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          Activo
        </span>
      </div>
      <Divider className="my-4" />
      <div className="flex items-center justify-between text-sm">
        <span className="text-neutral-500">Próximo cobro</span>
        <span className="font-medium">$12.00 USD</span>
      </div>
    </div>
  );
}`,
    },
    {
      id: "ejemplos-toolbar",
      title: "Agrupar acciones",
      description:
        "Distingue grupos de navegación o acciones dentro de una misma barra.",
      preview: <DividerToolbarExample />,
      code: `import { Button, Divider } from "quickit-ui";

export function DividerToolbar() {
  return (
    <div className="flex items-center gap-1 rounded-xl border p-1">
      <Button color="neutral" variant="ghost" size="sm">Resumen</Button>
      <Divider orientation="vertical" />
      <Button color="neutral" variant="ghost" size="sm">Actividad</Button>
      <Divider orientation="vertical" />
      <Button color="neutral" variant="ghost" size="sm">Archivos</Button>
    </div>
  );
}`,
    },
    {
      id: "ejemplos-alternativas",
      title: "Separar alternativas",
      description:
        "La etiqueta deja claro que hay dos caminos alternativos, por ejemplo, durante el registro.",
      preview: <DividerLabelExample />,
      code: DIVIDER_PREVIEW_CODE,
    },
    {
      id: "ejemplos-props",
      title: "Props",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          defaultValue: '"horizontal"',
          description: "Dirección del separador.",
        },
        {
          name: "label",
          type: "string",
          defaultValue: "undefined",
          description: "Texto opcional entre las líneas (solo horizontal).",
        },
      ],
      notes: [
        "Usa role=\"separator\" con aria-orientation para accesibilidad.",
        "El Divider vertical necesita un contenedor con altura definida o una fila que estire sus elementos.",
      ],
    },
  ],
};
