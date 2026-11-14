import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "@/lib";

const FLOW_SOURCE_LOADERS = import.meta.glob("../flows/*.jsx", {
  query: "?raw",
  import: "default",
});
const WebsiteCodeBlock = lazy(() =>
  import("@/website/components/WebsiteCodeBlock"),
);

function FlowSource({ source }) {
  const [result, setResult] = useState({ source: null, code: "", error: "" });
  const code = result.source === source ? result.code : "";
  const error = result.source === source ? result.error : "";

  useEffect(() => {
    let isMounted = true;
    const loadSource = FLOW_SOURCE_LOADERS[`../flows/${source}`];

    if (!loadSource) {
      Promise.resolve().then(() => {
        if (isMounted) {
          setResult({
            source,
            code: "",
            error: "No se encontró el código fuente de este ejemplo.",
          });
        }
      });
      return () => {
        isMounted = false;
      };
    }

    loadSource()
      .then((sourceCode) => {
        if (isMounted) {
          setResult({
            source,
            code: sourceCode.replaceAll('from "@/lib";', 'from "quickit-ui";'),
            error: "",
          });
        }
      })
      .catch(() => {
        if (isMounted) {
          setResult({
            source,
            code: "",
            error: "No se pudo cargar el código de este ejemplo.",
          });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [source]);

  if (error) {
    return (
      <p role="alert" className="text-sm text-danger-700 dark:text-danger-300">
        {error}
      </p>
    );
  }

  if (!code) {
    return (
      <p role="status" className="text-sm text-neutral-500 dark:text-neutral-400">
        Cargando código...
      </p>
    );
  }

  return (
    <Suspense
      fallback={
        <p role="status" className="text-sm text-neutral-500 dark:text-neutral-400">
          Preparando resaltado de código...
        </p>
      }
    >
      <WebsiteCodeBlock code={code} language="jsx" />
    </Suspense>
  );
}

function formatComponentName(slug) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function FlowSection({
  id,
  category,
  title,
  description,
  source,
  components,
  children,
}) {
  const [isCodeOpen, setIsCodeOpen] = useState(false);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 flex flex-col gap-5 border-b border-neutral-200 py-10 last:border-b-0 dark:border-neutral-800"
    >
      <header className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary-700 dark:text-primary-300">
          {category}
        </p>
        <h2
          id={`${id}-title`}
          className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50"
        >
          {title}
        </h2>
        <p className="max-w-3xl text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          {description}
        </p>
      </header>

      {children}

      <footer className="flex flex-col gap-4 border-t border-neutral-200 pt-4 dark:border-neutral-800 sm:flex-row sm:items-start sm:justify-between">
        <nav
          aria-label={`Componentes utilizados en ${title}`}
          className="flex flex-wrap items-center gap-x-3 gap-y-2"
        >
          <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            Componentes:
          </span>
          {components.map((component) => (
            <Link
              key={component}
              href={`/docs/components/${component}`}
              className="text-xs text-primary-700 underline-offset-4 hover:underline dark:text-primary-300"
            >
              {formatComponentName(component)}
            </Link>
          ))}
        </nav>

        <details
          className="min-w-0 shrink-0"
        >
          <summary
            onClick={(event) =>
              setIsCodeOpen(!event.currentTarget.parentElement.open)
            }
            className="cursor-pointer text-sm font-medium text-primary-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 dark:text-primary-300"
          >
            Ver código del ejemplo
          </summary>
          {isCodeOpen && (
            <div className="mt-4 w-full min-w-0 sm:w-[min(100%,48rem)]">
              <FlowSource source={source} />
            </div>
          )}
        </details>
      </footer>
    </section>
  );
}
