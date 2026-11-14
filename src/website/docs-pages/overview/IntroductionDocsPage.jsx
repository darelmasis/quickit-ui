






import WebsiteSection from "@/website/components/WebsiteSection";

export default function IntroductionDocsPage() {
  return (
    <>
      <WebsiteSection
                id="introduccion"
                title="Introducción"
                description="Quickit UI es una librería de componentes React que se instala desde npm y se integra mediante exports públicos y una hoja de estilos."
              >
                <div className="flex flex-col gap-6 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                  <p>
                    <strong className="font-semibold text-neutral-950 dark:text-neutral-50">
                      Quickit es una librería de componentes para React que se instala
                      desde npm con <code className="font-mono text-xs">npm install quickit-ui</code>.
                    </strong>{" "}
                    Importa componentes como <code className="font-mono text-xs">Button</code>{" "}
                    desde <code className="font-mono text-xs">quickit-ui</code> y carga
                    sus estilos una sola vez con{" "}
                    <code className="font-mono text-xs">import "quickit-ui/styles.css"</code>.
                  </p>
                  <ul className="flex flex-col gap-4">
                    <li>
                      <strong className="font-semibold text-neutral-950 dark:text-neutral-50">
                        Código abierto.
                      </strong>{" "}
                      Tienes el código completo de cada componente. Modifícalo,
                      extiéndelo, úsalo como base para tu propio design system.
                    </li>
                    <li>
                      <strong className="font-semibold text-neutral-950 dark:text-neutral-50">
                        Composición.
                      </strong>{" "}
                      Cada componente usa una interfaz común y composable. Si un
                      componente no existe, lo traemos, lo hacemos composable y ajustamos
                      su estilo para que funcione con el resto del sistema.
                    </li>
                    <li>
                      <strong className="font-semibold text-neutral-950 dark:text-neutral-50">
                        Defaults hermosos.
                      </strong>{" "}
                      Estilos por defecto cuidadosamente elegidos para que tu UI se vea
                      bien desde el primer día, sin trabajo extra.
                    </li>
                    <li>
                      <strong className="font-semibold text-neutral-950 dark:text-neutral-50">
                        Tema persistente.
                      </strong>{" "}
                      Proveedor único para tema, focus ring, ripple y radius. Control
                      global con posibilidad de sobrescribir por componente.
                    </li>
                  </ul>
                  <p className="text-neutral-500 dark:text-neutral-400">
                    Los primitives compuestos (Accordion, Tabs, Dropdown, Breadcrumb,
                    Modal, Drawer, FormControl, InputGroup, Avatar, EmptyState…) exponen
                    subcomponentes como{" "}
                    <code className="font-mono text-xs">Componente.Subcomponente</code>.
                    Los nombres en PascalCase sueltos (
                    <code className="font-mono text-xs">TabsList</code>,{" "}
                    <code className="font-mono text-xs">FormMessage</code>, etc.) siguen
                    exportándose por compatibilidad.
                  </p>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  <div className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
                    <h3
                      id="introduccion-componentes"
                      className="scroll-mt-28 text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Componentes de producto
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                      Botones, formularios, overlays, navegación, identidad y estados
                      vacíos listos para integrarse en apps reales.
                    </p>
                  </div>
                  <div className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
                    <h3
                      id="introduccion-tema"
                      className="scroll-mt-28 text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Tema y comportamiento
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                      Proveedor único para tema, focus ring, ripple y press effect,
                      con control global y por componente.
                    </p>
                  </div>
                  <div className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800 sm:col-span-2 xl:col-span-1">
                    <h3
                      id="introduccion-utilidades"
                      className="scroll-mt-28 text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Utilidades lógicas
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                      <code className="font-mono text-xs">Show</code>,{" "}
                      <code className="font-mono text-xs">RenderSwitch</code> y{" "}
                      <code className="font-mono text-xs">For</code> disponibles para
                      construir pantallas más declarativas desde la propia librería.
                    </p>
                  </div>
                </div>
              </WebsiteSection>
    </>
  );
}
