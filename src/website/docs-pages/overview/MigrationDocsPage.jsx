import { For, Tabs } from "@/lib";


import { QUICKIT_V1_MIGRATION } from "@/website/docs-content";


import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";
import WebsiteSection from "@/website/components/WebsiteSection";

export default function MigrationDocsPage() {
  return (
    <>
      <WebsiteSection
                id="migracion"
                title={`Migración a ${QUICKIT_V1_MIGRATION.toVersion}`}
                description={QUICKIT_V1_MIGRATION.summary}
              >
                <div className="flex flex-col gap-8">
                  <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                    Ruta cubierta en esta guía:{" "}
                    <code className="font-mono text-xs">
                      {QUICKIT_V1_MIGRATION.fromVersion}
                    </code>{" "}
                    →{" "}
                    <code className="font-mono text-xs">
                      {QUICKIT_V1_MIGRATION.toVersion}
                    </code>
                    .
                  </p>
      
                  <div className="flex flex-col gap-10">
                    <For each={QUICKIT_V1_MIGRATION.steps}>
                      {(step, index) => (
                        <div
                          key={step.title}
                          id={`migracion-paso-${index + 1}`}
                          className="scroll-mt-28"
                        >
                          <div className="flex items-center gap-3">
                            <span className="inline-flex size-7 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900">
                              {index + 1}
                            </span>
                            <h3 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">
                              {step.title}
                            </h3>
                          </div>
                          <p className="mt-2 ml-10 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                            {step.description}
                          </p>
                          <div className="mt-4 ml-10">
                            <Tabs
                              defaultValue={`antes-${index + 1}`}
                              size="sm"
                              color="neutral"
                            >
                              <Tabs.List>
                                <Tabs.Trigger value={`antes-${index + 1}`}>
                                  Antes ({QUICKIT_V1_MIGRATION.fromVersion})
                                </Tabs.Trigger>
                                <Tabs.Trigger value={`ahora-${index + 1}`}>
                                  Ahora ({QUICKIT_V1_MIGRATION.toVersion})
                                </Tabs.Trigger>
                              </Tabs.List>
                              <div className="mt-4">
                                <Tabs.Content value={`antes-${index + 1}`}>
                                  <WebsiteCodeBlock
                                    code={step.beforeCode}
                                    language={step.language}
                                  />
                                </Tabs.Content>
                                <Tabs.Content value={`ahora-${index + 1}`}>
                                  <WebsiteCodeBlock
                                    code={step.afterCode}
                                    language={step.language}
                                  />
                                </Tabs.Content>
                              </div>
                            </Tabs>
                          </div>
                        </div>
                      )}
                    </For>
                  </div>
      
                  <div id="migracion-checklist" className="scroll-mt-28">
                    <h3
                      id="migracion-checklist-title"
                      className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Checklist final
                    </h3>
                    <ul className="mt-3 flex flex-col gap-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      <For each={QUICKIT_V1_MIGRATION.checks}>
                        {(item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                            {item}
                          </li>
                        )}
                      </For>
                    </ul>
                  </div>
                </div>
              </WebsiteSection>
    </>
  );
}
