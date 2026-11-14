


import { QUICKIT_PROVIDER_SNIPPET, CUSTOM_SCROLLBAR_SNIPPET } from "@/website/docs-content";


import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";
import WebsiteSection from "@/website/components/WebsiteSection";

export default function BehaviorDocsPage() {
  return (
    <>
      <WebsiteSection
                id="comportamiento"
                title="Comportamiento"
                description="Define políticas globales de focus ring, ripple, press effect y scrollbar desde el provider, con posibilidad de sobrescribirlas por componente."
              >
                <div className="flex flex-col gap-8">
                  <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                    Ajusta <code className="font-mono text-xs">focusRing</code>,{" "}
                    <code className="font-mono text-xs">ripple</code>,{" "}
                    <code className="font-mono text-xs">pressEffect</code>,{" "}
                    <code className="font-mono text-xs">customScrollbar</code> y{" "}
                    <code className="font-mono text-xs">radius</code> para toda la
                    app. Luego, cada componente puede sobrescribir con sus props
                    específicas si lo necesitas.
                  </p>
      
                  <div>
                    <h3
                      id="comportamiento-provider"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Configuración completa del Provider
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Todas las props de comportamiento disponibles en QuickitProvider
                      y QuickitThemeProvider.
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={QUICKIT_PROVIDER_SNIPPET}
                        language="jsx"
                      />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="comportamiento-scrollbar"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Scrollbar custom
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Por defecto, Quickit aplica un scrollbar themado con colores del
                      tema en todos los scrollable internals. Desactívalo con{" "}
                      <code className="font-mono text-xs">
                        customScrollbar={"{"}false{"}"}
                      </code>{" "}
                      si prefieres el scrollbar nativo del sistema.
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={CUSTOM_SCROLLBAR_SNIPPET}
                        language="jsx"
                      />
                    </div>
                  </div>
                </div>
              </WebsiteSection>
    </>
  );
}
