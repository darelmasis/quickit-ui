import { lazy, Suspense } from "react";
import { DOCS_PAGE_TITLES } from "@/website/docs-pages/docs-page-metadata";

const SECTION_PAGES = {
  introduccion: lazy(() =>
    import("@/website/docs-pages/overview/IntroductionDocsPage"),
  ),
  instalacion: lazy(() =>
    import("@/website/docs-pages/overview/InstallationDocsPage"),
  ),
  migracion: lazy(() =>
    import("@/website/docs-pages/overview/MigrationDocsPage"),
  ),
  changelog: lazy(() =>
    import("@/website/docs-pages/overview/ChangelogDocsPage"),
  ),
  tema: lazy(() => import("@/website/docs-pages/overview/ThemeDocsPage")),
  contraste: lazy(() =>
    import("@/website/docs-pages/overview/ContrastDocsPage"),
  ),
  comportamiento: lazy(() =>
    import("@/website/docs-pages/overview/BehaviorDocsPage"),
  ),
  radio: lazy(() => import("@/website/docs-pages/overview/RadiusDocsPage")),
  tokens: lazy(() => import("@/website/docs-pages/overview/TokensDocsPage")),
  utilidades: lazy(() =>
    import("@/website/docs-pages/overview/UtilitiesDocsPage"),
  ),
  componentes: lazy(() =>
    import("@/website/docs-pages/overview/ComponentsDocsPage"),
  ),
};

export default function DocsOverviewPage({ sectionId }) {
  const Page = SECTION_PAGES[sectionId] ?? SECTION_PAGES.introduccion;

  return (
    <div className="flex flex-col">
      <header className="mb-8 max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
          {DOCS_PAGE_TITLES[sectionId] ??
            "Documentaci\u00f3n de Quickit UI"}
        </h1>
      </header>
      <Suspense
        fallback={<p role="status">{"Cargando documentaci\u00f3n\u2026"}</p>}
      >
        <Page />
      </Suspense>
    </div>
  );
}
