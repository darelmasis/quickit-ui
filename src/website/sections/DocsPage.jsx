import { lazy, useRef, useState, useEffect } from "react";
import WebsiteLayout from "@/website/components/WebsiteLayout";
import { Link, Match, RenderSwitch, Default } from "@/lib";
import {
  WEBSITE_COMPONENT_GROUPS,
  WEBSITE_COMPONENT_LOOKUP,
  WEBSITE_DOC_OVERVIEW_SECTIONS,
  WEBSITE_HOOKS,
} from "@/website/docs-metadata";
import {
  DOCS_PAGE_DESCRIPTIONS,
  DOCS_PAGE_TITLES,
} from "@/website/docs-pages/docs-page-metadata";
import {
  getWebsiteDocsSectionIdFromSegment,
  getWebsiteDocsSectionRoute,
  hookToSlug,
} from "@/website/docs-navigation";
import WebsiteDocsSidebar from "@/website/components/WebsiteDocsSidebar";
import WebsiteSection from "@/website/components/WebsiteSection";

const ComponentDocsPage = lazy(() =>
  import("@/website/sections/DocsComponentPage"),
);
const AccessibilityDocsPage = lazy(() =>
  import("@/website/docs-pages/AccessibilityDocsPage"),
);
const DocsOverviewPage = lazy(() =>
  import("@/website/sections/DocsOverviewPage"),
);
const DocsHooksPage = lazy(() =>
  import("@/website/sections/DocsHooksPage"),
);

function parseDocsRoute(pathname) {
  const segments = pathname.split("/").filter(Boolean);

  if (segments[0] !== "docs") {
    return { mode: "section", sectionId: "introduccion" };
  }

  if (segments[1] === "components") {
    if (segments[2]) {
      return { mode: "component", componentSlug: segments[2] };
    }

    return { mode: "section", sectionId: "componentes" };
  }

  if (segments[1] === "hooks") {
    if (segments[2]) {
      return { mode: "hook", hookSlug: segments[2] };
    }
    return { mode: "hooks-index" };
  }

  const sectionId = getWebsiteDocsSectionIdFromSegment(
    segments[1] || "introduccion",
  );
  return { mode: "section", sectionId };
}

function ComponentNotFoundPage({ componentSlug }) {
  return (
    <>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold">Componente no encontrado</h1>
      </header>
      <WebsiteSection
        id="componente-no-encontrado"
        title="Componente no encontrado"
        description={`No existe un componente documentado con el slug "${componentSlug}".`}
      >
        <div className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
          <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            Revisa la URL o vuelve al índice de componentes para abrir una página
            válida de la librería.
          </p>
          <div className="mt-4">
            <Link href={getWebsiteDocsSectionRoute("componentes")}>
              Ver componentes
            </Link>
          </div>
        </div>
      </WebsiteSection>
    </>
  );
}

export default function DocsPage({ currentPath }) {
  const route = parseDocsRoute(currentPath);
  const { mode, componentSlug, sectionId, hookSlug } = route;

  const currentComponent =
    mode === "component" ? WEBSITE_COMPONENT_LOOKUP[componentSlug] : null;
  const currentHook =
    mode === "hook"
      ? WEBSITE_HOOKS.find((hook) => hookToSlug(hook.name) === hookSlug)
      : null;
  const pageTitle =
    currentComponent?.name ??
    currentHook?.name ??
    (mode === "hooks-index"
      ? "Hooks"
      : DOCS_PAGE_TITLES[sectionId] ?? "Documentación");
  const pageDescription =
    currentComponent?.description ??
    currentHook?.description ??
    DOCS_PAGE_DESCRIPTIONS[sectionId] ??
    "Documentación de Quickit UI: componentes, hooks, instalación y configuración.";

  const contentRef = useRef(null);
  const [tocSections, setTocSections] = useState([]);

  useEffect(() => {
    const previousTitle = document.title;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionMeta?.getAttribute("content");

    document.title = `${pageTitle} | Quickit UI`;
    descriptionMeta?.setAttribute("content", pageDescription);

    return () => {
      document.title = previousTitle;
      if (previousDescription !== null && previousDescription !== undefined) {
        descriptionMeta?.setAttribute("content", previousDescription);
      }
    };
  }, [pageDescription, pageTitle]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const updateSections = () => {
      const result = [];
      const sections = content.querySelectorAll("section[id]");
      sections.forEach((section) => {
        const id = section.getAttribute("id");
        const h2 = section.querySelector("h2");
        if (!id || !h2) return;
        const entry = { id, label: h2.textContent.trim(), children: [] };
        const h3s = section.querySelectorAll("h3[id]");
        h3s.forEach((h3) => {
          const childId = h3.getAttribute("id");
          if (childId) {
            entry.children.push({ id: childId, label: h3.textContent.trim() });
          }
        });
        result.push(entry);
      });
      setTocSections(result);
    };

    updateSections();
    const observer = new MutationObserver(updateSections);
    observer.observe(content, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [mode, componentSlug, sectionId, hookSlug]);

  return (
    <WebsiteLayout
      sidebar={
        <WebsiteDocsSidebar
          currentComponentSlug={currentComponent?.slug}
          sections={WEBSITE_DOC_OVERVIEW_SECTIONS}
          componentGroups={WEBSITE_COMPONENT_GROUPS}
          currentPath={currentPath}
        />
      }
      tocSections={tocSections}
    >
      <div ref={contentRef}>
        <RenderSwitch value={mode}>
          <Match when="component">
            {currentComponent ? (
              <ComponentDocsPage component={currentComponent} />
            ) : (
              <ComponentNotFoundPage componentSlug={componentSlug} />
            )}
          </Match>
          <Match when="hook">
            <DocsHooksPage mode="hook" slug={hookSlug} />
          </Match>
          <Match when="hooks-index">
            <DocsHooksPage mode="hooks-index" />
          </Match>
          <Default>
            {sectionId === "accesibilidad" ? (
              <AccessibilityDocsPage />
            ) : (
              <DocsOverviewPage sectionId={sectionId} />
            )}
          </Default>
        </RenderSwitch>
      </div>
    </WebsiteLayout>
  );
}
