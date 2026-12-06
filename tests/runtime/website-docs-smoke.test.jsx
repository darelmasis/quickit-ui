import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuickitThemeProvider } from "@/lib";
import WebsiteHeader from "@/website/components/WebsiteHeader";
import DocsPage from "@/website/sections/DocsPage";
import { WEBSITE_COMPONENT_GROUPS } from "@/website/docs-metadata";
import { WEBSITE_THEME_STORAGE_KEY } from "@/website/site-config";

function renderDocsPath(pathname) {
  window.history.pushState(null, "", pathname);

  return render(
    <QuickitThemeProvider
      defaultTheme="light"
      storageKey={WEBSITE_THEME_STORAGE_KEY}
    >
      <DocsPage currentPath={pathname} />
    </QuickitThemeProvider>,
  );
}

describe("DocsPage smoke", () => {
  beforeEach(() => {
    window.history.pushState(null, "", "/docs");
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
    global.IntersectionObserver = class {
      disconnect() {}
      observe() {}
      unobserve() {}
    };
  });

  afterEach(() => {
    cleanup();
  });

  it("renders overview docs routes", async () => {
    const routes = [
      "/docs",
      "/docs/installation",
      "/docs/migration",
      "/docs/changelog",
      "/docs/theme",
      "/docs/contrast",
      "/docs/behavior",
      "/docs/tokens",
      "/docs/components",
      "/docs/hooks",
    ];

    for (const route of routes) {
      const view = renderDocsPath(route);
      expect(await screen.findByRole("main")).toBeTruthy();
      view.unmount();
    }
  }, 30000);

  it("offers an external npm link in the website header", () => {
    const view = render(
      <QuickitThemeProvider
        defaultTheme="light"
        storageKey={WEBSITE_THEME_STORAGE_KEY}
      >
        <WebsiteHeader activePath="/docs" />
      </QuickitThemeProvider>,
    );

    const npmLinks = document.querySelectorAll(
      'a[href="https://www.npmjs.com/package/quickit-ui"]',
    );
    expect(npmLinks.length).toBeGreaterThan(0);

    for (const link of npmLinks) {
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
      expect(link.getAttribute("aria-label")).toContain("enlace externo");
      expect(link.textContent.trim()).toBe("npm");
    }

    view.unmount();
  });

  it("renders every component docs page", async () => {
    const componentSlugs = WEBSITE_COMPONENT_GROUPS.flatMap((group) =>
      group.items.map(({ slug }) => slug),
    );

    for (const slug of componentSlugs) {
      const view = renderDocsPath(`/docs/components/${slug}`);
      expect(await screen.findByRole("heading", { level: 1 })).toBeTruthy();
      view.unmount();
    }
  }, 60000);
});
