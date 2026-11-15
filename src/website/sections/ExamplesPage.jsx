import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { For, Link, Input, Show } from "@/lib";
import WebsiteLayout from "@/website/components/WebsiteLayout";
import WebsiteSidebar from "@/website/components/WebsiteSidebar";
import {
  sidebarLinkCn,
  SIDEBAR_GROUP_CLASSES,
} from "@/website/components/sidebar-constants";
import FlowErrorBoundary from "@/website/examples/components/FlowErrorBoundary";
import FlowSection from "@/website/examples/components/FlowSection";
import { EXAMPLE_FLOWS, EXAMPLE_GROUPS } from "@/website/examples/flows";
import {
  getWebsiteScrollTargetId,
  scrollToWebsiteHash,
} from "@/website/router";

function FlowPlaceholder({ loading = false }) {
  return (
    <div
      role={loading ? "status" : undefined}
      aria-hidden={loading ? undefined : true}
      className="min-h-48 rounded-lg bg-neutral-100/70 dark:bg-neutral-900/70"
    >
      {loading && (
        <span className="sr-only">Cargando ejemplo...</span>
      )}
    </div>
  );
}

function MountedFlow({ id, onReady, children }) {
  useEffect(() => {
    onReady(id);
  }, [id, onReady]);

  return children;
}

function LazyFlow({ id, hash, allowViewportLoad, onReady, children }) {
  const containerRef = useRef(null);
  const isHashTarget = getWebsiteScrollTargetId(hash) === id;
  const [isNearViewport, setIsNearViewport] = useState(
    () => isHashTarget,
  );
  const shouldLoad =
    isNearViewport ||
    isHashTarget ||
    (typeof IntersectionObserver === "undefined" && allowViewportLoad);

  useEffect(() => {
    const container = containerRef.current;

    if (
      !container ||
      shouldLoad ||
      !allowViewportLoad ||
      typeof IntersectionObserver === "undefined"
    ) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: hash ? "0px" : "600px 0px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [allowViewportLoad, hash, shouldLoad]);

  return (
    <div ref={containerRef} className="min-h-48">
      {shouldLoad ? (
        <Suspense fallback={<FlowPlaceholder loading />}>
          <MountedFlow id={id} onReady={onReady}>
            {children}
          </MountedFlow>
        </Suspense>
      ) : (
        <FlowPlaceholder />
      )}
    </div>
  );
}

function ExamplesSidebar({ hash, mobile = false }) {
  const [filter, setFilter] = useState("");
  const filteredGroups = useMemo(
    () => {
      const query = filter.trim().toLowerCase();
      return EXAMPLE_GROUPS.map((group) => ({
        ...group,
        flows: group.flows.filter((flow) =>
          [flow.label, flow.title, flow.description, flow.category]
            .join(" ")
            .toLowerCase()
            .includes(query),
        ),
      })).filter((group) => group.flows.length > 0);
    },
    [filter],
  );

  return (
    <WebsiteSidebar mobile={mobile}>
      <div className="mb-4">
        <Input
          type="search"
          placeholder="Filtrar flujos..."
          name="examples-flow-filter"
          aria-label="Filtrar flujos de ejemplo"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          clearButton
        />
      </div>
      <nav aria-label="Navegación de ejemplos">
        <Show when={filteredGroups.length === 0}>
          <p className="px-3 py-2 text-sm text-neutral-600 dark:text-neutral-400">
            Sin resultados
          </p>
        </Show>
        <For each={filteredGroups}>
          {(group) => (
            <div key={group.category} className="mb-5">
              <h2 className={SIDEBAR_GROUP_CLASSES}>{group.category}</h2>
              <div className="mt-2 flex flex-col gap-0.5">
                <For each={group.flows}>
                  {(flow) => (
                    <Link
                      key={flow.id}
                      href={`#${flow.id}`}
                      aria-current={
                        getWebsiteScrollTargetId(hash) === flow.id
                          ? "location"
                          : undefined
                      }
                      className={sidebarLinkCn(
                        getWebsiteScrollTargetId(hash) === flow.id,
                      )}
                    >
                      {flow.label}
                    </Link>
                  )}
                </For>
              </div>
            </div>
          )}
        </For>
      </nav>
    </WebsiteSidebar>
  );
}

export default function ExamplesPage({ hash }) {
  const [readyHash, setReadyHash] = useState(null);
  const hasUserInteractedRef = useRef(false);
  const targetId = getWebsiteScrollTargetId(hash);
  const isKnownTarget = EXAMPLE_FLOWS.some((flow) => flow.id === targetId);
  const allowViewportLoad =
    !isKnownTarget || readyHash === targetId;
  const handleFlowReady = useCallback(
    (id) => {
      if (id === targetId) {
        scrollToWebsiteHash(`#${id}`, "auto");
        setReadyHash(id);
      } else if (
        readyHash === targetId &&
        !hasUserInteractedRef.current &&
        EXAMPLE_FLOWS.findIndex((flow) => flow.id === id) <
          EXAMPLE_FLOWS.findIndex((flow) => flow.id === targetId)
      ) {
        scrollToWebsiteHash(`#${targetId}`, "auto");
      }
    },
    [readyHash, targetId],
  );

  useEffect(() => {
    hasUserInteractedRef.current = false;
    if (!targetId) {
      return undefined;
    }

    const markUserInteraction = () => {
      hasUserInteractedRef.current = true;
    };
    const interactionEvents = ["wheel", "touchstart", "pointerdown", "keydown"];
    interactionEvents.forEach((eventName) =>
      window.addEventListener(eventName, markUserInteraction, {
        passive: true,
      }),
    );

    return () => {
      interactionEvents.forEach((eventName) =>
        window.removeEventListener(eventName, markUserInteraction),
      );
    };
  }, [targetId]);

  return (
    <WebsiteLayout sidebar={<ExamplesSidebar hash={hash} />}>
      <div className="flex flex-col">
        <header className="flex flex-col gap-4 border-b border-neutral-200 pb-8 dark:border-neutral-800">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">
              Patrones de interfaz
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {EXAMPLE_FLOWS.length} ejemplos
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="scroll-m-20 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl dark:text-neutral-50">
              Ejemplos con Quickit UI
            </h1>
            <p className="max-w-3xl text-base leading-7 text-neutral-600 dark:text-neutral-400">
              Siete patrones de interfaz construidos con componentes de la
              librería. Sus interacciones usan estado local y no se conectan a
              servicios externos.
            </p>
          </div>
        </header>

        <For each={EXAMPLE_FLOWS}>
          {(flow) => {
            const FlowComponent = flow.Component;
            return (
              <FlowSection
                key={flow.id}
                id={flow.id}
                category={flow.category}
                title={flow.title}
                description={flow.description}
                source={flow.source}
                components={flow.components}
              >
                <FlowErrorBoundary
                  flowId={flow.id}
                  onError={() => handleFlowReady(flow.id)}
                >
                  <LazyFlow
                    id={flow.id}
                    hash={hash}
                    allowViewportLoad={allowViewportLoad}
                    onReady={handleFlowReady}
                  >
                    <FlowComponent />
                  </LazyFlow>
                </FlowErrorBoundary>
              </FlowSection>
            );
          }}
        </For>
      </div>
    </WebsiteLayout>
  );
}
