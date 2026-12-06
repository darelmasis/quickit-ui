import {
  Badge,
  Button,
  Checkbox,
  Progress,
  QuickitProvider,
  Radio,
  Range,
  Switch,
  Tabs,
} from "@/lib";
import WebsiteSection from "@/website/components/WebsiteSection";

const SEMANTIC_COLORS = [
  "neutral",
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark",
];

const BADGE_VARIANTS = ["solid", "soft", "outline"];

function ThemeGallery({ theme }) {
  const isDark = theme === "dark";

  return (
    <QuickitProvider
      theme={theme}
      focusRing
      pressEffect="none"
      ripple={false}
    >
      <section
        aria-labelledby={`contrast-gallery-${theme}`}
        className="min-w-0 rounded-xl border p-5"
        style={{
          backgroundColor: isDark
            ? "var(--color-neutral-950)"
            : "var(--color-white, #fff)",
          borderColor: isDark
            ? "var(--color-neutral-800)"
            : "var(--color-neutral-200)",
          color: isDark
            ? "var(--color-neutral-50)"
            : "var(--color-neutral-950)",
        }}
      >
        <h3
          id={`contrast-gallery-${theme}`}
          className="text-base font-semibold"
        >
          Tema {isDark ? "oscuro" : "claro"}
        </h3>
        <p className="mt-1 text-sm opacity-75">
          Prueba foco con Tab, hover con el puntero y cambia los controles.
        </p>

        <div className="mt-6 space-y-6">
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide opacity-75">
              Botones · todas las variantes de color
            </h4>
            <div className="flex flex-wrap gap-2">
              {SEMANTIC_COLORS.map((color) => (
                <Button
                  key={color}
                  color={color}
                  variant="solid"
                  size="sm"
                  pressEffect="none"
                >
                  {color}
                </Button>
              ))}
              <Button color="primary" variant="solid" size="sm" disabled>
                Deshabilitado
              </Button>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide opacity-75">
              Badges · solid, soft y outline
            </h4>
            <div className="flex flex-wrap gap-2">
              {BADGE_VARIANTS.flatMap((variant) =>
                SEMANTIC_COLORS.map((color) => (
                  <Badge key={`${variant}-${color}`} color={color} variant={variant}>
                    {color} · {variant}
                  </Badge>
                )),
              )}
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide opacity-75">
              Selección y estado
            </h4>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Checkbox label="Sin marcar" />
              <Checkbox label="Marcado" defaultChecked color="success" />
              <Checkbox label="Deshabilitado" disabled defaultChecked />
              <Radio label="Sin seleccionar" name={`radio-${theme}`} value="off" />
              <Radio
                label="Seleccionado"
                name={`radio-${theme}`}
                value="on"
                defaultChecked
                color="primary"
              />
              <Switch label="Desactivado" />
              <Switch
                label="Activado"
                defaultChecked
                color="success"
              />
              <Switch
                label="Activado · deshabilitado"
                defaultChecked
                disabled
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide opacity-75">
                Progress y Range
              </h4>
              <div className="space-y-5">
                <Progress value={65} color="primary" aria-label="Progreso 65 %" />
                <Range
                  aria-label={`Nivel de ejemplo ${theme}`}
                  color="primary"
                  defaultValue={65}
                  showValueTooltip={false}
                />
                <Range
                  aria-label={`Nivel deshabilitado ${theme}`}
                  color="primary"
                  defaultValue={65}
                  disabled
                  showValueTooltip={false}
                />
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide opacity-75">
                Tabs · activa e inactiva
              </h4>
              <Tabs defaultValue="active" color="primary">
                <Tabs.List aria-label={`Pestañas de ejemplo ${theme}`}>
                  <Tabs.Trigger value="active">Activa</Tabs.Trigger>
                  <Tabs.Trigger value="idle">Inactiva</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="active">
                  Estado seleccionado.
                </Tabs.Content>
                <Tabs.Content value="idle">
                  Estado no seleccionado.
                </Tabs.Content>
              </Tabs>
            </div>
          </div>
        </div>
      </section>
    </QuickitProvider>
  );
}

export default function ContrastDocsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">
          Sistema visual
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
          Contraste y estados
        </h2>
        <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
          Compara la misma familia de componentes en light y dark. Los estilos
          interactivos se pueden probar directamente; la matriz automatizada
          verifica los colores de texto y los indicadores no textuales de los
          componentes prioritarios en sus estados base, hover, foco y selección.
        </p>
      </header>

      <WebsiteSection
        id="contraste-umbrales"
        title="Umbrales verificados"
        description="La matriz de CI lee la paleta OKLCH de styles.css y contrasta los mapas de tema reales."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["Texto normal", "4.5:1", "WCAG AA"],
            ["Texto grande", "3:1", "WCAG AA"],
            ["Bordes y gráficos", "3:1", "WCAG 2.1 AA"],
          ].map(([label, ratio, standard]) => (
            <div
              key={label}
              className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800"
            >
              <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                {label}
              </p>
              <p className="mt-1 text-xl font-semibold text-neutral-950 dark:text-neutral-50">
                {ratio}
              </p>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {standard}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-neutral-600 dark:text-neutral-400">
          Los controles deshabilitados tienen excepciones en WCAG para contraste
          de texto. La revisión visual sigue siendo útil para confirmar que sus
          estados no se confundan con controles activos.
        </p>
      </WebsiteSection>

      <WebsiteSection
        id="contraste-galeria"
        title="Galería comparativa"
        description="Incluye variantes cromáticas, controles seleccionados y no seleccionados, pistas de valor y pestañas."
      >
        <div className="grid items-start gap-5 xl:grid-cols-2">
          <ThemeGallery theme="light" />
          <ThemeGallery theme="dark" />
        </div>
      </WebsiteSection>
    </div>
  );
}
