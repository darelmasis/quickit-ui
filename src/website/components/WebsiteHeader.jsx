import { useMemo, useState, useRef, useEffect } from "react";
import {
  Button,
  Drawer,
  Dropdown,
  For,
  Input,
  Link,
  Show,
  useQuickitThemeController,
} from "@/lib";
import { cn } from "@/lib/utils";
import {
  getWebsiteSection,
  WEBSITE_NAV,
  WEBSITE_ROUTES,
} from "@/website/site-config";
import {
  getWebsiteDocsSectionRoute,
  getWebsiteHookRoute,
} from "@/website/docs-navigation";
import {
  navigateWebsiteToHref,
  resolveWebsiteNavigation,
  shouldHandleWebsiteClick,
} from "@/website/router";
import {
  WEBSITE_COMPONENT_GROUPS,
  WEBSITE_DOC_OVERVIEW_SECTIONS,
} from "@/website/docs-metadata";
import { buildWebsiteSearchIndex } from "@/website/docs-search";
import WebsiteLogo from "@/website/components/WebsiteLogo";
import { version } from "../../../package.json";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.75v2.5M12 18.75v2.5M21.25 12h-2.5M5.25 12h-2.5M18.54 5.46l-1.77 1.77M7.23 16.77l-1.77 1.77M18.54 18.54l-1.77-1.77M7.23 7.23 5.46 5.46"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-4" aria-hidden="true">
      <path
        d="M20 14.2A8 8 0 1 1 9.8 4 6.5 6.5 0 0 0 20 14.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ComputerIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="size-4"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="4"
        width="18"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M8 21h8M12 17v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="size-4"
      aria-hidden="true"
    >
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="size-4"
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className="size-3.5"
      aria-hidden="true"
    >
      <path
        d="M9 3h4v4m0-4L7 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 9v4H3V5h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const NPM_PACKAGE_URL = "https://www.npmjs.com/package/quickit-ui";

