import { useMemo, useState } from "react";
import { Button, For, Input, Link, Show } from "@/lib";
import { ChevronDownIcon } from "@/lib/assets/icons";
import { cn } from "@/lib/utils";
import {
  getWebsiteDocsSectionRoute,
  getWebsiteHookRoute,
} from "@/website/docs-navigation";
import { getWebsiteComponentRoute } from "@/website/site-config";
import WebsiteSidebar from "@/website/components/WebsiteSidebar";
import {
  sidebarLinkCn,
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

function SidebarLink({ href, isActive, isCurrent, children, className }) {
  return (
    <Link
      href={href}
      underline="none"
      aria-current={isCurrent ? "page" : undefined}
      className={cn(sidebarLinkCn(isActive), className)}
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
  const idSuffix = mobile ? "-mobile" : "";

  const filteredGroups = useMemo(() => {
    const query = filter.trim().toLowerCase();

    return componentGroups
      .map((group) => ({
        ...group,
        items: query
          ? group.items.filter((item) =>
              item.name.toLowerCase().includes(query),
            )
          : group.items,
      }))
      .filter((group) => group.items.length > 0);
  }, [componentGroups, filter]);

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
        <section aria-labelledby={`docs-sidebar-heading${idSuffix}`}>
          <h2
            id={`docs-sidebar-heading${idSuffix}`}
            className="px-2 text-[0.9375rem] font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Documentación
          </h2>
          <nav
            aria-label="Secciones de documentación"
            className="mt-2 flex flex-col gap-0.5"
          >
            <For each={displaySections}>
              {(entry, index) => {
                if (entry.type === "group-header") {
                  return (
                    <h3
                      key={`group-${index}`}
                      className={SIDEBAR_GROUP_CLASSES}
                    >
                      {entry.label}
                    </h3>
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
                    activeSectionIds.has(section.id));
                const childListId = `sidebar-section-${section.id}${idSuffix}`;

                return (
                  <div
                    key={`${section.id}-${index}`}
                    className="flex flex-col gap-0.5"
                  >
                    <div className="flex items-center gap-1">
                      <SidebarLink
                        href={baseHref}
                        isActive={isActive || isChildActive}
                        isCurrent={isActive}
                        className={hasChildren ? "min-w-0 flex-1" : undefined}
                      >
                        {section.label}
                      </SidebarLink>
                      <Show when={hasChildren}>
                        <Button
                          type="button"
                          size="sm"
                          shape="square"
                          color="neutral"
                          variant="ghost"
                          activeMotion={false}
                          aria-controls={childListId}
                          aria-expanded={isExpanded}
                          aria-label={`${isExpanded ? "Colapsar" : "Expandir"} ${section.label}`}
                          className="h-8 w-8 shrink-0 rounded-md text-neutral-500 dark:text-neutral-400"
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
                              "size-3.5 transition-transform duration-200",
                              isExpanded && "rotate-180",
                            )}
                          />
                        </Button>
                      </Show>
                    </div>
                    <Show when={hasChildren}>
                      <div
                        id={childListId}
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
                          <div className="flex flex-col gap-0.5 border-l border-neutral-200 pl-2 dark:border-neutral-800">
                            <For each={childEntries}>
                              {(child) => {
                                const isCurrentChild =
                                  currentPath === child.href;
                                return (
                                  <Link
                                    key={child.id}
                                    href={child.href}
                                    underline="none"
                                    tabIndex={isExpanded ? undefined : -1}
                                    aria-current={
                                      isCurrentChild ? "page" : undefined
                                    }
                                    className={sidebarLinkCn(isCurrentChild)}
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
        </section>

        <section aria-labelledby={`components-sidebar-heading${idSuffix}`}>
          <h2
            id={`components-sidebar-heading${idSuffix}`}
            className="px-2 text-[0.9375rem] font-semibold text-neutral-900 dark:text-neutral-100"
          >
            Componentes
          </h2>
          <div className="mt-2">
            <Input
              type="search"
              size="sm"
              placeholder="Filtrar componentes..."
              name="docs-component-filter"
              aria-label="Filtrar componentes"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              clearButton
            />
          </div>
          <nav aria-label="Componentes" className="mt-3 flex flex-col gap-1">
            <Show when={filteredGroups.length === 0}>
              <p className="px-2 py-2 text-sm text-neutral-500 dark:text-neutral-400">
                Sin resultados
              </p>
            </Show>
            <For each={filteredGroups}>
              {(group) => (
                <div key={group.title}>
                  <h3 className={SIDEBAR_GROUP_CLASSES}>{group.title}</h3>
                  <div className="flex flex-col gap-0.5">
                    <For each={group.items}>
                      {(item) => (
                        <Link
                          key={item.slug}
                          href={getWebsiteComponentRoute(item.slug)}
                          underline="none"
                          aria-current={
                            currentComponentSlug === item.slug
                              ? "page"
                              : undefined
                          }
                          className={sidebarLinkCn(
                            currentComponentSlug === item.slug,
                          )}
                        >
                          {item.name}
                        </Link>
                      )}
                    </For>
                  </div>
                </div>
              )}
            </For>
          </nav>
        </section>
      </div>
    </WebsiteSidebar>
  );
}
