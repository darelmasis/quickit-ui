export const INSTALL_COMMAND = `npm install quickit-ui`;

export const STYLES_SNIPPET = `@import "quickit-ui/styles.css";`;

export const TAILWIND_STYLES_SNIPPET = `@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));`;

export const ACCENT_OVERRIDE_SNIPPET = `@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-blue-600: oklch(0.5 0.22 260);
  --color-purple-500: oklch(0.62 0.24 300);
  --color-green-500: oklch(0.62 0.2 150);
}`;

export const COMPONENT_IMPORT_SNIPPET = `import { Button } from "quickit-ui";

export function SaveAction() {
  return <Button color="primary">Guardar</Button>;
}`;

export const QUICKIT_PROVIDER_SNIPPET = `import { QuickitProvider } from "quickit-ui";

export function AppRoot({ theme }) {
  return (
    <QuickitProvider
      theme={theme}
      radius="md"
      customScrollbar={true}
      focusRing={{ enabled: true, disabledComponents: ["dropdown"] }}
      ripple={{ enabled: true, disabledComponents: ["link"] }}
      pressEffect="transform"
    >
      <App />
    </QuickitProvider>
  );
}`;

export const THEME_PROVIDER_SNIPPET = `import { QuickitThemeProvider } from "quickit-ui";

createRoot(document.getElementById("root")).render(
  <QuickitThemeProvider
    defaultTheme="system"
    storageKey="quickit-ui-theme"
    radius="md"
    customScrollbar={true}
    focusRing={true}
    ripple={true}
    pressEffect="transform"
  >
    <App />
  </QuickitThemeProvider>,
);`;

export const THEME_TOGGLE_SNIPPET = `import { Switch, useQuickitThemeController } from "quickit-ui";

function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useQuickitThemeController();

  return (
    <Switch
      checked={resolvedTheme === "dark"}
      onCheckedChange={toggleTheme}
      label={\`Tema: \${resolvedTheme}\`}
    />
  );
}`;

export const THEME_READ_SNIPPET = `import { useQuickitTheme } from "quickit-ui";

function ThemeBadge() {
  const theme = useQuickitTheme();

  return <span>Tema activo: {theme}</span>;
}`;

export const UTILS_CN_SNIPPET = `import { cn, getControlRadius, getAvatarRadius } from "quickit-ui";

function Card({ active }) {
  return (
    <div
      className={cn(
        "border p-4 transition-colors",
        getControlRadius("lg"),
        active ? "border-blue-500 bg-blue-50" : "border-neutral-200",
      )}
    >
      Radio de avatar: {getAvatarRadius("rounded", "md")}
    </div>
  );
}`;

export const UTILS_SCROLL_SNIPPET = `import { lockAppScroll, unlockAppScroll } from "quickit-ui";

function openCustomOverlay() {
  lockAppScroll();
}

function closeCustomOverlay() {
  unlockAppScroll();
}`;

export const UTILS_REFS_SNIPPET = `import { useMergeRefs } from "quickit-ui";
import { forwardRef, useRef } from "react";

const SearchInput = forwardRef(function SearchInput(props, ref) {
  const localRef = useRef(null);
  const mergedRef = useMergeRefs(ref, localRef);

  return <input ref={mergedRef} {...props} />;
});`;

export const UTILS_TOKENS_SNIPPET = `import {
  QUICKIT_ACCENT_COLORS,
  QUICKIT_NEUTRAL_COLORS,
  QUICKIT_SEMANTIC_COLORS,
  QUICKIT_STATUS_COLORS,
  isQuickitTokenValue,
  resolveQuickitToken,
} from "quickit-ui";

const color = resolveQuickitToken(
  QUICKIT_SEMANTIC_COLORS,
  userColor,
  "neutral",
);

const isKnownColor = isQuickitTokenValue(QUICKIT_SEMANTIC_COLORS, color);
const statusColors = QUICKIT_STATUS_COLORS;
const accentColors = QUICKIT_ACCENT_COLORS;
const neutralColors = QUICKIT_NEUTRAL_COLORS;`;

export const UTILS_THEME_SNIPPET = `import { resolveQuickitThemeMode } from "quickit-ui";

const mode = resolveQuickitThemeMode(themeFromConfig);
// Devuelve "dark" solo si themeFromConfig === "dark"; cualquier otro valor cae a "light".`;

