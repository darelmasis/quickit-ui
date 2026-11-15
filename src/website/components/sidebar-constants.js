import { cn } from "@/lib/utils";

export const SIDEBAR_LINK_CLASSES =
  "relative flex min-h-8 w-full items-center rounded-md px-2.5 text-[0.8125rem] no-underline transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";
export const SIDEBAR_LINK_ACTIVE =
  "bg-neutral-100 font-medium text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50";
export const SIDEBAR_LINK_INACTIVE =
  "text-neutral-600 hover:bg-neutral-100/80 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800/80 dark:hover:text-neutral-50";
export const SIDEBAR_GROUP_CLASSES =
  "mb-1 mt-4 px-2 text-[0.6875rem] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400";

export function sidebarLinkCn(isActive) {
  return cn(
    SIDEBAR_LINK_CLASSES,
    isActive ? SIDEBAR_LINK_ACTIVE : SIDEBAR_LINK_INACTIVE,
  );
}
