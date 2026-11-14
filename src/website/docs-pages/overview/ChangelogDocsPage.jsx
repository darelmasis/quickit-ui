import { For } from "@/lib";


import { QUICKIT_V1_RELEASE } from "@/website/docs-content";



import WebsiteSection from "@/website/components/WebsiteSection";

export default function ChangelogDocsPage() {
  return (
    <>
      <WebsiteSection
                id="changelog"
                title="Changelog"
                description={`Resumen de la release ${QUICKIT_V1_RELEASE.version} del ${QUICKIT_V1_RELEASE.date}.`}
              >
                <div className="flex flex-col gap-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-700 dark:bg-primary-900/30 dark:text-primary-200">
                      v{QUICKIT_V1_RELEASE.version}
                    </span>
                    <span className="text-sm text-neutral-500 dark:text-neutral-400">
                      {QUICKIT_V1_RELEASE.date}
                    </span>
                  </div>
                  <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                    {QUICKIT_V1_RELEASE.summary}
                  </p>
      
                  <div id="changelog-highlight" className="scroll-mt-28">
                    <h3
                      id="changelog-highlight-title"
                      className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Highlights
                    </h3>
                    <ul className="mt-3 flex flex-col gap-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      <For each={QUICKIT_V1_RELEASE.highlights}>
                        {(item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                            {item}
                          </li>
                        )}
                      </For>
                    </ul>
                  </div>
      
                  <div id="changelog-cambios" className="scroll-mt-28">
                    <h3
                      id="changelog-cambios-title"
                      className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Cambios destacados
                    </h3>
                    <ul className="mt-3 flex flex-col gap-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      <For each={QUICKIT_V1_RELEASE.notableChanges}>
                        {(item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                            {item}
                          </li>
                        )}
                      </For>
                    </ul>
                  </div>
      
                  <div>
                    <h3
                      id="changelog-archivo"
                      className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Archivo completo
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      El historial completo de la release también vive en{" "}
                      <code className="font-mono text-xs">CHANGELOG.md</code> en la
                      raíz del repositorio.
                    </p>
                  </div>
                </div>
              </WebsiteSection>
    </>
  );
}
