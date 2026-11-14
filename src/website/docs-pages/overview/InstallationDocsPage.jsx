


import { INSTALL_COMMAND, STYLES_SNIPPET, TAILWIND_STYLES_SNIPPET, ACCENT_OVERRIDE_SNIPPET, COMPONENT_IMPORT_SNIPPET } from "@/website/docs-content";


import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";
import WebsiteSection from "@/website/components/WebsiteSection";

export default function InstallationDocsPage() {
  return (
    <>
      <WebsiteSection
                id="instalacion"
                title="Instalación"
                description="La integración mínima requiere instalar el paquete, importar estilos y decidir si quieres un provider estático o un controlador de tema persistente."
              >
                <div className="flex flex-col gap-8">
                  <div>
                    <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Instala el paquete con tu gestor de dependencias favorito.
                    </p>
                    <div className="mt-3">
                      <WebsiteCodeBlock code={INSTALL_COMMAND} language="bash" />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="instalacion-estilos"
                      className="scroll-mt-28 text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Importar estilos
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Si tu app no usa Tailwind, importa los estilos de Quickit una
                      sola vez. Ese archivo contiene los estilos base de componentes,
                      tokens de color, variables CSS y variantes dark compiladas.
                    </p>
                    <div className="mt-3">
                      <WebsiteCodeBlock code={STYLES_SNIPPET} language="css" />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="instalacion-imports"
                      className="scroll-mt-28 text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Importar componentes
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Importa directamente desde{" "}
                      <code className="font-mono text-xs">quickit-ui</code>. Cada
                      componente incluye sus estilos.
                    </p>
                    <div className="mt-3">
                      <WebsiteCodeBlock
                        code={COMPONENT_IMPORT_SNIPPET}
                        language="jsx"
                      />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="instalacion-tailwind"
                      className="scroll-mt-28 text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Orden de imports con Tailwind CSS 4
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Si tu app también usa Tailwind CSS 4, importa primero{" "}
                      <code className="font-mono text-xs">quickit-ui/styles.css</code>{" "}
                      y después <code className="font-mono text-xs">tailwindcss</code>.
                      Así Tailwind y los tokens de tu app quedan al final de la cascada
                      y pueden sobrescribir lo necesario.
                    </p>
                    <div className="mt-3">
                      <WebsiteCodeBlock
                        code={TAILWIND_STYLES_SNIPPET}
                        language="css"
                      />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="instalacion-colores"
                      className="scroll-mt-28 text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Sobrescribir colores de acento
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Todos los colores de acento (
                      <code className="font-mono text-xs">primary</code>,{" "}
                      <code className="font-mono text-xs">secondary</code>,{" "}
                      <code className="font-mono text-xs">success</code>,{" "}
                      <code className="font-mono text-xs">danger</code>,{" "}
                      <code className="font-mono text-xs">warning</code>,{" "}
                      <code className="font-mono text-xs">info</code>) son
                      reemplazables porque se mapean directamente a colores nativos de
                      Tailwind. Solo sobrescribe el color Tailwind subyacente en{" "}
                      <code className="font-mono text-xs">@theme</code>.
                    </p>
                    <div className="mt-3">
                      <WebsiteCodeBlock
                        code={ACCENT_OVERRIDE_SNIPPET}
                        language="css"
                      />
                    </div>
                  </div>
                </div>
              </WebsiteSection>
    </>
  );
}
