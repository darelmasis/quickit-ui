import { useState } from "react";
import {
  Badge,
  Button,
  Input,
  Label,
  Link,
  Switch,
} from "@/lib";
import { WEBSITE_ROUTES } from "@/website/site-config";
import useCopyToClipboard from "../hooks/useCopyToClipboard";

const INSTALL_COMMAND = "npm install quickit-ui";
const IMPORT_EXAMPLE = `import { Button } from "quickit-ui";
import "quickit-ui/styles.css";`;

const CAPABILITIES = [
  {
    title: "Componentes reutilizables",
    description:
      "Acciones, campos, navegación y superficies para componer interfaces de producto.",
  },
  {
    title: "Temas y tokens",
    description:
      "Modos claro, oscuro y sistema, con tokens compartidos y configuración desde provider.",
  },
  {
    title: "Interacción accesible",
    description:
      "Semántica, estados de foco y navegación por teclado donde cada patrón lo requiere.",
  },
  {
    title: "Personalización",
    description:
      "Variantes y opciones de tamaño, color, forma y estilo para ajustar cada control.",
  },
  {
    title: "TypeScript",
    description:
      "Tipos públicos para integrar componentes y props con seguridad en tu aplicación.",
  },
  {
    title: "React 18 y 19",
    description:
      "Compatibilidad declarada para ambas versiones principales de React.",
  },
];

const FEATURED_COMPONENTS = [
  {
    name: "Button",
    description: "Acciones, estados y variantes.",
    href: "/docs/components/button",
  },
  {
    name: "Input",
    description: "Campos para formularios y búsqueda.",
    href: "/docs/components/input",
  },
  {
    name: "Select",
    description: "Selección accesible de opciones.",
    href: "/docs/components/select",
  },
  {
    name: "DatePicker",
    description: "Selección de fechas en formularios.",
    href: "/docs/components/date-picker",
  },
  {
    name: "Drawer",
    description: "Paneles laterales para navegación y tareas.",
    href: "/docs/components/drawer",
  },
  {
    name: "Stepper",
    description: "Progreso y navegación entre pasos.",
    href: "/docs/components/stepper",
  },
];

const EXAMPLE_FLOWS = [
  {
    name: "Onboarding y autenticación",
    description: "Registro, inicio de sesión y validación.",
    href: `${WEBSITE_ROUTES.examples}#onboarding-auth`,
  },
  {
    name: "Dashboard operativo",
    description: "Filtros, tabla, estados y paginación.",
    href: `${WEBSITE_ROUTES.examples}#dashboard-table`,
  },
  {
    name: "Agendado y disponibilidad",
    description: "Selección de fecha y hora, duración y disponibilidad.",
    href: `${WEBSITE_ROUTES.examples}#scheduling`,
  },
];

function ProductDemo() {
  const [workspaceName, setWorkspaceName] = useState("Equipo de diseño");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [saveState, setSaveState] = useState("idle");

  return (
    <section
      aria-labelledby="product-demo-title"
      className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 dark:border-neutral-800 dark:bg-neutral-900/50 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
            Vista previa funcional
          </p>
          <h2
            id="product-demo-title"
            className="mt-2 text-xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50"
          >
            Preferencias del espacio
          </h2>
        </div>
        <Badge color="success">Activo</Badge>
      </div>

      <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
        Ajusta las preferencias y guarda para ver el estado actualizado.
      </p>

      <div className="mt-6 grid gap-5">
        <div className="grid gap-2">
          <Label htmlFor="quickit-demo-workspace">Nombre del espacio</Label>
          <Input
            id="quickit-demo-workspace"
            value={workspaceName}
            onChange={(event) => {
              setWorkspaceName(event.target.value);
              setSaveState("dirty");
            }}
          />
        </div>

        <Switch
          color="primary"
          checked={notificationsEnabled}
          label="Notificaciones de actividad"
          onCheckedChange={(checked) => {
            setNotificationsEnabled(checked);
            setSaveState("dirty");
          }}
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-neutral-200 pt-5 dark:border-neutral-800">
        <Button color="primary" onClick={() => setSaveState("saved")}>
          Guardar preferencias
        </Button>
        <p
          aria-live="polite"
          className="min-h-5 text-sm text-neutral-600 dark:text-neutral-400"
          role="status"
        >
          {saveState === "saved"
            ? "Preferencias guardadas en esta vista previa."
            : saveState === "dirty"
              ? "Cambios pendientes de guardar."
              : "Modifica las preferencias y guárdalas para ver el estado actualizado."}
        </p>
      </div>
    </section>
  );
}

function CopyInstallCommand() {
  const { copy, copied } = useCopyToClipboard(2000);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950">
      <code className="min-w-0 overflow-x-auto px-2 font-mono text-sm text-neutral-800 dark:text-neutral-200">
        {INSTALL_COMMAND}
      </code>
      <Button
        color="neutral"
        variant="outline"
        size="sm"
        onClick={() => copy(INSTALL_COMMAND)}
      >
        {copied ? "Copiado" : "Copiar comando"}
      </Button>
    </div>
  );
}