export const THEME_COLOR_MAP_SNIPPET = `| Color semántico | Color Tailwind |
|-----------------|---------------|
| neutral         | neutral       |
| primary         | blue          |
| secondary       | purple        |
| success         | green         |
| danger          | red           |
| warning         | amber         |
| info            | cyan          |
| light           | neutral       |
| dark            | neutral       |`;

export const THEME_CUSTOMIZE_SNIPPET = `@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-blue-600: oklch(0.5 0.22 260);
  --color-purple-500: oklch(0.62 0.24 300);
  --color-green-500: oklch(0.62 0.2 150);
}`;

export const THEME_CLASSES_PATTERN_SNIPPET = `// src/lib/theme/theme-classes/mi-componente.ts
export const MI_COMPONENTE_THEME_CLASSES = {
  light: {
    solid: {
      primary: "bg-blue-600 text-white hover:bg-blue-700",
    },
  },
  dark: {
    solid: {
      primary: "bg-blue-300 text-neutral-950 hover:bg-blue-200",
    },
  },
} as const;`;

export const THEME_CLASSES_USAGE_SNIPPET = `import {
  ACTION_CONTROL_THEME_CLASSES,
  useQuickitTheme,
} from "quickit-ui";

function ThemedButton({ color = "primary", children }) {
  const theme = useQuickitTheme();
  const classes = ACTION_CONTROL_THEME_CLASSES[theme].solid[color];

  return <button className={classes}>{children}</button>;
}`;

export const THEME_CLASSES_INDEX_SNIPPET = `src/lib/theme/theme-classes/
├── index.ts
├── action-control.ts
├── action-control-active.ts
├── date-picker.ts
├── form-field.ts
├── stepper.ts
└── ...`;

export const THEME_FOUC_VITE_SNIPPET = `<script>
  (function() {
    try {
      var key = 'quickit-ui-theme'; // Tu storageKey
      var preference = localStorage.getItem(key);
      var supportDark = typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (preference === 'dark' ||
          (preference === 'system' && supportDark) ||
          (!preference && supportDark)) {
        document.documentElement.classList.add('dark');
      }
    } catch (e) {}
  })();
</script>`;

export const THEME_FOUC_NEXT_SNIPPET = `// En app/layout.tsx o app/layout.jsx
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <script dangerouslySetInnerHTML={{
          __html: \`(function() {
            try {
              var preference = localStorage.getItem('quickit-ui-theme');
              var supportDark = typeof window.matchMedia === 'function' &&
                window.matchMedia('(prefers-color-scheme: dark)').matches;
              if (preference === 'dark' ||
                  (preference === 'system' && supportDark) ||
                  (!preference && supportDark)) {
                document.documentElement.classList.add('dark');
              }
            } catch (e) {}
          })();\`.replace(/\\n/g, ''),
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}`;

export const RADIUS_PROVIDER_SNIPPET = `import { QuickitProvider } from "quickit-ui";

export function AppRoot() {
  return (
    <QuickitProvider radius="lg">
      <App />
    </QuickitProvider>
  );
}`;

export const RADIUS_RAW_CSS_SNIPPET = `import { QuickitProvider } from "quickit-ui";

export function AppRoot() {
  return (
    <QuickitProvider radius="1rem">
      <App />
    </QuickitProvider>
  );
}`;

export const RADIUS_CSS_VARIABLE_SNIPPET = `/* Override directo en CSS */
:root {
  --qk-radius: 1rem;
}`;

export const RADIUS_HOOK_SNIPPET = `import { useQuickitRadius } from "quickit-ui";

function BadgeWithRadius() {
  const radius = useQuickitRadius();

  return (
    <div style={{ borderRadius: radius }}>
      Radio actual: {radius}
    </div>
  );
}`;

export const CUSTOM_SCROLLBAR_SNIPPET = `import { QuickitThemeProvider } from "quickit-ui";

// Desactiva el scrollbar custom global (usa el nativo del SO)
<QuickitThemeProvider customScrollbar={false}>
  <App />
</QuickitThemeProvider>`;

