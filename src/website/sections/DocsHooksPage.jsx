import { For, Link, Show } from "@/lib";
import { WEBSITE_HOOK_EXAMPLES } from "@/website/docs-content";
import { WEBSITE_HOOKS } from "@/website/docs-metadata";
import { PropsTable } from "@/website/components/DocsShared";
import {
  getWebsiteHookRoute,
  hookToSlug,
} from "@/website/docs-navigation";
import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";
import WebsiteSection from "@/website/components/WebsiteSection";

export function HooksIndexPage() {
  return (
    <>
      <header className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
          Hooks de Quickit UI
        </h1>
      </header>
      <WebsiteSection
        id="hooks"
        title="Hooks"
        description="Hooks públicos para consultar el tema, coordinar controles y adaptar la interfaz al viewport."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <For each={WEBSITE_HOOKS}>
            {(hook) => (
              <Link
                key={hook.name}
                href={getWebsiteHookRoute(hook.name)}
                className="rounded-xl border border-neutral-200 p-6 transition-colors hover:bg-neutral-50 no-underline dark:border-neutral-800 dark:hover:bg-neutral-900"
              >
                <h3 className="text-base font-semibold text-neutral-950 dark:text-neutral-50">
                  {hook.name}
                </h3>
                <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                  {hook.description}
                </p>
              </Link>
            )}
          </For>
        </div>
      </WebsiteSection>
    </>
  );
}

export function HookDetailPage({ slug }) {
  const hook = WEBSITE_HOOKS.find((item) => hookToSlug(item.name) === slug);

  if (!hook) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-semibold">Hook no encontrado</h1>
        <p className="mt-2 text-neutral-600">
          El hook que buscas no existe o ha sido movido.
        </p>
        <Link
          href="/docs/hooks"
          className="mt-4 inline-block text-primary-600 hover:underline"
        >
          Volver a Hooks
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div id="descripcion" className="scroll-mt-28">
        <h1 className="scroll-m-20 text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
          {hook.name}
        </h1>
        <p className="mt-4 text-base leading-7 text-neutral-500 dark:text-neutral-400">
          {hook.description}
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <Show when={hook.parameters}>
          <div id="parametros" className="scroll-mt-28">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Parámetros
            </h4>
            <div className="mt-3">
              <PropsTable props={hook.parameters} />
            </div>
          </div>
        </Show>

        <Show when={hook.returns}>
          <div id="retorno" className="scroll-mt-28">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Valor de retorno
            </h4>
            {Array.isArray(hook.returns) ? (
              <div className="mt-3">
                <PropsTable props={hook.returns} />
              </div>
            ) : (
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                {hook.returns}
              </p>
            )}
          </div>
        </Show>

        <Show when={WEBSITE_HOOK_EXAMPLES[hook.name]}>
          {(example) => (
            <div id="ejemplo" className="scroll-mt-28">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                Ejemplo de uso
              </h4>
              <div className="mt-3">
                <WebsiteCodeBlock code={example.code} language="jsx" />
              </div>
            </div>
          )}
        </Show>
      </div>
    </div>
  );
}

export default function DocsHooksPage({ mode, slug }) {
  return mode === "hooks-index" ? (
    <HooksIndexPage />
  ) : (
    <HookDetailPage slug={slug} />
  );
}