export default function LandingPage() {
  return (
    <main className="bg-white text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pb-28 sm:pt-16 lg:px-8 lg:pt-20">
        <section
          aria-labelledby="landing-title"
          className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.82fr)] lg:items-center lg:gap-16"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">
              Quickit UI · Componentes para React
            </p>
            <h1
              id="landing-title"
              className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Una base de componentes para productos React.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-neutral-600 dark:text-neutral-400 sm:text-lg sm:leading-8">
              Construye interfaces consistentes con controles reutilizables,
              temas configurables y una API pensada para integrarse en tu
              aplicación.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={WEBSITE_ROUTES.docs}
                appearance="button"
                color="primary"
              >
                Leer la documentación
              </Link>
              <Link
                href="/docs/components"
                appearance="button"
                color="neutral"
                variant="outline"
              >
                Explorar componentes
              </Link>
            </div>
            <p className="mt-5 text-sm text-neutral-500 dark:text-neutral-400">
              React 18 y 19 <span aria-hidden="true">·</span> TypeScript{" "}
              <span aria-hidden="true">·</span> Temas claro, oscuro y sistema
            </p>
          </div>

          <ProductDemo />
        </section>

        <section
          aria-labelledby="capabilities-title"
          className="mt-20 border-t border-neutral-200 pt-10 dark:border-neutral-800 sm:mt-28 sm:pt-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">
              Diseñado para el trabajo diario
            </p>
            <h2
              id="capabilities-title"
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Práctico desde la integración hasta el detalle.
            </h2>
          </div>

          <ul className="mt-8 grid list-none gap-x-10 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map(({ title, description }) => (
              <li
                key={title}
                className="border-t border-neutral-200 py-5 dark:border-neutral-800"
              >
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="components-title"
          className="mt-16 border-t border-neutral-200 pt-10 dark:border-neutral-800 sm:mt-20 sm:pt-12"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">
                Componentes
              </p>
              <h2
                id="components-title"
                className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Empieza por lo que necesitas.
              </h2>
            </div>
            <Link
              href="/docs/components"
              underline="always"
              className="text-sm font-medium"
            >
              Ver todos los componentes
            </Link>
          </div>

          <ul className="mt-8 grid list-none gap-x-10 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_COMPONENTS.map(({ name, description, href }) => (
              <li
                key={name}
                className="border-t border-neutral-200 py-5 dark:border-neutral-800"
              >
                <Link
                  href={href}
                  underline="none"
                  className="group inline-flex items-center gap-2 font-semibold text-neutral-950 no-underline hover:text-primary-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 dark:text-neutral-50 dark:hover:text-primary-300"
                >
                  {name}
                  <span
                    aria-hidden="true"
                    className="text-neutral-400 transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
                <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="examples-title"
          className="mt-16 border-t border-neutral-200 pt-10 dark:border-neutral-800 sm:mt-20 sm:pt-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">
              Ejemplos funcionales
            </p>
            <h2
              id="examples-title"
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              De los controles a los flujos de producto.
            </h2>
            <p className="mt-3 text-base leading-7 text-neutral-600 dark:text-neutral-400">
              Explora composiciones interactivas construidas con componentes
              Quickit UI.
            </p>
          </div>
          <ul className="mt-7 list-none p-0">
            {EXAMPLE_FLOWS.map(({ name, description, href }) => (
              <li
                key={href}
                className="border-t border-neutral-200 py-5 last:border-b dark:border-neutral-800"
              >
                <Link
                  href={href}
                  underline="none"
                  className="grid gap-1 no-underline sm:grid-cols-[minmax(12rem,0.7fr)_1fr] sm:items-baseline sm:gap-6"
                >
                  <span className="font-semibold text-neutral-950 hover:text-primary-700 dark:text-neutral-50 dark:hover:text-primary-300">
                    {name}
                  </span>
                  <span className="text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                    {description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="installation-title"
          className="mt-16 grid gap-8 border-t border-neutral-200 pt-10 dark:border-neutral-800 sm:mt-20 sm:pt-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(20rem,1fr)] lg:gap-16"
        >
          <div>
            <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">
              Instalación
            </p>
            <h2
              id="installation-title"
              className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Añádelo a tu proyecto.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-neutral-600 dark:text-neutral-400">
              Instala el paquete, importa sus estilos una vez y usa los
              componentes desde tu aplicación React.
            </p>
            <div className="mt-6">
              <CopyInstallCommand />
            </div>
            <Link
              href="/docs/installation"
              underline="always"
              className="mt-5 inline-flex text-sm font-medium"
            >
              Guía de instalación y configuración
            </Link>
          </div>

          <div className="border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50 sm:p-6">
            <p className="mb-3 text-sm font-medium text-neutral-600 dark:text-neutral-400">
              Importa estilos y componentes
            </p>
            <pre className="overflow-x-auto text-sm leading-6">
              <code className="font-mono text-neutral-800 dark:text-neutral-200">
                {IMPORT_EXAMPLE}
              </code>
            </pre>
          </div>
        </section>

        <section
          aria-labelledby="start-title"
          className="mt-16 flex flex-col gap-5 border-t border-neutral-200 pt-10 dark:border-neutral-800 sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:pt-12"
        >
          <div>
            <h2 id="start-title" className="text-xl font-semibold">
              Revisa la API y elige por dónde empezar.
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
              Consulta props, ejemplos y notas de accesibilidad en la
              documentación.
            </p>
          </div>
          <Link
            href={WEBSITE_ROUTES.docs}
            appearance="button"
            color="primary"
          >
            Comenzar
          </Link>
        </section>
      </div>
    </main>
  );
}