export const CUSTOM_SCROLLBAR_HOOK_SNIPPET = `import { useQuickitCustomScrollbar } from "quickit-ui";

function ScrollbarInfo() {
  const enabled = useQuickitCustomScrollbar();

  return (
    <span>
      Scrollbar custom: {enabled ? "activo" : "inactivo"}
    </span>
  );
}`;

export const QUICKIT_V1_RELEASE = {
  version: "1.9.0",
  date: "14 de noviembre de 2026",
  summary:
    "Quickit UI 1.9.0 añade ButtonGroupDivider como export nombrado, manteniendo ButtonGroup.Divider.",
  highlights: [
    "`ButtonGroupDivider` puede importarse directamente desde `quickit-ui`.",
    "`ButtonGroup.Divider` sigue disponible; no se requiere migración.",
    "`Stepper`, `DatePicker` y `Range` reciben mejoras de accesibilidad y foco.",
  ],
  notableChanges: [
    "Los consumidores pueden usar el export nombrado o la propiedad compuesta existente.",
    "Los pasos del `Stepper` comunican estado y posición; el disparador del `DatePicker` tiene un objetivo táctil mayor.",
    "`Range` muestra el foco del thumb activo durante la navegación por teclado.",
  ],
};

export const QUICKIT_V1_MIGRATION = {
  fromVersion: "1.2.0",
  toVersion: "1.9.0",
  summary:
    "El changelog registra incorporaciones y correcciones desde 1.2.0 hasta 1.9.0, sin declarar cambios incompatibles en ese intervalo. Revisa las opciones nuevas solo si las necesitas.",
  steps: [
    {
      title: "Actualiza el paquete",
      description:
        "Actualiza a la versión actual documentada.",
      beforeCode: "npm install quickit-ui@1.2.0",
      afterCode: "npm install quickit-ui@1.9.0",
      language: "bash",
    },
    {
      title: "1.3.0 — Variante ghost para Badge y Alert",
      description:
        "La variante `ghost` se añadió a `Badge` y `Alert`; es una opción nueva y no requiere cambiar usos existentes.",
      beforeCode: `<Badge color="success">Activo</Badge>`,
      afterCode: `<Badge color="success" variant="ghost">Activo</Badge>`,
      language: "jsx",
    },
    {
      title: "1.5.0 — Idioma en los providers",
      description:
        "Los providers aceptan `lang=\"es\"` o `lang=\"en\"` para los textos internos.",
      beforeCode: `<QuickitThemeProvider defaultTheme="system">
  <App />
</QuickitThemeProvider>`,
      afterCode: `<QuickitThemeProvider defaultTheme="system" lang="es">
  <App />
</QuickitThemeProvider>`,
      language: "jsx",
    },
    {
      title: "1.6.0 — Altura máxima de Select",
      description:
        "`Select` acepta `maxHeight` para ajustar el alto máximo de su menú.",
      beforeCode: `<Select aria-label="Plan">
  <option value="basic">Básico</option>
</Select>`,
      afterCode: `<Select aria-label="Plan" maxHeight="20rem">
  <option value="basic">Básico</option>
</Select>`,
      language: "jsx",
    },
    {
      title: "1.8.1 — Posición de la flecha",
      description:
        "`Dropdown`, `Popover` y `Tooltip` aceptan `arrowPosition` con los valores `left`, `center` y `right`.",
      beforeCode: `<Dropdown showArrow>
  <Dropdown.Trigger>Opciones</Dropdown.Trigger>
  <Dropdown.Content><Dropdown.Item>Editar</Dropdown.Item></Dropdown.Content>
</Dropdown>`,
      afterCode: `<Dropdown showArrow arrowPosition="left">
  <Dropdown.Trigger>Opciones</Dropdown.Trigger>
  <Dropdown.Content><Dropdown.Item>Editar</Dropdown.Item></Dropdown.Content>
</Dropdown>`,
      language: "jsx",
    },
    {
      title: "1.9.0 — Export de ButtonGroupDivider",
      description:
        "`ButtonGroupDivider` se puede importar por nombre. `ButtonGroup.Divider` permanece disponible, así que este cambio no requiere modificar código existente.",
      beforeCode: `import { ButtonGroup } from "quickit-ui";

<ButtonGroup.Divider />`,
      afterCode: `import { ButtonGroup, ButtonGroupDivider } from "quickit-ui";

<ButtonGroupDivider />`,
      language: "jsx",
    },
  ],
  checks: [
    "Los cambios de esta guía se limitan a versiones listadas en CHANGELOG.md.",
    "La variante ghost, lang, Select.maxHeight y arrowPosition son opciones aditivas.",
    "Los cambios de defaults y colores de 1.1.0/1.2.0 se describen por separado en la guía interna de migración.",
  ],
};

