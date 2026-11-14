import { Component, lazy, Suspense, useEffect, useState } from "react";
import { Button, Default, Link, Match, RenderSwitch } from "@/lib";
import { WEBSITE_ROUTES, getWebsiteSection } from "@/website/site-config";
import WebsiteHeader from "@/website/components/WebsiteHeader";
import {
  isKnownWebsitePath,
  resolveWebsiteNavigation,
  resolveWebsitePath,
  shouldHandleWebsiteClick,
  waitForWebsiteHash,
} from "@/website/router";
import LandingPage from "@/website/sections/LandingPage";
import NotFoundPage from "@/website/sections/NotFoundPage";

const DocsPage = lazy(() => import("@/website/sections/DocsPage"));
const ExamplesPage = lazy(() => import("@/website/sections/ExamplesPage"));
const PlaygroundPage = lazy(() =>
  import("@/website/sections/PlaygroundPage"),
);

function WebsitePageLoadError() {
  return (
    <main className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center px-4 py-12">
      <section
        role="alert"
        className="max-w-lg rounded-xl border border-neutral-200 p-6 text-center dark:border-neutral-800"
      >
        <h1 className="text-xl font-semibold text-neutral-950 dark:text-neutral-50">
          No se pudo cargar esta página
        </h1>
        <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">
          Ocurrió un error inesperado al cargar el contenido. Puedes intentar
          de nuevo o volver al inicio.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Button
            color="neutral"
            variant="outline"
            onClick={() => window.location.reload()}
          >
            Reintentar
          </Button>
          <Link
            href={WEBSITE_ROUTES.landing}
            appearance="button"
            color="neutral"
          >
            Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}

class WebsitePageErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("[WebsiteApp] No se pudo cargar la ruta activa.", error);
  }

  render() {
    if (this.state.hasError) {
      return <WebsitePageLoadError />;
    }

    return this.props.children;
  }
}

export default function WebsiteApp() {
  const [activePath, setActivePath] = useState(() =>
    typeof window === "undefined"
      ? WEBSITE_ROUTES.landing
      : resolveWebsitePath(window.location.pathname),
  );
  const [navigationVersion, setNavigationVersion] = useState(0);

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = resolveWebsitePath(window.location.pathname);

      if (nextPath !== window.location.pathname) {
        window.history.replaceState(
          null,
          "",
          `${nextPath}${window.location.hash}`,
        );
      }

      setActivePath(nextPath);
      setNavigationVersion((version) => version + 1);
    };

    const nextPath = resolveWebsitePath(window.location.pathname);
    if (nextPath !== window.location.pathname) {
      window.history.replaceState(
        null,
        "",
        `${nextPath}${window.location.hash}`,
      );
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(
    () => waitForWebsiteHash(
      window.location.hash,
      navigationVersion === 0 ? "auto" : "smooth",
    ),
    [activePath, navigationVersion],
  );

  useEffect(() => {
    const navigateWithinWebsite = (url) => {
      const nextPath = resolveWebsitePath(url.pathname);
      const nextLocation = `${nextPath}${url.hash}`;

      if (
        nextPath !== window.location.pathname ||
        url.hash !== window.location.hash
      ) {
        window.history.pushState(null, "", nextLocation);
      }

      setActivePath(nextPath);
      setNavigationVersion((version) => version + 1);
    };

    const handleDocumentClick = (event) => {
      if (!shouldHandleWebsiteClick(event)) {
        return;
      }

      const anchor = event.target.closest("a[href]");

      if (!anchor) {
        return;
      }

      const navigation = resolveWebsiteNavigation(anchor);

      if (navigation.type === "ignore" || navigation.type === "external") {
        return;
      }

      if (navigation.type === "hash") {
        event.preventDefault();
        window.history.pushState(null, "", navigation.href);
        setActivePath(resolveWebsitePath(window.location.pathname));
        setNavigationVersion((version) => version + 1);
        return;
      }

      event.preventDefault();
      navigateWithinWebsite({ hash: navigation.hash, pathname: navigation.path });
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
      <WebsiteHeader activePath={activePath} />
      <WebsitePageErrorBoundary key={activePath}>
        {isKnownWebsitePath(activePath) ? (
          <Suspense
            fallback={
              <div
                role="status"
                aria-live="polite"
                className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center text-sm text-neutral-500 dark:text-neutral-400"
              >
                Cargando página...
              </div>
            }
          >
            <RenderSwitch value={getWebsiteSection(activePath)}>
              <Match when={WEBSITE_ROUTES.landing}>
                <LandingPage />
              </Match>
              <Match when={WEBSITE_ROUTES.docs}>
                <DocsPage currentPath={activePath} />
              </Match>
              <Match when={WEBSITE_ROUTES.examples}>
                <ExamplesPage hash={window.location.hash} />
              </Match>
              <Match when={WEBSITE_ROUTES.playground}>
                <PlaygroundPage />
              </Match>
              <Default>
                <NotFoundPage />
              </Default>
            </RenderSwitch>
          </Suspense>
        ) : (
          <NotFoundPage />
        )}
      </WebsitePageErrorBoundary>
    </div>
  );
}
