import { useEffect, useState, useMemo } from "react";
import { Button, Drawer, For, Link, Show } from "@/lib";
import { cn } from "@/lib/utils";
import {
  navigateWebsiteToHref,
  resolveWebsiteNavigation,
  shouldHandleWebsiteClick,
} from "@/website/router";

export default function WebsitePageToc({ sections, mode = "desktop" }) {
  const [activeId, setActiveId] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const allSectionIds = useMemo(() => {
    const ids = [];
    sections.forEach((s) => {
      if (s.id) ids.push(s.id);
      if (s.children) {
        s.children.forEach((c) => {
          if (c.id) ids.push(c.id);
        });
      }
    });
    return ids;
  }, [sections]);

  const resolvedActiveId =
    allSectionIds.includes(activeId) ? activeId : (allSectionIds[0] ?? "");

  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      allSectionIds.length === 0
    ) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0% -35% 0%",
        threshold: 0,
      },
    );

    allSectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [allSectionIds]);

  const handleLinkClick = (id) => {
    setActiveId(id);
  };

  const handleMobileNavigation = (event) => {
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

    event.preventDefault();
    navigateWebsiteToHref(navigation.href);
    setIsOpen(false);
  };

  const renderLink = (id, label, depth = 0) => {
    const isActive = resolvedActiveId === id;
    return (
      <Link
        href={`#${id}`}
        onClick={() => handleLinkClick(id)}
        aria-current={isActive ? "location" : undefined}
        className={cn(
          "block border-l-2 border-transparent py-1 pl-3 text-sm no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600",
          depth === 0
            ? "font-medium"
            : "ml-3 text-[0.8125rem]",
          isActive
            ? "border-primary-600 text-primary-700 dark:text-primary-300"
            : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-neutral-100",
        )}
      >
        {label}
      </Link>
    );
  };

  const navigation = (
    <nav aria-label="Índice de la página" className="mt-3 flex flex-col">
      <For each={sections}>
        {(section, index) => (
          <div key={`${section.id}-${index}`}>
            {renderLink(section.id, section.label, 0)}
            <Show when={section.children}>
              <div className="flex flex-col border-l border-neutral-200 dark:border-neutral-800">
                <For each={section.children}>
                  {(child, childIndex) => (
                    <div key={`${child.id}-${childIndex}`}>
                      {renderLink(child.id, child.label, 1)}
                    </div>
                  )}
                </For>
              </div>
            </Show>
          </div>
        )}
      </For>
    </nav>
  );

  if (mode === "mobile") {
    return (
      <Drawer
        open={isOpen}
        onOpenChange={setIsOpen}
        placement="right"
        size="w-[min(90vw,22rem)]"
      >
        <Drawer.Trigger asChild>
          <Button
            size="sm"
            color="neutral"
            variant="outline"
            aria-haspopup="dialog"
            aria-expanded={isOpen}
          >
            En esta página
          </Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Índice de la página</Drawer.Title>
          </Drawer.Header>
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div onClick={handleMobileNavigation}>
              <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                Secciones
              </p>
              {navigation}
            </div>
          </div>
        </Drawer.Content>
      </Drawer>
    );
  }

  return (
    <aside className="hidden border-l border-neutral-200 xl:sticky xl:top-14 xl:col-start-3 xl:row-start-1 xl:block xl:h-[calc(100vh-3.5rem)] xl:self-start xl:overflow-y-auto scrollbar-hidden dark:border-neutral-800">
      <div className="px-4 pb-8 pt-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          En esta página
        </p>
        {navigation}
      </div>
    </aside>
  );
}
