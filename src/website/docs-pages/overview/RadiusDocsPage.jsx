


import { RADIUS_PROVIDER_SNIPPET, RADIUS_RAW_CSS_SNIPPET, RADIUS_CSS_VARIABLE_SNIPPET } from "@/website/docs-content";


import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";
import WebsiteSection from "@/website/components/WebsiteSection";

export default function RadiusDocsPage() {
  return (
    <>
      <WebsiteSection
                id="radio"
                title="Radio (border-radius)"
                description="Configura el border-radius global de todos los componentes desde QuickitProvider o CSS variables."
              >
                <div className="flex flex-col gap-8">
                  <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                    Quickit usa una variable CSS base (
                    <code className="font-mono text-xs">--qk-radius</code>) de la cual
                    se derivan todos los radios de la librería. Puedes configurarla
                    con la prop <code className="font-mono text-xs">radius</code> del
                    provider o directamente en CSS.
                  </p>
      
                  <div>
                    <h3
                      id="radio-provider"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Configuración vía Provider
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Acepta valores semánticos o CSS raw. El default es{" "}
                      <code className="font-mono text-xs">"sm"</code> (0.75rem).
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={RADIUS_PROVIDER_SNIPPET}
                        language="jsx"
                      />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="radio-semanticos"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Valores semánticos
                    </h3>
                    <div className="mt-4 rounded-xl border border-neutral-200 dark:border-neutral-800">
                      <div className="grid grid-cols-[auto_1fr_auto] gap-x-6 gap-y-2 px-5 py-4 text-sm">
                        <span className="font-mono text-xs text-neutral-500">
                          sharp
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Sin radio (0)
                        </span>
                        <span className="font-mono text-xs text-neutral-400">0</span>
      
                        <span className="font-mono text-xs text-neutral-500">xs</span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Muy pequeño
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          0.625rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">sm</span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Pequeño (default)
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          0.75rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">md</span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Medio
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          0.875rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">lg</span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Grande
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          1rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">xl</span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Extra grande
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          1.25rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">
                          2xl
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Doble extra
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          1.5rem
                        </span>
                      </div>
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="radio-css-raw"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      CSS raw
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Pasa cualquier valor CSS válido directamente como string.
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={RADIUS_RAW_CSS_SNIPPET}
                        language="jsx"
                      />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="radio-css-variable"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Override vía CSS
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Si no usas el provider, puedes overridear directamente la
                      variable CSS. Los radios derivados (
                      <code className="font-mono text-xs">--qk-radius-xl</code>,{" "}
                      <code className="font-mono text-xs">--qk-radius-2xl</code>,
                      etc.) se recalculan automáticamente con{" "}
                      <code className="font-mono text-xs">calc()</code>.
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={RADIUS_CSS_VARIABLE_SNIPPET}
                        language="css"
                      />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="radio-variables-derivadas"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Variables CSS derivadas
                    </h3>
                    <div className="mt-4 rounded-xl border border-neutral-200 dark:border-neutral-800">
                      <div className="grid grid-cols-[auto_1fr_auto] gap-x-6 gap-y-2 px-5 py-4 text-sm">
                        <span className="font-mono text-xs text-neutral-500">
                          --qk-radius
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Base (se setea vía provider)
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          0.75rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">
                          --qk-radius-xs
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Base × 0.833
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          0.625rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">
                          --qk-radius-lg
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Base × 1.167
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          0.875rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">
                          --qk-radius-xl
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Base × 1.333
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          1rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">
                          --qk-radius-2xl
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Base × 1.5
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          1.125rem
                        </span>
      
                        <span className="font-mono text-xs text-neutral-500">
                          --qk-radius-3xl
                        </span>
                        <span className="text-neutral-600 dark:text-neutral-400">
                          Base × 1.667
                        </span>
                        <span className="font-mono text-xs text-neutral-400">
                          1.25rem
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </WebsiteSection>
    </>
  );
}
