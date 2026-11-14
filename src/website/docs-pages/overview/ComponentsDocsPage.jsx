import { For, Link } from "@/lib";

import { getWebsiteComponentRoute } from "@/website/site-config";

import { WEBSITE_COMPONENT_GROUPS } from "@/website/docs-metadata";


import WebsiteSection from "@/website/components/WebsiteSection";

export default function ComponentsDocsPage() {
  return (
    <>
      <WebsiteSection
                id="componentes"
                title="Componentes"
                description="Empieza por los primitives base y después entra a cada página para ver instalación, uso, preview y API."
              >
                <div className="flex flex-col gap-8">
                  <For each={WEBSITE_COMPONENT_GROUPS}>
                    {(group) => (
                      <div
                        key={group.title}
                        className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800"
                      >
                        <h3 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">
                          {group.title}
                        </h3>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <For each={group.items}>
                            {(item) => (
                              <Link
                                key={item.slug}
                                href={getWebsiteComponentRoute(item.slug)}
                                className="rounded-xl border border-neutral-200 p-4 transition-colors hover:bg-neutral-50 no-underline dark:border-neutral-800 dark:hover:bg-neutral-900"
                              >
                                <p className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                                  {item.name}
                                </p>
                                <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                                  {item.description}
                                </p>
                              </Link>
                            )}
                          </For>
                        </div>
                      </div>
                    )}
                  </For>
                </div>
              </WebsiteSection>
    </>
  );
}
