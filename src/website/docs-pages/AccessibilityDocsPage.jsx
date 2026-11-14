import { Link } from "@/lib";

const FIELD_EXAMPLE = `import { Input, Label } from "quickit-ui";

export function EmailField() {
  return (
    <div>
      <Label htmlFor="email">Correo</Label>
      <Input id="email" type="email" autoComplete="email" />
    </div>
  );
}`;

const ACCESSIBILITY_PRACTICES = [
  {
    title: "Da un nombre a cada control",
    description:
      "Asocia Label e Input mediante htmlFor e id, o utiliza FormControl para compartir el contexto del campo. Los controles de solo icono necesitan un nombre accesible.",
  },
  {
    title: "Conserva la navegación por teclado",
    description:
      "Prueba el orden de tabulación, el foco visible y las teclas propias de cada patrón. Select y Tabs documentan interacciones específicas con flechas y confirmación.",
  },
  {
    title: "Explica los estados con texto",
    description:
      "No comuniques error, éxito o selección únicamente con color. Acompaña los estados relevantes con texto y relaciones semánticas apropiadas.",
  },
  {
    title: "Nombra los diálogos",
    description:
      "Incluye un título visible en Modal y Drawer y verifica el ciclo de foco y el cierre con Escape en el contexto de la aplicación.",
  },
];

export default function AccessibilityDocsPage() {
  return (
    <div className="flex flex-col gap-10">
      <header className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
          Accesibilidad en Quickit UI
        </h1>
        <p className="mt-4 text-base leading-7 text-neutral-600 dark:text-neutral-400">
          Los componentes ofrecen semántica y patrones de interacción; la
          aplicación consumidora debe aportar etiquetas, contexto y contenido
          comprensible para cada caso de uso.
        </p>
      </header>

      <section aria-labelledby="accessibility-fields">
        <h2
          id="accessibility-fields"
          className="text-2xl font-semibold tracking-tight"
        >
          Campos con etiquetas asociadas
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          Mantén una etiqueta visible y conéctala al control. El ejemplo usa
          componentes existentes de Quickit UI y atributos nativos de HTML.
        </p>
        <pre className="mt-5 overflow-x-auto border border-neutral-200 bg-neutral-50 p-4 text-sm leading-6 dark:border-neutral-800 dark:bg-neutral-900/50">
          <code className="font-mono text-neutral-800 dark:text-neutral-200">
            {FIELD_EXAMPLE}
          </code>
        </pre>
        <p className="mt-4 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
          Consulta{" "}
          <Link href="/docs/components/form-control">FormControl</Link> para
          compartir IDs y enlazar descripciones o mensajes del campo.
        </p>
      </section>

      <section aria-labelledby="accessibility-interaction">
        <h2
          id="accessibility-interaction"
          className="text-2xl font-semibold tracking-tight"
        >
          Interacción y estados
        </h2>
        <ul className="mt-5 list-none p-0">
          {ACCESSIBILITY_PRACTICES.map(({ title, description }) => (
            <li
              key={title}
              className="border-t border-neutral-200 py-5 last:border-b dark:border-neutral-800"
            >
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-neutral-600 dark:text-neutral-400">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Guías de accesibilidad por componente">
        <h2 className="text-xl font-semibold">Patrones relacionados</h2>
        <ul className="mt-4 flex list-none flex-wrap gap-x-6 gap-y-3 p-0 text-sm">
          <li>
            <Link href="/docs/components/select">Select</Link>
          </li>
          <li>
            <Link href="/docs/components/tabs">Tabs</Link>
          </li>
          <li>
            <Link href="/docs/components/drawer">Drawer</Link>
          </li>
          <li>
            <Link href="/docs/components/modal">Modal</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
