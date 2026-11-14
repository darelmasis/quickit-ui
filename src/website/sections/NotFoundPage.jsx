import { Link } from "@/lib";
import { WEBSITE_ROUTES } from "@/website/site-config";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[calc(100vh-3.5rem)] items-center bg-white text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
      <section className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">
          Error 404
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Página no encontrada
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-neutral-600 dark:text-neutral-400">
          La ruta que buscas no existe o fue movida. Revisa la URL o continúa
          desde la documentación.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={WEBSITE_ROUTES.docs}
            appearance="button"
            color="primary"
            size="md"
          >
            Ir a documentación
          </Link>
          <Link
            href={WEBSITE_ROUTES.landing}
            appearance="button"
            color="neutral"
            variant="outline"
            size="md"
            activeMotion={false}
          >
            Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}
