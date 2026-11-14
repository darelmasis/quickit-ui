import { useMemo, useState } from "react";
import { Button, For, Link, Show, Input } from "@/lib";
import { ChevronDownIcon } from "@/lib/assets/icons";
import { cn } from "@/lib/utils";
import {
  getWebsiteDocsSectionRoute,
  getWebsiteHookRoute,
} from "@/website/docs-navigation";
import { getWebsiteComponentRoute } from "@/website/site-config";
import WebsiteSidebar from "@/website/components/WebsiteSidebar";
import {
  SIDEBAR_LINK_CLASSES,
  SIDEBAR_GROUP_CLASSES,
} from "@/website/components/sidebar-constants";

function getSectionState(section, currentPath) {
  const baseHref = getWebsiteDocsSectionRoute(section.id);
  const childEntries =
    section.children?.map((child) => {
      const childSlug = child.id.replace("hook-", "");
      return {
        ...child,
        href: getWebsiteHookRoute(childSlug),
      };
    }) ?? [];

  return {
    baseHref,
    childEntries,
    hasChildren: childEntries.length > 0,
    isActive: currentPath === baseHref,
    isChildActive: childEntries.some((child) => child.href === currentPath),
  };
}

function SidebarLink({ href, isActive, isCurrent, children }) {
  return (
    <Link
      href={href}
      underline="none"
      aria-current={isCurrent ? "page" : undefined}
      className={cn(
        "relative flex min-h-9 w-full items-center rounded-md px-3 text-[0.8125rem] no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600",
        isActive
          ? "bg-primary-50 font-medium text-primary-800 dark:bg-primary-950/40 dark:text-primary-200"
          : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50",
      )}
    >
      {children}
    </Link>
  );
}

