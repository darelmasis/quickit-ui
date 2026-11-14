import { useEffect, useState } from "react";
import { Badge, Button, For, Show } from "@/lib";
import {
  loadComponentDoc,
} from "@/website/component-docs";
import { WEBSITE_COMPONENT_GUIDANCE } from "@/website/docs-content";
import { NotesList, PropsTable } from "@/website/components/DocsShared";
import WebsitePreviewTabs from "@/website/components/WebsitePreviewTabs";
import WebsiteSection from "@/website/components/WebsiteSection";

const CATEGORY_BY_TAG = {
  Uso: "Uso",
  Accesibilidad: "Accesibilidad",
  Implementación: "Comportamiento",
  Arquitectura: "Comportamiento",
  API: "Uso",
};

function ComponentVariants({ groups }) {
  return (
    <div className="flex flex-col gap-5">
      <For each={groups}>
        {(group) => (
          <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <h3 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
              {group.label}
            </h3>
            <ul className="mt-3 flex list-none flex-wrap gap-2 p-0">
              <For each={group.values}>
                {(value) => (
                  <li key={`${group.label}-${value}`}>
                    <Badge color="neutral" variant="soft">
                      {value}
                    </Badge>
                  </li>
                )}
              </For>
            </ul>
          </div>
        )}
      </For>
    </div>
  );
}

export default function DocsComponentPage({ component }) {
  const [requestVersion, setRequestVersion] = useState(0);
  const [docState, setDocState] = useState({
    slug: null,
    requestVersion: -1,
    status: "loading",
    doc: null,
  });
  const isCurrentDoc =
    docState.slug === component.slug &&
    docState.requestVersion === requestVersion;
  const doc = isCurrentDoc ? docState.doc : null;
  const docStatus = isCurrentDoc ? docState.status : "loading";
  const guidance = (
    WEBSITE_COMPONENT_GUIDANCE[component.slug] ?? []
  ).map((note) => ({
    category: CATEGORY_BY_TAG[note.tag] ?? "Uso",
    text: note.text,
  }));
  const guidanceCategories = ["Uso", "Accesibilidad", "Comportamiento"];

  useEffect(() => {
    let active = true;

    loadComponentDoc(component.slug)
      .then((loadedDoc) => {
        if (active) {
          setDocState({
            slug: component.slug,
            requestVersion,
            status: loadedDoc ? "loaded" : "missing",
            doc: loadedDoc,
          });
        }
      })
      .catch((error) => {
        console.error(
          `[DocsPage] No se pudo cargar la ficha de ${component.name}.`,
          error,
        );
        if (active) {
          setDocState({
            slug: component.slug,
            requestVersion,
            status: "error",
            doc: null,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [component.name, component.slug, requestVersion]);

  return (
    <div className="flex flex-col">
      <header className="max-w-3xl">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
          {component.name}
        </h1>
        <p className="mt-4 text-base leading-7 text-neutral-600 dark:text-neutral-400">
          {doc?.description ?? component.description}
        </p>
      </header>

      {docStatus === "loading" ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-8 text-sm text-neutral-600 dark:text-neutral-400"
        >
          Cargando la ficha de {component.name}...
        </p>
      ) : null}
      {docStatus === "error" ? (
        <div
          role="alert"
          className="mt-8 border border-neutral-200 p-5 dark:border-neutral-800"
        >
          <p className="text-sm leading-6 text-neutral-700 dark:text-neutral-300">
            No se pudo cargar la documentación de {component.name}.
          </p>
          <Button
            className="mt-4"
            color="neutral"
            variant="outline"
            onClick={() => setRequestVersion((version) => version + 1)}
          >
            Reintentar
          </Button>
        </div>
      ) : null}
      {docStatus === "missing" ? (
        <p className="mt-8 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
          La ficha de documentación de {component.name} todavía no está
          disponible.
        </p>
      ) : null}

      {doc ? (
        <div className="mt-8 flex flex-col">
          <WebsiteSection id="ejemplo-visual" title="Ejemplo visual y código">
            <WebsitePreviewTabs code={doc.previewCode}>
              {doc.preview}
            </WebsitePreviewTabs>
          </WebsiteSection>

          <WebsiteSection id="instalacion" title="Instalación">
            <pre className="overflow-x-auto border border-neutral-200 bg-neutral-50 p-4 text-sm leading-6 dark:border-neutral-800 dark:bg-neutral-900/50">
              <code className="font-mono text-neutral-800 dark:text-neutral-200">
                {doc.installCode}
              </code>
            </pre>
          </WebsiteSection>

          <Show when={doc.tokenGroups?.length}>
            <WebsiteSection
              id="tokens-y-variantes"
              title="Variantes y tamaños"
              description="Valores disponibles según la API documentada del componente."
            >
              <ComponentVariants groups={doc.tokenGroups} />
            </WebsiteSection>
          </Show>

          <Show when={doc.props?.length}>
            <WebsiteSection
              id="api"
              title="API y props"
              description="Props documentadas para integrar el componente."
            >
              <PropsTable props={doc.props} />
            </WebsiteSection>
          </Show>

          <Show when={doc.notes?.length}>
            <WebsiteSection
              id="consideraciones-tecnicas"
              title="Consideraciones técnicas"
              description="Detalles de composición y comportamiento verificados en la implementación."
            >
              <NotesList notes={doc.notes} />
            </WebsiteSection>
          </Show>

          <WebsiteSection
            id="accesibilidad"
            title="Accesibilidad"
            description="Comprueba el nombre, el estado y la interacción por teclado del componente en el contexto donde lo uses."
          >
            <Show when={guidance.some((note) => note.category === "Accesibilidad")}>
              <NotesList
                notes={guidance
                  .filter((note) => note.category === "Accesibilidad")
                  .map((note) => note.text)}
              />
            </Show>
          </WebsiteSection>

          {guidanceCategories
            .filter(
              (category) =>
                category !== "Accesibilidad" &&
                guidance.some((note) => note.category === category),
            )
            .map((category) => (
              <WebsiteSection
                key={category}
                id={category === "Uso" ? "uso" : "comportamiento"}
                title={category}
              >
                <NotesList
                  notes={guidance
                    .filter((note) => note.category === category)
                    .map((note) => note.text)}
                />
              </WebsiteSection>
            ))}

          <WebsiteSection id="ejemplos" title="Ejemplos de uso">
            <div className="flex flex-col gap-8">
              <For each={doc.examples ?? []}>
                {(example) => (
                  <article key={example.id}>
                    <h3
                      id={example.id}
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      {example.title}
                    </h3>
                    <Show when={example.preview}>
                      <div className="mt-4">
                        <WebsitePreviewTabs code={example.code}>
                          {example.preview}
                        </WebsitePreviewTabs>
                      </div>
                    </Show>
                    <Show when={example.description}>
                      <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
                        {example.description}
                      </p>
                    </Show>
                    <Show when={example.note}>
                      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {example.note}
                      </p>
                    </Show>
                    <Show when={example.props}>
                      <div className="mt-4">
                        <PropsTable props={example.props} />
                      </div>
                    </Show>
                    <Show when={example.notes}>
                      <div className="mt-6">
                        <NotesList notes={example.notes} />
                      </div>
                    </Show>
                  </article>
                )}
              </For>
            </div>
          </WebsiteSection>
        </div>
      ) : null}
    </div>
  );
}
