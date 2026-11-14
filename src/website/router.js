import { WEBSITE_ROUTES } from "@/website/site-config";
import {
  isKnownWebsiteDocsPath,
  resolveWebsiteDocsPath,
} from "@/website/docs-navigation";

export function normalizeWebsitePathname(pathname) {
  if (!pathname) {
    return WEBSITE_ROUTES.landing;
  }

  if (pathname.endsWith("/") && pathname.length > 1) {
    return pathname.slice(0, -1);
  }

  return pathname;
}

export function resolveWebsitePath(pathname) {
  const normalizedPath = normalizeWebsitePathname(pathname);
  return resolveWebsiteDocsPath(normalizedPath);
}

export function isKnownWebsitePath(pathname) {
  const normalizedPath = resolveWebsitePath(pathname);

  if (
    normalizedPath === WEBSITE_ROUTES.landing ||
    normalizedPath === WEBSITE_ROUTES.docs ||
    normalizedPath === WEBSITE_ROUTES.examples ||
    normalizedPath === WEBSITE_ROUTES.playground
  ) {
    return true;
  }

  return isKnownWebsiteDocsPath(normalizedPath);
}

export function getWebsiteScrollTargetId(hash) {
  if (!hash) {
    return null;
  }

  return decodeURIComponent(hash.slice(1));
}

export function scrollToWebsiteHash(hash, behavior = "smooth") {
  if (!hash) {
    window.scrollTo({ top: 0, left: 0, behavior });
    return true;
  }

  const element = document.getElementById(getWebsiteScrollTargetId(hash));

  if (!element) {
    return false;
  }

  const header = document.querySelector("[data-website-header]");
  const headerOffset = header?.getBoundingClientRect().bottom ?? 0;
  const mobileNavigationOffset =
    document
      .querySelector("[data-website-mobile-nav]")
      ?.getBoundingClientRect().bottom ?? 0;
  const stickyOffset = Math.max(headerOffset, mobileNavigationOffset);
  const targetTop =
    element.getBoundingClientRect().top +
    window.scrollY -
    Math.max(0, stickyOffset) -
    8;

  window.scrollTo({ top: Math.max(0, targetTop), left: 0, behavior });

  const heading = element.matches("h1, h2, h3, h4, h5, h6")
    ? element
    : element.querySelector("h1, h2, h3, h4, h5, h6") ?? element;

  if (!heading.hasAttribute("tabindex")) {
    heading.setAttribute("tabindex", "-1");
  }

  heading.focus({ preventScroll: true });
  return true;
}

export function waitForWebsiteHash(hash, behavior = "smooth") {
  if (!hash || scrollToWebsiteHash(hash, behavior)) {
    if (!hash) {
      scrollToWebsiteHash(hash, behavior);
    }

    return () => {};
  }

  let timeoutId;
  const observer = new MutationObserver(() => {
    if (scrollToWebsiteHash(hash, behavior)) {
      cleanup();
    }
  });

  const cleanup = () => {
    observer.disconnect();
    window.clearTimeout(timeoutId);
  };

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
  timeoutId = window.setTimeout(cleanup, 15000);

  return cleanup;
}

export function shouldHandleWebsiteClick(event) {
  return !(
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

export function resolveWebsiteNavigation(anchor, origin = window.location.origin) {
  const href = anchor.getAttribute("href");

  if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return { type: "ignore" };
  }

  if (href.startsWith("#")) {
    return {
      type: "hash",
      hash: href,
      href: `${window.location.pathname}${href}`,
    };
  }

  const url = new URL(anchor.href, origin);

  if (url.origin !== origin) {
    return { type: "external", url };
  }

  const path = resolveWebsitePath(url.pathname);
  return {
    type: "internal",
    hash: url.hash,
    href: `${path}${url.hash}`,
    path,
  };
}

export function navigateWebsiteToHref(href) {
  const url = new URL(href, window.location.origin);

  if (url.origin !== window.location.origin) {
    window.location.assign(url.toString());
    return;
  }

  const path = resolveWebsitePath(url.pathname);
  const nextLocation = `${path}${url.hash}`;
  const currentLocation = `${window.location.pathname}${window.location.hash}`;

  if (nextLocation !== currentLocation) {
    window.history.pushState(null, "", nextLocation);
  }

  window.dispatchEvent(new PopStateEvent("popstate"));
}