export const WEBSITE_HOOK_EXAMPLES = {
  useQuickitTheme: {
    code: THEME_READ_SNIPPET,
  },
  useQuickitThemeController: {
    code: THEME_TOGGLE_SNIPPET,
  },
  useFormControl: {
    code: `import { FormControl, Label, Input, useFormControl } from "quickit-ui";

function FormIds() {
  const control = useFormControl();

  if (!control) {
    return null;
  }

  return <span>Control ID: {control.controlId}</span>;
}

export function Field() {
  return (
    <FormControl>
      <Label>Nombre</Label>
      <Input placeholder="Quickit" />
      <FormIds />
    </FormControl>
  );
}`,
  },
  useBreakpoint: {
    code: `import { useBreakpoint } from "quickit-ui";

function ResponsiveHeader() {
  const { isMobile, breakpoint } = useBreakpoint();

  return (
    <span>
      {isMobile ? "Mobile" : \`Breakpoint: \${breakpoint}\`}
    </span>
  );
}`,
  },
  useMediaQuery: {
    code: `import { useMediaQuery } from "quickit-ui";

function LayoutHint() {
  const isWide = useMediaQuery("(min-width: 1024px)");

  return <span>{isWide ? "Layout amplio" : "Layout compacto"}</span>;
}`,
  },
  useTabs: {
    code: `import { Tabs, useTabs } from "quickit-ui";

function TabsMeta() {
  const { value, size } = useTabs();

  return <span>Tab activa: {value} (size {size})</span>;
}

export function TabsUsage() {
  return (
    <Tabs defaultValue="overview">
      <Tabs.List>
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="team">Equipo</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview"><TabsMeta /></Tabs.Content>
      <Tabs.Content value="team">Equipo</Tabs.Content>
    </Tabs>
  );
}`,
  },
  useDropdown: {
    code: `import { Dropdown, useDropdown } from "quickit-ui";

function DropdownState() {
  const { open } = useDropdown();

  return (
    <Dropdown.Item as="div" disabled>
      {open ? "Abierto" : "Cerrado"}
    </Dropdown.Item>
  );
}

export function DropdownUsage() {
  return (
    <Dropdown>
      <Dropdown.Trigger>Opciones</Dropdown.Trigger>
      <Dropdown.Content>
        <Dropdown.Item>Editar</Dropdown.Item>
        <Dropdown.Item>Eliminar</Dropdown.Item>
        <DropdownState />
      </Dropdown.Content>
    </Dropdown>
  );
}`,
  },
  useModal: {
    code: `import { Modal, Button, useModal } from "quickit-ui";

function CloseAction() {
  const { close } = useModal();

  return <Button variant="outline" onClick={close}>Cerrar</Button>;
}

export function ModalUsage() {
  return (
    <Modal>
      <Modal.Trigger>Abrir modal</Modal.Trigger>
      <Modal.Content>
        <Modal.Body>
          <CloseAction />
        </Modal.Body>
      </Modal.Content>
    </Modal>
  );
}`,
  },
  useFloatingLayer: {
    code: `import { useFloatingLayer } from "quickit-ui";

export function FloatingLayerUsage() {
  const { refs, floatingStyles } = useFloatingLayer({ placement: "bottom-start" });

  return (
    <>
      <button ref={refs.setReference} className="px-4 py-2 border rounded">
        Abrir
      </button>
      <div ref={refs.setFloating} style={floatingStyles} className="bg-white p-4 shadow-lg border rounded">
        Panel flotante
      </div>
    </>
  );
}`,
  },
  useQuickitFocusRing: {
    code: `import { useQuickitFocusRing } from "quickit-ui";

function CustomControl() {
  const focusRingEnabled = useQuickitFocusRing("button");
  
  return (
    <div 
      tabIndex={0}
      className={focusRingEnabled ? "focus-visible:ring-2 focus-visible:ring-blue-500 outline-none" : "outline-none"}
    >
      Control personalizado con foco Quickit
    </div>
  );
}`,
  },
  useQuickitFocusRingConfig: {
    code: `import { useQuickitFocusRingConfig } from "quickit-ui";

function FocusPolicyMeta() {
  const config = useQuickitFocusRingConfig();

  return (
    <pre className="rounded-xl border p-3 text-xs">
      {JSON.stringify(config, null, 2)}
    </pre>
  );
}`,
  },
  useQuickitRipple: {
    code: `import { useQuickitRipple } from "quickit-ui";

function RippleBox() {
  const rippleEnabled = useQuickitRipple("button");
  
  return (
    <div className="p-10 border rounded relative overflow-hidden">
      {rippleEnabled ? "Ripple activo globalmente" : "Ripple desactivado"}
    </div>
  );
}`,
  },
  useQuickitRippleConfig: {
    code: `import { useQuickitRippleConfig } from "quickit-ui";

function RipplePolicyMeta() {
  const config = useQuickitRippleConfig();

  return (
    <pre className="rounded-xl border p-3 text-xs">
      {JSON.stringify(config, null, 2)}
    </pre>
  );
}`,
  },
  useQuickitPressEffect: {
    code: `import { useQuickitPressEffect } from "quickit-ui";

function PressFeedback() {
  const effect = useQuickitPressEffect();
  
  return (
    <div className="p-4 border rounded">
      Efecto de presión preferido: <span className="font-bold">{effect}</span>
    </div>
  );
}`,
  },
  useQuickitRadius: {
    code: RADIUS_HOOK_SNIPPET,
  },
  useQuickitCustomScrollbar: {
    code: CUSTOM_SCROLLBAR_HOOK_SNIPPET,
  },
};

