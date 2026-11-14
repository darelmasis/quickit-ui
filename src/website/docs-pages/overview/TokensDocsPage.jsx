import { useState } from "react";
import { Badge, Button, For, Link, Show } from "@/lib";
import { QUICKIT_BUTTON_SHAPES, QUICKIT_BUTTON_VARIANTS, QUICKIT_CONTROL_SIZES, QUICKIT_LINK_TEXT_VARIANTS, QUICKIT_LINK_UNDERLINES, QUICKIT_NEUTRAL_COLORS, QUICKIT_SEMANTIC_COLORS, QUICKIT_STATUS_COLORS } from "@/lib/tokens";

import { ACCENT_OVERRIDE_SNIPPET } from "@/website/docs-content";


import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";
import WebsiteSection from "@/website/components/WebsiteSection";

const TOKEN_COLOR_SWATCH_CLASSES = {
  neutral:
    "border-neutral-200 bg-neutral-100 text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100",
  primary:
    "border-blue-200 bg-blue-100 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-100",
  secondary:
    "border-purple-200 bg-purple-100 text-purple-800 dark:border-purple-800 dark:bg-purple-950/60 dark:text-purple-100",
  success:
    "border-green-200 bg-green-100 text-green-800 dark:border-green-800 dark:bg-green-950/60 dark:text-green-100",
  danger:
    "border-red-200 bg-red-100 text-red-800 dark:border-red-800 dark:bg-red-950/60 dark:text-red-100",
  warning:
    "border-amber-200 bg-amber-100 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-100",
  info: "border-cyan-200 bg-cyan-100 text-cyan-800 dark:border-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-100",
  light:
    "border-neutral-200 bg-white text-neutral-900 dark:border-neutral-700 dark:bg-neutral-100 dark:text-neutral-950",
  dark: "border-neutral-800 bg-neutral-900 text-white dark:border-neutral-500 dark:bg-neutral-900 dark:text-neutral-50",
};

const TOKEN_COLOR_GROUPS = [
  {
    id: "tokens-color-identidad",
    title: "Identidad y acción",
    description:
      "Primary y secondary cubren la intención principal y secundaria de marca.",
    colors: ["primary", "secondary"],
  },
  {
    id: "tokens-color-estados",
    title: "Estados semánticos",
    description:
      "Estos colores sí comunican significado de estado: éxito, error, advertencia o información.",
    colors: ["success", "danger", "warning", "info"],
  },
  {
    id: "tokens-color-neutrales",
    title: "Neutrales",
    description:
      "Neutrales para superficies, jerarquía visual y acciones sin intención semántica fuerte.",
    colors: ["neutral", "light", "dark"],
  },
];

const TOKEN_COLOR_VALUES = new Set([
  ...QUICKIT_SEMANTIC_COLORS,
  ...QUICKIT_NEUTRAL_COLORS,
]);

const PALETTE_SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const COLOR_PALETTES = [
  { tw: "neutral", label: "Neutral", desc: "Superficies y jerarquía" },
  { tw: "blue", label: "Blue", desc: "Primary (identidad)", token: "primary" },
  {
    tw: "purple",
    label: "Purple",
    desc: "Secondary (acento)",
    token: "secondary",
  },
  { tw: "green", label: "Green", desc: "Success (éxito)", token: "success" },
  { tw: "red", label: "Red", desc: "Danger (peligro)", token: "danger" },
  {
    tw: "amber",
    label: "Amber",
    desc: "Warning (advertencia)",
    token: "warning",
  },
  { tw: "cyan", label: "Cyan", desc: "Info (información)", token: "info" },
];

