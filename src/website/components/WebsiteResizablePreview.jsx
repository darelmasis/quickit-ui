import { useQuickitTheme } from "@/lib";
import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";

export default function WebsiteResizablePreview({ code, children }) {
  const theme = useQuickitTheme();
  const isDark = theme === "dark";
  const previewBg = isDark ? "bg-neutral-800" : "bg-neutral-50";

  return (
    <div className="overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800">
      <div className={`flex min-h-[18rem] items-center justify-center p-8 sm:p-10 ${previewBg}`}>
        <div className="flex w-full items-center justify-center">
          {children}
        </div>
      </div>
      
      <div>
        <WebsiteCodeBlock code={code} language="tsx" />
      </div>
    </div>
  );
}