export {
  WEBSITE_DOC_OVERVIEW_SECTIONS,
  WEBSITE_COMPONENT_DOC_SECTIONS,
  WEBSITE_HOOKS,
  WEBSITE_COMPONENT_GROUPS,
  WEBSITE_COMPONENT_LOOKUP,
} from "./docs-metadata.js";

/**
 * Recomendaciones de uso, accesibilidad y comportamiento para las fichas.
 * @type {Record<string, Array<{ tag: string, text: string }>>}
 */
export const WEBSITE_COMPONENT_GUIDANCE = {
  button: [
    {
      tag: "Uso",
      text: "El tipo por defecto es `button`; en formularios usa `type=\"submit\"` solo cuando corresponda. Con `loading`, el control queda no interactivo: evita duplicar submits en el padre.",
    },
    {
      tag: "Accesibilidad",
      text: "Con `shape=\"square\"` o `circle` y solo icono, define `aria-label` o `aria-labelledby`. `pressed` enlaza correctamente con `aria-pressed`.",
    },
    {
      tag: "Implementación",
      text: "Ripple y press effect se integran con `QuickitProvider`; si el feedback no aparece, revisa `ripple`, `pressEffect` y componentes deshabilitados en el provider.",
    },
  ],
  link: [
    {
      tag: "Uso",
      text: "Con `appearance=\"button\"` heredas tamaños y variantes de botón; mantén `href` válido o usa un wrapper con routing (React Router, etc.) si navegas con `onClick`.",
    },
    {
      tag: "Accesibilidad",
      text: "Enlaces que abren ventana nueva deberían usar `target=\"_blank\"` y `rel=\"noreferrer noopener\"` desde la app. Icon-only: mismo criterio de nombre accesible que Button.",
    },
    {
      tag: "Implementación",
      text: "El componente evita ripple por defecto en modo texto; en modo botón respeta la política global de ripple.",
    },
  ],
  badge: [
    {
      tag: "Uso",
      text: "Pensado para etiquetas estáticas. Si comunicas estado en vivo (p. ej. contador que cambia solo), valora `aria-live` en el contenedor padre.",
    },
    {
      tag: "Implementación",
      text: "API pequeña y predecible; combina con `Button` o `Link` si necesitas una píldora interactiva.",
    },
  ],
  "form-control": [
    {
      tag: "Uso",
      text: "Envuelve cada campo con `FormControl` para compartir `id`, `disabled`, `invalid` y textos de ayuda entre `Label`, input y `FormMessage`.",
    },
    {
      tag: "API",
      text: "En la guía del sitio hay página dedicada con ejemplos. `useFormControl()` exportado desde `quickit-ui` expone el mismo contexto para controles custom.",
    },
  ],
  label: [
    {
      tag: "Accesibilidad",
      text: "Usa `htmlFor` alineado con el `id` del control (o el generado por `FormControl`). No sustituye a un texto visible para grupos complejos: combina con `fieldset`/`legend` si aplica.",
    },
    {
      tag: "Implementación",
      text: "Se integra con el contexto de `FormControl` para enlazar automáticamente con el control hijo.",
    },
  ],
  input: [
    {
      tag: "Uso",
      text: "`type=\"search\"` y `type=\"password\"` activan ayudas (limpiar, alternar visibilidad) de forma opt-out mediante props. Revisa `autoComplete` si el valor por defecto de contraseña no encaja con tu flujo (login vs registro).",
    },
    {
      tag: "Accesibilidad",
      text: "Los botones internos llevan etiquetas por defecto en español; sobrescríbelas con `clearButtonLabel`, `showPasswordLabel`, etc., si tu UI es multilidioma.",
    },
    {
      tag: "Implementación",
      text: "Mide elementos laterales para el padding del campo; evita árboles que cambien el ancho de `leftElement`/`rightElement` en cada tecla sin necesidad.",
    },
  ],
  "input-group": [
    {
      tag: "Uso",
      text: "Agrupa addons y acciones con `InputGroup`, `InputGroup.Addon`, `InputGroup.Item` y `InputGroup.Action` (o los exports con nombre equivalentes) para bordes compartidos y tamaño unificado.",
    },
    {
      tag: "Implementación",
      text: "El contexto de grupo propaga `size`, `color` y `shape` a los hijos compatibles.",
    },
  ],
  range: [
    {
      tag: "Uso",
      text: "Soporta modo simple y doble (`range`) con `value/defaultValue` numérico o tuple `[inicio, fin]`. También acepta `orientation=\"vertical\"` y `allowWheel` para interacción con rueda.",
    },
    {
      tag: "Accesibilidad",
      text: "Comportamiento estándar del range nativo. Enlaza un `Label` visible si lo necesitas; en modo doble, prioriza thumb en hover/activo para interacción más predecible.",
    },
    {
      tag: "Implementación",
      text: "Track y thumbs mantienen el mismo estilo en horizontal/vertical. `showValueTooltip` permite mostrar valor en tooltip con `tooltipFormatter` opcional.",
    },
  ],
  textarea: [
    {
      tag: "Uso",
      text: "Alineado con `Input` en tokens y estados (`invalid`, `disabled`). Controla altura con `rows` o clases según diseño.",
    },
    {
      tag: "Implementación",
      text: "Comparte utilidades de formulario y tema con el resto de campos.",
    },
  ],
  select: [
    {
      tag: "Uso",
      text: "Las opciones se declaran con hijos `<option>` (API similar al select nativo). El panel usa Floating UI con scroll vertical y altura máxima configurable via `maxHeight`.",
    },
    {
      tag: "Accesibilidad",
      text: "Incluye rol de lista y navegación por teclado vía `@floating-ui/react`. Mantén etiquetas de opción legibles y valores estables.",
    },
    {
      tag: "Implementación",
      text: "Se integra con `FormControl` e `InputGroup` para IDs y estilos coherentes.",
    },
  ],
  checkbox: [
    {
      tag: "Accesibilidad",
      text: "Asocia siempre `label` o `aria-label` al control. El estado checked debe reflejarse en la prop `checked` en modo controlado.",
    },
    {
      tag: "Implementación",
      text: "Handlers explícitos y API paralela a `Radio` y `Switch` para formularios consistentes.",
    },
  ],
  radio: [
    {
      tag: "Uso",
      text: "Agrupa varios `Radio` con el mismo `name` para exclusión mutua a nivel de formulario nativo.",
    },
    {
      tag: "Accesibilidad",
      text: "En grupos grandes, un `fieldset` con `legend` mejora la navegación con lector de pantalla.",
    },
  ],
  switch: [
    {
      tag: "Accesibilidad",
      text: "Usa `label` o `aria-label` para describir qué se activa o desactiva (no solo «on/off» genérico).",
    },
    {
      tag: "Implementación",
      text: "`onCheckedChange` y estado controlado siguen el patrón de Radix-like usado en otros toggles de la librería.",
    },
  ],
  accordion: [
    {
      tag: "Uso",
      text: "`type=\"single\"` vs `multiple` cambia el tipo de `value`/`defaultValue` (string vs array). Con `collapsible={false}` en single, un ítem permanece abierto. En single, si llega un array por error, solo cuenta el primer valor.",
    },
    {
      tag: "Accesibilidad",
      text: "Triggers y regiones colapsables siguen un patrón de encabezado + panel; el panel usa `inert` al estar cerrado. Evita anidar controles complejos en el trigger sin probar teclado.",
    },
    {
      tag: "Implementación",
      text: "Animación de altura con CSS grid (`0fr`/`1fr`) y clase `.qk-accordion-panel`; respeta `prefers-reduced-motion`.",
    },
  ],
  breadcrumb: [
    {
      tag: "Accesibilidad",
      text: "Usa `nav` con `aria-label` descriptivo (p. ej. «Ruta») y marca el ítem actual sin `href` (`BreadcrumbCurrent`).",
    },
    {
      tag: "Implementación",
      text: "Primitives composables (`BreadcrumbList`, `BreadcrumbItem`, etc.) para máxima flexibilidad de markup.",
    },
  ],
  pagination: [
    {
      tag: "Uso",
      text: "Soporta modo controlado y no controlado; sincroniza `page` con datos remotos para evitar desalineo entre UI y resultados.",
    },
    {
      tag: "Accesibilidad",
      text: "Los botones de página deberían tener texto o `aria-label` comprensible; personaliza hijos si tus diseños son solo iconos.",
    },
  ],
  tabs: [
    {
      tag: "Uso",
      text: "`activationMode` y orientación vertical u horizontal cubren patrones distintos; prueba foco y flechas con tu contenido real.",
    },
    {
      tag: "Accesibilidad",
      text: "Basado en roles de pestaña; mantén `value` estable por pestaña y contenido visible alineado con `TabsContent`.",
    },
  ],
  dropdown: [
    {
      tag: "Uso",
      text: "`closeOnScroll` y `closeOnClickOutside` ajustan el cierre en layouts con scroll interno o tablas.",
    },
    {
      tag: "Implementación",
      text: "Portal opcional, flecha y posicionamiento Floating UI; revisa z-index si convive con otros overlays.",
    },
  ],
  toaster: [
    {
      tag: "Arquitectura",
      text: "Se ha migrado a resolveQuickitThemeMode para asegurar consistencia visual con el resto de la librería. Los nombres de utilidades se han estandarizado (dismissToast).",
    },
    {
      tag: "UX",
      text: "Como máximo 3 toasts visibles; el resto espera en cola. El hover pausa los temporizadores y expande el stack para facilitar la lectura.",
    },
    {
      tag: "Tipos",
      text: "`kind`: `default`, `loading`, `success`, `error`. No existe `info`; usa `default` con un `icon` personalizado si lo necesitas.",
    },
  ],
  drawer: [
    {
      tag: "Corregido",
      text: "Se eliminó el renderizado en cascada causado por actualizar el estado de visibilidad directamente en el renderizado; ahora sigue el flujo de efectos estándar.",
    },
    {
      tag: "Arquitectura",
      text: "Utiliza un sistema de pila (stack) global para gestionar el foco y el cierre con la tecla Escape de forma jerárquica.",
    },
    {
      tag: "Accesibilidad",
      text: "El body se bloquea automáticamente al abrir. Asegúrate de usar Drawer.Title para que el propósito del diálogo sea anunciado por lectores de pantalla.",
    },
  ],
  modal: [
    {
      tag: "Arquitectura",
      text: "Centralización de tema completada. Ahora usa la utilidad universal de resolución para evitar inconsistencias en modo dark.",
    },
    {
      tag: "Uso",
      text: "A diferencia de Drawer, el Modal centra el contenido por defecto. Solo el modal superior en el stack responde a la tecla Escape.",
    },
  ],
};