export function TokenColorChip({ color }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${TOKEN_COLOR_SWATCH_CLASSES[color] ?? TOKEN_COLOR_SWATCH_CLASSES.neutral}`}
    >
      {color}
    </span>
  );
}

export function TokenSizeSample({ size }) {
  return (
    <Button size={size} variant="outline" color="neutral">
      {size}
    </Button>
  );
}

export function TokenShapeSample({ shape }) {
  const compact = shape === "square" || shape === "circle";

  return (
    <Button
      size="md"
      shape={shape}
      variant="outline"
      color="neutral"
      aria-label={compact ? `Shape ${shape}` : undefined}
    >
      {compact ? shape.slice(0, 1).toUpperCase() : shape}
    </Button>
  );
}

export function TokenVariantSample({ variant }) {
  return (
    <Button size="sm" variant={variant} color="primary">
      {variant}
    </Button>
  );
}

export function TokenLinkVariantSample({ variant }) {
  return (
    <Link
      href="/docs/components/link"
      variant={variant}
      onClick={(event) => event.preventDefault()}
    >
      {variant}
    </Link>
  );
}

export function TokenUnderlineSample({ underline }) {
  return (
    <Link
      href="/docs/components/link"
      underline={underline}
      onClick={(event) => event.preventDefault()}
    >
      {underline}
    </Link>
  );
}

export function PaletteSwatch({ tw, shade }) {
  const [copied, setCopied] = useState(false);
  const className = `bg-${tw}-${shade}`;
  const swatchStyle = { backgroundColor: `var(--color-${tw}-${shade})` };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(className);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // fallback silencioso
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="group relative flex flex-col items-center gap-1"
      title={`Copiar ${className}`}
      type="button"
    >
      <div
        style={swatchStyle}
        className={`h-10 w-full min-w-[2.75rem] rounded-md border border-neutral-200/40 transition-all duration-150 group-hover:scale-110 group-hover:shadow-lg group-hover:border-neutral-300 dark:border-white/10 dark:group-hover:border-white/20`}
      />
      <span className="text-[10px] font-medium leading-none text-neutral-500 dark:text-neutral-400">
        {shade}
      </span>
      {copied && (
        <span className="absolute -top-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded bg-neutral-900 px-2 py-0.5 text-[10px] text-white dark:bg-white dark:text-neutral-900">
          Copiado
        </span>
      )}
    </button>
  );
}

export function ColorPaletteShowcase() {
  return (
    <div className="flex flex-col gap-4">
      <For each={COLOR_PALETTES}>
        {(palette) => (
          <div
            key={palette.tw}
            className="rounded-xl border border-neutral-200 p-5 dark:border-neutral-800"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                {palette.label}
              </span>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {palette.desc}
              </span>
              <Show when={palette.token}>
                <Badge color="primary" variant="soft" size="sm">
                  → {palette.token}
                </Badge>
              </Show>
            </div>
            <div className="flex gap-3 overflow-x-auto px-2 py-2">
              <For each={PALETTE_SHADES}>
                {(shade) => (
                  <PaletteSwatch
                    key={`${palette.tw}-${shade}`}
                    tw={palette.tw}
                    shade={shade}
                  />
                )}
              </For>
            </div>
          </div>
        )}
      </For>
    </div>
  );
}

export default function TokensDocsPage() {
  return (
    <>
      <WebsiteSection
                id="tokens"
                title="Tokens"
                description="Referencia visual rápida de colores, tamaños, shapes y variants disponibles en Quickit."
              >
                <div className="flex flex-col gap-8">
                  <div id="tokens-paletas" className="scroll-mt-28">
                    <h3
                      id="tokens-paletas-title"
                      className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Paletas de color
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-neutral-500 dark:text-neutral-400">
                      Referencia visual de todos los shades disponibles. Haz clic en
                      un swatch para copiar la clase Tailwind.
                    </p>
                    <div className="mt-4">
                      <ColorPaletteShowcase />
                    </div>
                  </div>
      
                  <div id="tokens-colores" className="scroll-mt-28">
                    <h3
                      id="tokens-colores-title"
                      className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Colores de componentes
                    </h3>
                    <div className="mt-4 grid gap-5 md:grid-cols-3">
                      <For each={TOKEN_COLOR_GROUPS}>
                        {(group) => (
                          <div key={group.id} id={group.id} className="scroll-mt-28">
                            <h4 className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                              {group.title}
                            </h4>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <For each={group.colors}>
                                {(color) => (
                                  <TokenColorChip key={color} color={color} />
                                )}
                              </For>
                            </div>
                          </div>
                        )}
                      </For>
                    </div>
                    <div
                      id="tokens-primary"
                      className="mt-5 scroll-mt-28 rounded-xl bg-primary-50/60 p-4 text-sm leading-7 text-primary-900 dark:bg-primary-950/20 dark:text-primary-100"
                    >
                      <p>
                        <strong>
                          Todos los colores de acento son reemplazables.
                        </strong>{" "}
                        Como quickit mapea cada color semántico a un color Tailwind
                        nativo, sobrescribes cualquier tono desde{" "}
                        <code className="font-mono text-xs">@theme</code>. Por
                        ejemplo,{" "}
                        <code className="font-mono text-xs">--color-blue-600</code>{" "}
                        cambia <code className="font-mono text-xs">primary</code> y{" "}
                        <code className="font-mono text-xs">--color-purple-500</code>{" "}
                        cambia <code className="font-mono text-xs">secondary</code>.
                      </p>
                      <div className="mt-3">
                        <WebsiteCodeBlock
                          code={ACCENT_OVERRIDE_SNIPPET}
                          language="css"
                        />
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                      Incluye <code className="font-mono">secondary</code> disponible
                      desde v1.2.0. El tipo público{" "}
                      <code className="font-mono">QuickitSemanticColor</code> agrupa
                      todos los valores semánticos; la taxonomía visual separa
                      identidad (primary, secondary), estados (success, danger,
                      warning, info) y neutros (neutral, light, dark). También se usa
                      en <code className="font-mono">QUICKIT_ACCENT_COLORS</code> para
                      componentes que aceptan toda la gama cromática.
                    </p>
                  </div>
      
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div id="tokens-accent" className="scroll-mt-28">
                      <h3
                        id="tokens-accent-title"
                        className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                      >
                        Colecciones exportadas
                      </h3>
                      <div className="mt-4 flex flex-col gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                            Acción
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <TokenColorChip color="primary" />
                            <TokenColorChip color="secondary" />
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                            Estados
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <For each={QUICKIT_STATUS_COLORS}>
                              {(color) => (
                                <TokenColorChip key={color} color={color} />
                              )}
                            </For>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                            Neutrales
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            <For each={QUICKIT_NEUTRAL_COLORS}>
                              {(color) => (
                                <TokenColorChip key={color} color={color} />
                              )}
                            </For>
                          </div>
                        </div>
                      </div>
                    </div>
      
                    <div id="tokens-tamaños" className="scroll-mt-28">
                      <h3
                        id="tokens-tamaños-title"
                        className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                      >
                        Tamaños
                      </h3>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <For each={QUICKIT_CONTROL_SIZES}>
                          {(size) => <TokenSizeSample key={size} size={size} />}
                        </For>
                      </div>
                    </div>
      
                    <div id="tokens-shapes" className="scroll-mt-28">
                      <h3
                        id="tokens-shapes-title"
                        className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                      >
                        Shapes
                      </h3>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <For each={QUICKIT_BUTTON_SHAPES}>
                          {(shape) => <TokenShapeSample key={shape} shape={shape} />}
                        </For>
                      </div>
                    </div>
      
                    <div id="tokens-variants" className="scroll-mt-28">
                      <h3
                        id="tokens-variants-title"
                        className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                      >
                        Button variants
                      </h3>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <For each={QUICKIT_BUTTON_VARIANTS}>
                          {(variant) => (
                            <TokenVariantSample key={variant} variant={variant} />
                          )}
                        </For>
                      </div>
                    </div>
      
                    <div
                      id="tokens-link"
                      className="scroll-mt-28 lg:col-span-2"
                    >
                      <h3
                        id="tokens-link-title"
                        className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                      >
                        Link
                      </h3>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <For each={QUICKIT_LINK_TEXT_VARIANTS}>
                          {(variant) => (
                            <TokenLinkVariantSample key={variant} variant={variant} />
                          )}
                        </For>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <For each={QUICKIT_LINK_UNDERLINES}>
                          {(underline) => (
                            <TokenUnderlineSample
                              key={underline}
                              underline={underline}
                            />
                          )}
                        </For>
                      </div>
                    </div>
                  </div>
                </div>
              </WebsiteSection>
    </>
  );
}