export default function WebsiteDocsSidebar({
  componentGroups,
  currentComponentSlug,
  sections,
  currentPath,
  mobile = false,
}) {
  const [openSections, setOpenSections] = useState(() => new Set());
  const [filter, setFilter] = useState("");
  const [collapsedGroups, setCollapsedGroups] = useState(() => new Set());

  const toggleGroup = (id) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allComponents = useMemo(
    () =>
      componentGroups
        .flatMap((group) => group.items)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [componentGroups],
  );

  const filteredComponents = useMemo(
    () =>
      filter
        ? allComponents.filter((item) =>
            item.name.toLowerCase().includes(filter.toLowerCase()),
          )
        : allComponents,
    [allComponents, filter],
  );

  const displaySections = useMemo(() => {
    const result = [];
    let lastGroup = null;
    sections.forEach((section) => {
      if (section.group && section.group !== lastGroup) {
        result.push({ type: "group-header", label: section.group });
        lastGroup = section.group;
      }
      result.push(section);
    });
    return result;
  }, [sections]);

  const activeSectionIds = useMemo(
    () =>
      new Set(
        sections
          .filter((section) => {
            const state = getSectionState(section, currentPath);
            return state.isActive || state.isChildActive;
          })
          .map((section) => section.id),
      ),
    [sections, currentPath],
  );

  return (
    <WebsiteSidebar mobile={mobile}>
      <div className="flex flex-col gap-6">
          <div>
            <Button
              color="light"
              variant="soft"
              fullWidth
              align="left"
              onClick={() => toggleGroup("docs")}
              className="!justify-start"
            >
              <ChevronDownIcon
                className={cn(
                  "size-3 transition-transform duration-200",
                  !collapsedGroups.has("docs") && "rotate-180",
                )}
              />
              Documentación
            </Button>
            <div
              className={cn(
                "mt-2 grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                !collapsedGroups.has("docs")
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                  <nav className="flex flex-col gap-0.5">
                    <For each={displaySections}>
                      {(entry, index) => {
                        if (entry.type === "group-header") {
                          return (
                            <div
                              key={`group-${index}`}
                              className={SIDEBAR_GROUP_CLASSES}
                            >
                              {entry.label}
                            </div>
                          );
                        }

                        const section = entry;
                        const {
                          baseHref,
                          childEntries,
                          hasChildren,
                          isActive,
                          isChildActive,
                        } = getSectionState(section, currentPath);
                        const isExpanded =
                        hasChildren &&
                        (openSections.has(section.id) ||
                          activeSectionIds.has(section.id) ||
                          isChildActive);

                      return (
                        <div
                          key={`${section.id}-${index}`}
                          className="flex flex-col gap-0.5"
                        >
                          <div className="flex items-center gap-0.5">
                            <SidebarLink
                              href={baseHref}
                              isActive={isActive || isChildActive}
                              isCurrent={isActive}
                            >
                              {section.label}
                            </SidebarLink>
                            <Show when={hasChildren}>
                              <Button
                                size="sm"
                                shape="square"
                                color="neutral"
                                variant="soft"
                                activeMotion={false}
                                aria-controls={`sidebar-section-${section.id}`}
                                aria-expanded={isExpanded}
                                aria-label={`${isExpanded ? "Colapsar" : "Expandir"} ${section.label}`}
                                className="h-7 w-7 shrink-0 rounded-md"
                                onClick={() => {
                                  setOpenSections((previous) => {
                                    const next = new Set(previous);
                                    if (next.has(section.id)) {
                                      next.delete(section.id);
                                    } else {
                                      next.add(section.id);
                                    }
                                    return next;
                                  });
                                }}
                              >
                                <ChevronDownIcon
                                  className={cn(
                                    "size-3 transition-transform duration-200",
                                    isExpanded && "rotate-180",
                                  )}
                                />
                              </Button>
                            </Show>
                          </div>
                          <Show when={hasChildren}>
                            <div
                              id={`sidebar-section-${section.id}`}
                              aria-hidden={!isExpanded}
                              data-state={isExpanded ? "open" : "closed"}
                              className={cn(
                                "ml-3 grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                                isExpanded
                                  ? "grid-rows-[1fr] opacity-100"
                                  : "grid-rows-[0fr] opacity-0",
                              )}
                            >
                              <div className="min-h-0 overflow-hidden">
                                <div className="flex flex-col gap-0.5 border-l border-neutral-200 pl-1 dark:border-neutral-700">
                                  <For each={childEntries}>
                                    {(child) => {
                                      const isCurrentChild =
                                        currentPath === child.href;
                                      return (
                                        <Link
                                          key={child.id}
                                          href={child.href}
                                          underline="none"
                                          aria-current={
                                            isCurrentChild ? "page" : undefined
                                          }
                                          className={cn(
                                            SIDEBAR_LINK_CLASSES,
                                            "min-h-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600",
                                            isCurrentChild
                                              ? "bg-primary-50 font-medium text-primary-800 dark:bg-primary-950/40 dark:text-primary-200"
                                              : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-50",
                                          )}
                                        >
                                          {child.label}
                                        </Link>
                                      );
                                    }}
                                  </For>
                                </div>
                              </div>
                            </div>
                          </Show>
                        </div>
                      );
                    }}
                  </For>
                </nav>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-4">
              <Input
                type="search"
                placeholder="Filtrar componentes..."
                name="docs-component-filter"
                aria-label="Filtrar componentes"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                clearButton
              />
            </div>
            <Button
              color="light"
              variant="soft"
              fullWidth
              align="left"
              onClick={() => toggleGroup("components")}
            >
              <ChevronDownIcon
                className={cn(
                  "size-3 transition-transform duration-200",
                  !collapsedGroups.has("components") && "rotate-180",
                )}
              />
              Componentes
            </Button>

            <div
              className={cn(
                "mt-2 grid transition-[grid-template-rows,opacity] duration-200 ease-out",
                !collapsedGroups.has("components")
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="flex flex-col gap-0.5">
                  <Show when={filteredComponents.length === 0}>
                    <p className="px-3 py-2 text-sm text-neutral-600 dark:text-neutral-400">
                      Sin resultados
                    </p>
                  </Show>
                  <For each={filteredComponents}>
                    {(item, index) => (
                      <Link
                        key={`${item.slug}-${index}`}
                        href={getWebsiteComponentRoute(item.slug)}
                        underline="none"
                        aria-current={
                          currentComponentSlug === item.slug ? "page" : undefined
                        }
                        className={cn(
                          SIDEBAR_LINK_CLASSES,
                          "min-h-9 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600",
                          currentComponentSlug === item.slug
                            ? "bg-primary-50 font-medium text-primary-800 dark:bg-primary-950/40 dark:text-primary-200"
                            : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50",
                        )}
                      >
                        <span className="flex items-center gap-2">
                          {item.name}
                          <Show when={item.isNew}>
                            <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                          </Show>
                        </span>
                      </Link>
                    )}
                  </For>
                </div>
              </div>
          </div>
        </div>
      </div>
    </WebsiteSidebar>
  );
}
