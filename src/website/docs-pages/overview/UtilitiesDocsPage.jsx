


import { UTILS_CN_SNIPPET, UTILS_SCROLL_SNIPPET, UTILS_REFS_SNIPPET, UTILS_TOKENS_SNIPPET, UTILS_THEME_SNIPPET } from "@/website/docs-content";


import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";
import WebsiteSection from "@/website/components/WebsiteSection";

export default function UtilitiesDocsPage() {
  return (
    <>
      <WebsiteSection
                id="utilidades"
                title="Utilidades"
                description="Quickit también exporta helpers de clases, radios, scroll, refs, tema y resolución de tokens para construir wrappers o componentes propios sin copiar lógica interna."
              >
                <div className="flex flex-col gap-8">
                  <div
                    id="utilidades-clases"
                    className="scroll-mt-28 flex flex-col gap-3"
                  >
                    <h3 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                      Clases y radios
                    </h3>
                    <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Usa <code className="font-mono text-xs">cn</code>,{" "}
                      <code className="font-mono text-xs">getControlRadius</code> y{" "}
                      <code className="font-mono text-xs">getAvatarRadius</code>{" "}
                      cuando construyas wrappers que deban seguir la geometría visual
                      de Quickit.
                    </p>
                    <WebsiteCodeBlock code={UTILS_CN_SNIPPET} language="jsx" />
                  </div>
      
                  <div
                    id="utilidades-scroll"
                    className="scroll-mt-28 flex flex-col gap-3"
                  >
                    <h3 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                      Bloqueo de scroll
                    </h3>
                    <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      <code className="font-mono text-xs">lockAppScroll</code> y{" "}
                      <code className="font-mono text-xs">unlockAppScroll</code>{" "}
                      sirven para overlays o paneles custom que no usan `Modal` o
                      `Drawer` pero necesitan el mismo comportamiento de bloqueo del
                      body.
                    </p>
                    <WebsiteCodeBlock code={UTILS_SCROLL_SNIPPET} language="jsx" />
                  </div>
      
                  <div
                    id="utilidades-refs"
                    className="scroll-mt-28 flex flex-col gap-3"
                  >
                    <h3 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                      Merge de refs
                    </h3>
                    <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      <code className="font-mono text-xs">useMergeRefs</code> evita
                      helpers ad hoc cuando un wrapper necesita combinar su ref local
                      con la ref del consumidor.
                    </p>
                    <WebsiteCodeBlock code={UTILS_REFS_SNIPPET} language="jsx" />
                  </div>
      
                  <div
                    id="utilidades-tokens"
                    className="scroll-mt-28 flex flex-col gap-3"
                  >
                    <h3 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                      Resolución de tokens
                    </h3>
                    <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      <code className="font-mono text-xs">resolveQuickitToken</code> e{" "}
                      <code className="font-mono text-xs">isQuickitTokenValue</code>{" "}
                      son útiles cuando aceptas configuraciones dinámicas y quieres
                      normalizarlas contra las listas oficiales de Quickit.
                    </p>
                    <WebsiteCodeBlock code={UTILS_TOKENS_SNIPPET} language="jsx" />
                  </div>
      
                  <div
                    id="utilidades-tema"
                    className="scroll-mt-28 flex flex-col gap-3"
                  >
                    <h3 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                      Tema resuelto
                    </h3>
                    <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      <code className="font-mono text-xs">
                        resolveQuickitThemeMode
                      </code>{" "}
                      normaliza valores dinámicos a{" "}
                      <code className="font-mono text-xs">light</code> o{" "}
                      <code className="font-mono text-xs">dark</code>. No detecta{" "}
                      <code className="font-mono text-xs">system</code> por sí sola;
                      para eso usa{" "}
                      <code className="font-mono text-xs">QuickitThemeProvider</code>{" "}
                      o{" "}
                      <code className="font-mono text-xs">
                        useQuickitThemeController
                      </code>
                      .
                    </p>
                    <WebsiteCodeBlock code={UTILS_THEME_SNIPPET} language="jsx" />
                  </div>
                </div>
              </WebsiteSection>
    </>
  );
}
