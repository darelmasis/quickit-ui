import { cn } from "@/lib/utils";

export default function WebsiteSidebar({
  className,
  children,
  mobile = false,
  ...props
}) {
  return (
    <aside
      className={cn(
        mobile
          ? "block w-full border-0 bg-transparent dark:bg-transparent"
          : "hidden border-r border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 lg:fixed lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] lg:w-64 lg:overflow-y-auto scrollbar-hidden",
        className,
      )}
      {...props}
    >
      <div className={cn("pb-8", mobile ? "p-4" : "px-3 pt-6")}>
        {children}
      </div>
    </aside>
  );
}
