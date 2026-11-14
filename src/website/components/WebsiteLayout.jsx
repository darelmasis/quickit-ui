import { cloneElement, isValidElement, useState } from "react";
import { Button, Drawer, Toaster } from "@/lib";
import { cn } from "@/lib/utils";
import WebsitePageToc from "@/website/components/WebsitePageToc";
import {
  navigateWebsiteToHref,
  resolveWebsiteNavigation,
  shouldHandleWebsiteClick,
} from "@/website/router";

export default function WebsiteLayout({ sidebar, children, tocSections }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const mobileSidebar = isValidElement(sidebar)
    ? cloneElement(sidebar, { mobile: true })
    : sidebar;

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
    setIsSidebarOpen(false);
  };

  return (
    <main className="min-h-[calc(100vh-3.5rem)] bg-white pb-16 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
      <Toaster />
      {(sidebar || tocSections?.length > 0) && (
        <div
          data-website-mobile-nav
          className="sticky top-14 z-30 flex gap-2 border-b border-neutral-200 bg-white px-4 py-2 dark:border-neutral-800 dark:bg-neutral-950 lg:hidden"
        >
          {sidebar && (
            <Drawer
              open={isSidebarOpen}
              onOpenChange={setIsSidebarOpen}
              placement="left"
              size="w-[min(90vw,24rem)]"
            >
              <Drawer.Trigger asChild>
                <Button
                  size="sm"
                  color="neutral"
                  variant="outline"
                  aria-haspopup="dialog"
                  aria-expanded={isSidebarOpen}
                >
                  Navegación
                </Button>
              </Drawer.Trigger>
              <Drawer.Content>
                <Drawer.Header>
                  <Drawer.Title>Navegación de sección</Drawer.Title>
                </Drawer.Header>
                <div
                  className="min-h-0 flex-1 overflow-y-auto"
                  onClick={handleMobileNavigation}
                >
                  {mobileSidebar}
                </div>
              </Drawer.Content>
            </Drawer>
          )}
          {tocSections?.length > 0 && (
            <WebsitePageToc sections={tocSections} mode="mobile" />
          )}
        </div>
      )}
      <div
        className={cn(
          "min-w-0 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]",
          tocSections?.length > 0 &&
            "xl:grid-cols-[16rem_minmax(0,1fr)_15rem]",
        )}
      >
        {sidebar}
        <div className="min-w-0 px-4 py-8 sm:px-6 lg:col-start-2 lg:px-8 lg:py-12 xl:px-10">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </div>
        {tocSections?.length > 0 && (
          <WebsitePageToc sections={tocSections} mode="desktop" />
        )}
      </div>
    </main>
  );
}
