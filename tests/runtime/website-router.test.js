import { describe, expect, it, vi } from "vitest";
import {
  getWebsiteScrollTargetId,
  isKnownWebsitePath,
  normalizeWebsitePathname,
  resolveWebsitePath,
  resolveWebsiteNavigation,
  scrollToWebsiteHash,
  waitForWebsiteHash,
} from "@/website/router";

describe("website router", () => {
  it("normalizes pathnames consistently", () => {
    expect(normalizeWebsitePathname("")).toBe("/");
    expect(normalizeWebsitePathname("/docs/")).toBe("/docs");
    expect(normalizeWebsitePathname("/")).toBe("/");
  });

  it("maps docs routes to canonical english paths", () => {
    expect(resolveWebsitePath("/docs")).toBe("/docs");
    expect(resolveWebsitePath("/docs/introduccion")).toBe("/docs");
    expect(resolveWebsitePath("/docs/introduction")).toBe("/docs");
    expect(resolveWebsitePath("/docs/instalacion")).toBe("/docs/installation");
    expect(resolveWebsitePath("/docs/tema")).toBe("/docs/theme");
    expect(resolveWebsitePath("/docs/comportamiento")).toBe("/docs/behavior");
    expect(resolveWebsitePath("/docs/componentes")).toBe("/docs/components");
  });

  it("distinguishes existing routes from missing documentation paths", () => {
    expect(isKnownWebsitePath("/docs")).toBe(true);
    expect(isKnownWebsitePath("/docs/instalacion")).toBe(true);
    expect(isKnownWebsitePath("/docs/components/button")).toBe(true);
    expect(isKnownWebsitePath("/docs/hooks/use-modal")).toBe(true);
    expect(isKnownWebsitePath("/docs/not-a-guide")).toBe(false);
    expect(isKnownWebsitePath("/docs/components/not-a-component")).toBe(false);
    expect(isKnownWebsitePath("/examples/not-a-page")).toBe(false);
    expect(isKnownWebsitePath("/playground")).toBe(false);
  });

  it("resolves hash, internal, external, and ignored links", () => {
    const hashAnchor = document.createElement("a");
    hashAnchor.setAttribute("href", "#uso");

    const internalAnchor = document.createElement("a");
    internalAnchor.href = "https://quickit.dev/docs/components/accordion#api";

    const externalAnchor = document.createElement("a");
    externalAnchor.href = "https://example.com/docs";

    const mailAnchor = document.createElement("a");
    mailAnchor.setAttribute("href", "mailto:test@example.com");

    expect(resolveWebsiteNavigation(hashAnchor, "https://quickit.dev")).toEqual({
      type: "hash",
      hash: "#uso",
      href: `${window.location.pathname}#uso`,
    });

    expect(resolveWebsiteNavigation(internalAnchor, "https://quickit.dev")).toEqual({
      type: "internal",
      hash: "#api",
      href: "/docs/components/accordion#api",
      path: "/docs/components/accordion",
    });

    expect(resolveWebsiteNavigation(externalAnchor, "https://quickit.dev").type).toBe(
      "external",
    );
    expect(resolveWebsiteNavigation(mailAnchor, "https://quickit.dev")).toEqual({
      type: "ignore",
    });
  });

  it("decodes hash targets", () => {
    expect(getWebsiteScrollTargetId("#Instalaci%C3%B3n")).toBe("Instalación");
  });

  it("waits for lazy hash targets and focuses their heading", async () => {
    document.body.innerHTML = '<header data-website-header></header>';
    const header = document.querySelector("[data-website-header]");
    vi.spyOn(header, "getBoundingClientRect").mockReturnValue({
      bottom: 56,
      height: 56,
      left: 0,
      right: 100,
      top: 0,
      width: 100,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });
    const scrollSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const cleanup = waitForWebsiteHash("#scheduling", "auto");

    const section = document.createElement("section");
    section.id = "scheduling";
    vi.spyOn(section, "getBoundingClientRect").mockReturnValue({
      bottom: 600,
      height: 100,
      left: 0,
      right: 100,
      top: 500,
      width: 100,
      x: 0,
      y: 500,
      toJSON: () => ({}),
    });
    const heading = document.createElement("h2");
    heading.textContent = "Agendado y disponibilidad";
    section.append(heading);
    document.body.append(section);

    await new Promise((resolve) => window.setTimeout(resolve, 0));

    expect(scrollSpy).toHaveBeenCalledWith({
      top: 436,
      left: 0,
      behavior: "auto",
    });
    expect(document.activeElement).toBe(heading);
    cleanup();
  });

  it("does not scroll to the top when a hash target is not mounted", () => {
    document.body.innerHTML = "";
    const scrollSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    scrollSpy.mockClear();

    expect(scrollToWebsiteHash("#missing", "auto")).toBe(false);
    expect(scrollSpy).not.toHaveBeenCalled();
  });
});
