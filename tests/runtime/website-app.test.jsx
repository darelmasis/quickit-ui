import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { QuickitThemeProvider } from "@/lib";
import WebsiteApp from "@/website/WebsiteApp";
import { WEBSITE_THEME_STORAGE_KEY } from "@/website/site-config";

describe("WebsiteApp", () => {
  beforeEach(() => {
    window.history.pushState(null, "", "/");
    window.scrollTo = vi.fn();
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
    Element.prototype.scrollIntoView = vi.fn();
    global.IntersectionObserver = class {
      disconnect() {}
      observe() {}
      unobserve() {}
    };
  });

  it("normalizes legacy docs routes to english urls", async () => {
    window.history.pushState(null, "", "/docs/instalacion");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(
      await screen.findByRole(
        "heading",
        { name: "Instalación" },
        { timeout: 10000 },
      ),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Instalación de Quickit UI",
      }),
    ).toBeTruthy();
    expect(window.location.pathname).toBe("/docs/installation");
  }, 15000);

  it("renders a Spanish accessibility guide with a single page heading", async () => {
    window.history.pushState(null, "", "/docs/accesibilidad");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
        lang="es"
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Accesibilidad en Quickit UI",
      }),
    ).toBeTruthy();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole("link", { name: "Select" })).not.toHaveLength(0);
  }, 15000);

  it("renders the examples page without invalid component types", async () => {
    window.history.pushState(null, "", "/examples");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(
      await screen.findByRole("heading", { name: "Ejemplos con Quickit UI" }),
    ).toBeTruthy();
  }, 15000);

  it("renders the landing page without invalid component types", async () => {
    window.history.pushState(null, "", "/");

    const { container } = render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(
      await screen.findByRole("heading", {
        name: "Una base de componentes para productos React.",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Leer la documentación" }),
    ).toBeTruthy();
    const { violations } = await axe(container);
    expect(violations).toEqual([]);
  }, 15000);

  it("shows a working Quickit component demo and real getting-started links", async () => {
    const user = userEvent.setup();

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(
      await screen.findByRole("heading", { name: "Preferencias del espacio" }),
    ).toBeTruthy();
    const workspaceInput = screen.getByLabelText("Nombre del espacio");
    expect(workspaceInput).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Explorar componentes" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", {
        name: "Guía de instalación y configuración",
      }),
    ).toBeTruthy();

    await user.clear(workspaceInput);
    await user.type(workspaceInput, "Equipo de producto");
    expect(screen.getByRole("status").textContent).toBe(
      "Cambios pendientes de guardar.",
    );

    await user.click(screen.getByRole("button", { name: "Guardar preferencias" }));
    expect(screen.getByRole("status").textContent).toBe(
      "Preferencias guardadas en esta vista previa.",
    );

    await user.click(
      screen.getByRole("switch", { name: "Notificaciones de actividad" }),
    );
    expect(screen.getByRole("status").textContent).toBe(
      "Cambios pendientes de guardar.",
    );
  }, 15000);

  it("renders the avatar docs page without invalid component types", async () => {
    window.history.pushState(null, "", "/docs/components/avatar");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(await screen.findByRole("heading", { name: "Avatar", level: 1 })).toBeTruthy();
    expect(
      await screen.findByRole("heading", { name: "Ejemplo visual y código" }),
    ).toBeTruthy();
    expect(screen.queryByText("Notas de revisión")).toBeNull();
    const designLeadEls = await screen.findAllByText(/Design Lead/i);
    expect(designLeadEls.length).toBeGreaterThanOrEqual(1);
  }, 15000);

  it("provides light, dark and system theme options", async () => {
    const user = userEvent.setup();
    window.history.pushState(null, "", "/");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(document.documentElement.classList.contains("dark")).toBe(false);

    const lightThemeTrigger = screen.getByRole("button", {
      name: /cambiar tema\. actual: claro/i,
    });
    expect(lightThemeTrigger.querySelector("svg circle")).toBeTruthy();
    await user.click(lightThemeTrigger);

    const themeMenu = await screen.findByRole("menu");
    expect(themeMenu.firstElementChild.firstElementChild.className).toContain(
      "gap-2",
    );
    const lightThemeItem = await screen.findByRole("menuitem", {
      name: "Claro",
    });
    expect(lightThemeItem.getAttribute("aria-current")).toBe("true");
    expect(lightThemeItem.className).toContain("bg-neutral-100");
    expect(lightThemeItem.querySelector("svg")).toBeTruthy();

    await user.click(await screen.findByRole("menuitem", { name: "Oscuro" }));

    expect(document.documentElement.classList.contains("dark")).toBe(true);

    const darkThemeTrigger = screen.getByRole("button", {
      name: /cambiar tema\. actual: oscuro/i,
    });
    expect(darkThemeTrigger.querySelector("svg path")).toBeTruthy();
    await user.click(darkThemeTrigger);

    const darkThemeItem = await screen.findByRole("menuitem", {
      name: "Oscuro",
    });
    expect(darkThemeItem.getAttribute("aria-current")).toBe("true");
    expect(darkThemeItem.className).toContain("bg-neutral-800");
    expect(darkThemeItem.querySelector("svg")).toBeTruthy();

    await user.click(await screen.findByRole("menuitem", { name: "Sistema" }));
    await waitFor(() => {
      expect(window.localStorage.getItem(WEBSITE_THEME_STORAGE_KEY)).toBe("system");
    });

    const systemThemeTrigger = screen.getByRole("button", {
      name: /cambiar tema\. actual: sistema/i,
    });
    expect(systemThemeTrigger.querySelector("svg rect")).toBeTruthy();
    await user.click(systemThemeTrigger);

    const systemThemeItem = await screen.findByRole("menuitem", {
      name: "Sistema",
    });
    expect(systemThemeItem.getAttribute("aria-current")).toBe("true");
    expect(systemThemeItem.querySelector("svg")).toBeTruthy();
  }, 15000);

  it("provides an accessible mobile drawer that closes with Escape and restores focus", async () => {
    const user = userEvent.setup();

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    const menuButton = screen.getByRole("button", { name: "Menú" });
    await user.click(menuButton);

    const drawer = await screen.findByRole("dialog", { name: "Navegación" });
    expect(
      within(drawer).getByRole("link", { name: "Documentación" }),
    ).toBeTruthy();
    expect(
      within(drawer).queryByRole("link", { name: "Playground" }),
    ).toBeNull();
    expect(
      within(drawer).getByRole("link", { name: "Ejemplos" }),
    ).toBeTruthy();
    expect(
      within(drawer).getByRole("link", { name: "Instalación" }),
    ).toBeTruthy();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Navegación" })).toBeNull();
    });
    await waitFor(() => expect(document.activeElement).toBe(menuButton));
  }, 15000);

  it("navigates from the mobile drawer to a documentation section", async () => {
    const user = userEvent.setup();

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Menú" }));
    const drawer = await screen.findByRole("dialog", { name: "Navegación" });
    await user.click(within(drawer).getByRole("link", { name: "Tokens" }));

    expect(
      await screen.findByRole(
        "heading",
        { name: "Tokens" },
        { timeout: 10000 },
      ),
    ).toBeTruthy();
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Navegación" })).toBeNull();
    });
    expect(window.location.pathname).toBe("/docs/tokens");
  }, 15000);

  it("provides contextual documentation navigation in a mobile drawer", async () => {
    const user = userEvent.setup();
    window.history.pushState(null, "", "/docs/components/button");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(await screen.findByRole("heading", { name: "Button" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Navegación" }));

    const drawer = await screen.findByRole("dialog", {
      name: "Navegación de sección",
    });
    const currentLink = within(drawer).getByRole("link", { name: "Button" });
    expect(currentLink.getAttribute("aria-current")).toBe("page");
    expect(currentLink.className).toContain("bg-neutral-100");
    expect(
      within(drawer).getByRole("heading", { name: "Documentación" }),
    ).toBeTruthy();
    expect(
      within(drawer).getByRole("heading", { name: "Componentes" }),
    ).toBeTruthy();
    const newComponentLink = within(drawer).getByRole("link", {
      name: "ButtonGroup",
    });
    expect(newComponentLink.className).not.toContain("bg-green-400");

    await user.click(within(drawer).getByRole("link", { name: "Instalación" }));
    expect(await screen.findByRole("heading", { name: "Instalación" })).toBeTruthy();
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: "Navegación de sección" }),
      ).toBeNull();
    });
    expect(window.location.pathname).toBe("/docs/installation");
  }, 15000);

  it("preserves the sidebar scroll when navigating between documentation pages", async () => {
    const user = userEvent.setup();
    window.history.pushState(null, "", "/docs/components/button");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(await screen.findByRole("heading", { name: "Button" })).toBeTruthy();
    const sidebar = document.querySelector("aside.border-r");
    expect(sidebar).toBeTruthy();
    sidebar.scrollTop = 180;

    await user.click(
      within(sidebar).getByRole("link", { name: "Instalación" }),
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Instalación de Quickit UI",
      }),
    ).toBeTruthy();
    expect(document.querySelector("aside.border-r")).toBe(sidebar);
    expect(sidebar.scrollTop).toBe(180);
    expect(
      within(sidebar)
        .getByRole("link", { name: "Instalación" })
        .getAttribute("aria-current"),
    ).toBe("page");
  }, 15000);

  it("exposes the page index on mobile and navigates to its anchors", async () => {
    const user = userEvent.setup();
    window.history.pushState(null, "", "/docs");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    await user.click(await screen.findByRole("button", { name: "En esta página" }));
    const drawer = await screen.findByRole("dialog", {
      name: "Índice de la página",
    });
    await user.click(
      within(drawer).getByRole("link", { name: "Tema y comportamiento" }),
    );

    await waitFor(() => {
      expect(window.location.hash).toBe("#introduccion-tema");
      expect(
        screen.queryByRole("dialog", { name: "Índice de la página" }),
      ).toBeNull();
    });
  }, 15000);

  it("renders a useful 404 for unknown documentation routes and returns home", async () => {
    const user = userEvent.setup();
    window.history.pushState(null, "", "/docs/not-a-guide");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(
      await screen.findByRole("heading", { name: "Página no encontrada" }),
    ).toBeTruthy();
    await user.click(screen.getByRole("link", { name: "Volver al inicio" }));

    expect(
      await screen.findByRole("heading", {
        name: "Una base de componentes para productos React.",
      }),
    ).toBeTruthy();
    expect(window.location.pathname).toBe("/");
  }, 15000);

  it("renders the removed Playground route as not found", async () => {
    window.history.pushState(null, "", "/playground");

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    expect(
      await screen.findByRole("heading", { name: "Página no encontrada" }),
    ).toBeTruthy();
  }, 15000);

  it("scrolls to a scheduling deep link after the lazy examples page mounts", async () => {
    window.history.pushState(null, "", "/examples#scheduling");
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
      function getBoundingClientRect() {
        if (this.matches?.("[data-website-header]")) {
          return {
            bottom: 56,
            height: 56,
            left: 0,
            right: 100,
            top: 0,
            width: 100,
            x: 0,
            y: 0,
            toJSON: () => ({}),
          };
        }

        if (this.id === "scheduling") {
          return {
            bottom: 800,
            height: 300,
            left: 0,
            right: 100,
            top: 500,
            width: 100,
            x: 0,
            y: 500,
            toJSON: () => ({}),
          };
        }

        return {
          bottom: 0,
          height: 0,
          left: 0,
          right: 0,
          top: 0,
          width: 0,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        };
      },
    );

    render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteApp />
      </QuickitThemeProvider>,
    );

    const heading = await screen.findByRole("heading", {
      name: "Programación y disponibilidad",
    });
    await waitFor(() => expect(document.activeElement).toBe(heading));
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 436,
      left: 0,
      behavior: "auto",
    });
  }, 15000);
});