export default function WebsiteHeader({ activePath }) {
  const { resolvedTheme, setTheme, theme } = useQuickitThemeController();
  const isDark = resolvedTheme === "dark";
  const activeSection = getWebsiteSection(activePath);
  const themeLabel = theme === "system" ? "Sistema" : theme === "dark" ? "Oscuro" : "Claro";
  const themeDescription =
    theme === "system" ? `Sistema, ${isDark ? "oscuro" : "claro"}` : themeLabel;
  const searchIndex = useMemo(() => buildWebsiteSearchIndex(), []);
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const filteredResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return searchIndex
      .filter(
        (entry) =>
          entry.label.toLowerCase().includes(q) ||
          entry.keywords.some((k) => k.toLowerCase().includes(q)),
      )
      .slice(0, 10);
  }, [query, searchIndex]);

  const groupedResults = useMemo(() => {
    const groups = new Map();
    filteredResults.forEach((entry) => {
      if (!groups.has(entry.group)) groups.set(entry.group, []);
      groups.get(entry.group).push(entry);
    });
    return Array.from(groups.entries());
  }, [filteredResults]);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(e) {
      if (
        inputRef.current &&
        !inputRef.current.contains(e.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (window.matchMedia?.("(max-width: 1023px)").matches) {
          setIsMobileMenuOpen(true);
        } else {
          inputRef.current?.focus();
        }
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      data-website-header
      className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
    >
      <div className="mx-auto flex h-14 max-w-[100rem] items-center gap-3 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href={WEBSITE_ROUTES.landing}
          className="flex items-center shrink-0"
          aria-label={`Ir al inicio de Quickit UI, versión v${version}`}
        >
          <WebsiteLogo className="h-5 w-auto text-neutral-950 dark:text-neutral-50" />
          <span className="ml-2 rounded-full border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-[0.6875rem] font-semibold leading-none text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
            v{version}
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          <For each={WEBSITE_NAV}>
            {(item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeSection === item.href ? "page" : undefined}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600",
                  activeSection === item.href
                    ? "bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100",
                )}
              >
                {item.href === WEBSITE_ROUTES.docs ? "Documentación" : item.label}
              </a>
            )}
          </For>
          <a
            href={NPM_PACKAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="npm, enlace externo al paquete Quickit UI"
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100"
          >
            npm
            <ExternalLinkIcon />
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <div className="relative hidden w-60 lg:block">
            <Input
              ref={inputRef}
              type="search"
              placeholder="Buscar documentos..."
              name="website-search"
              aria-label="Buscar documentación"
              size="sm"
              color="neutral"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              rightElement={
                <kbd className="text-[10px] text-neutral-500 dark:text-neutral-400">
                  Ctrl+K
                </kbd>
              }
            />
            {isOpen && query.trim() && filteredResults.length > 0 && (
              <div
                ref={dropdownRef}
                className="absolute left-0 top-full mt-1 w-full max-h-72 overflow-y-auto rounded-md border border-neutral-200 bg-white p-2 dark:border-neutral-700 dark:bg-neutral-800"
              >
                {groupedResults.map(([group, items]) => (
                  <div key={group}>
                    <div className="px-2 py-1 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                      {group}
                    </div>
                    {items.map((item) => (
                      <a
                        key={item.id}
                        href={item.href}
                        className="block rounded-md px-2 py-2 text-sm text-neutral-700 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 dark:text-neutral-300 dark:hover:bg-neutral-700"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            href="https://github.com/darrelmasis/quickit-ui"
            target="_blank"
            appearance="button"
            size="sm"
            shape="circle"
            color={isDark ? "dark" : "light"}
            variant="ghost"
            activeMotion={false}
            aria-label="Abrir repositorio de Quickit UI en GitHub"
            title="GitHub"
          >
            <GithubIcon />
          </Link>

          <Dropdown placement="bottom-end" color="neutral">
            <Dropdown.Trigger asChild>
              <Button
                size="sm"
                shape="circle"
                color={isDark ? "dark" : "light"}
                variant="ghost"
                activeMotion={false}
                aria-label={`Cambiar tema. Actual: ${themeDescription}`}
                title={`Tema: ${themeDescription}`}
              >
                {theme === "system" ? (
                  <ComputerIcon />
                ) : theme === "dark" ? (
                  <MoonIcon />
                ) : (
                  <SunIcon />
                )}
              </Button>
            </Dropdown.Trigger>
            <Dropdown.Content>
              <div className="flex flex-col gap-2">
                <Dropdown.Item
                  aria-current={theme === "light" ? "true" : undefined}
                  className={cn(
                    "justify-between",
                    theme === "light" &&
                      (isDark
                        ? "bg-neutral-800 text-neutral-50"
                        : "bg-neutral-100 text-neutral-950"),
                  )}
                  onClick={() => setTheme("light")}
                >
                  <span>Claro</span>
                  <Show when={theme === "light"}>
                    <CheckIcon />
                  </Show>
                </Dropdown.Item>
                <Dropdown.Item
                  aria-current={theme === "dark" ? "true" : undefined}
                  className={cn(
                    "justify-between",
                    theme === "dark" &&
                      (isDark
                        ? "bg-neutral-800 text-neutral-50"
                        : "bg-neutral-100 text-neutral-950"),
                  )}
                  onClick={() => setTheme("dark")}
                >
                  <span>Oscuro</span>
                  <Show when={theme === "dark"}>
                    <CheckIcon />
                  </Show>
                </Dropdown.Item>
                <Dropdown.Item
                  aria-current={theme === "system" ? "true" : undefined}
                  className={cn(
                    "justify-between",
                    theme === "system" &&
                      (isDark
                        ? "bg-neutral-800 text-neutral-50"
                        : "bg-neutral-100 text-neutral-950"),
                  )}
                  onClick={() => setTheme("system")}
                >
                  <span>Sistema</span>
                  <Show when={theme === "system"}>
                    <CheckIcon />
                  </Show>
                </Dropdown.Item>
              </div>
            </Dropdown.Content>
          </Dropdown>

          <Drawer
            open={isMobileMenuOpen}
            onOpenChange={setIsMobileMenuOpen}
            placement="left"
            size="w-[min(90vw,24rem)]"
          >
            <Drawer.Trigger asChild>
              <Button
                size="sm"
                color={isDark ? "dark" : "light"}
                variant="outline"
                className="lg:hidden"
                aria-haspopup="dialog"
                aria-expanded={isMobileMenuOpen}
              >
                Menú
              </Button>
            </Drawer.Trigger>
            <Drawer.Content>
              <Drawer.Header>
                <Drawer.Title>Navegación</Drawer.Title>
              </Drawer.Header>
              <div
                className="flex-1 space-y-6 overflow-y-auto px-4 py-4"
                onClick={(event) => {
                  if (!shouldHandleWebsiteClick(event)) {
                    return;
                  }

                  const anchor = event.target.closest("a[href]");

                  if (!anchor) {
                    return;
                  }

                  const navigation = resolveWebsiteNavigation(anchor);

                  if (
                    navigation.type === "ignore" ||
                    navigation.type === "external"
                  ) {
                    return;
                  }

                  event.preventDefault();
                  navigateWebsiteToHref(navigation.href);
                  setIsMobileMenuOpen(false);
                }}
              >
                <div className="space-y-2">
                  <Input
                    type="search"
                    placeholder="Buscar documentación..."
                    name="website-search-mobile"
                    aria-label="Buscar documentación"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  {query.trim() && (
                    <div className="max-h-52 overflow-y-auto rounded-md border border-neutral-200 p-2 dark:border-neutral-800">
                      {groupedResults.length > 0 ? (
                        groupedResults.map(([group, items]) => (
                          <div key={group}>
                            <p className="px-2 py-1 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                              {group}
                            </p>
                            {items.map((item) => (
                              <a
                                key={item.id}
                                href={item.href}
                                className="block rounded-md px-2 py-2 text-sm text-neutral-700 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 dark:text-neutral-300 dark:hover:bg-neutral-800"
                              >
                                {item.label}
                              </a>
                            ))}
                          </div>
                        ))
                      ) : (
                        <p role="status" className="px-2 py-2 text-sm text-neutral-600 dark:text-neutral-400">
                          No se encontraron resultados.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <nav
                  aria-label="Navegación principal"
                  className="flex flex-col gap-1"
                >
                  <For each={WEBSITE_NAV}>
                    {(item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        aria-current={
                          activeSection === item.href ? "page" : undefined
                        }
                        className={cn(
                          "flex min-h-10 items-center rounded-md px-3 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600",
                          activeSection === item.href
                            ? "bg-neutral-100 text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50"
                            : "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800",
                        )}
                      >
                        {item.href === WEBSITE_ROUTES.docs
                          ? "Documentación"
                          : item.label}
                      </a>
                    )}
                  </For>
                  <a
                    href={NPM_PACKAGE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="npm, enlace externo al paquete Quickit UI"
                    className="flex min-h-10 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-neutral-700 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  >
                    npm
                    <ExternalLinkIcon />
                  </a>
                </nav>

                <nav
                  aria-label="Secciones de documentación"
                  className="flex flex-col gap-1"
                >
                  <h3 className="px-3 text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                    Documentación
                  </h3>
                  <For each={WEBSITE_DOC_OVERVIEW_SECTIONS}>
                    {(section) => (
                      <div key={section.id}>
                        <a
                          href={getWebsiteDocsSectionRoute(section.id)}
                          aria-current={
                            activePath === getWebsiteDocsSectionRoute(section.id)
                              ? "page"
                              : undefined
                          }
                          className="flex min-h-10 items-center rounded-md px-3 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                        >
                          {section.label}
                        </a>
                        {section.children?.map((child) => (
                          <a
                            key={child.id}
                            href={getWebsiteHookRoute(child.id.replace("hook-", ""))}
                            aria-current={
                              activePath ===
                              getWebsiteHookRoute(child.id.replace("hook-", ""))
                                ? "page"
                                : undefined
                            }
                            className="ml-4 flex min-h-9 items-center rounded-md px-3 text-sm text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </For>
                </nav>

                <div className="flex flex-col gap-1">
                  <h3 className="px-3 text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                    Componentes
                  </h3>
                  <For each={WEBSITE_COMPONENT_GROUPS}>
                    {(group) => (
                      <div key={group.title}>
                        <h4 className="px-3 py-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                          {group.title}
                        </h4>
                        <div className="flex flex-col gap-1">
                          <For each={group.items}>
                            {(component) => {
                              const href = `${WEBSITE_ROUTES.docs}/components/${component.slug}`;
                              return (
                                <a
                                  key={component.slug}
                                  href={href}
                                  aria-current={
                                    activePath === href ? "page" : undefined
                                  }
                                  className="flex min-h-9 items-center rounded-md px-3 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                                >
                                  {component.name}
                                </a>
                              );
                            }}
                          </For>
                        </div>
                      </div>
                    )}
                  </For>
                </div>
              </div>
            </Drawer.Content>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
