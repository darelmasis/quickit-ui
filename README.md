# Quickit UI

Quickit UI es una librería de componentes para React 18.2+ / 19+ con estilos precompilados. Está pensada para construir interfaces reales con una API consistente, soporte de tema, primitives compuestos y documentación integrada.

No necesitas Tailwind CSS para consumir la librería: `quickit-ui/styles.css` ya incluye las utilidades compiladas. Si tu aplicación usa Tailwind CSS 4, puedes compartir sus tokens y utilidades (ver [Estilos](#estilos)).

## Instalación

```bash
npm install quickit-ui
```

## Estilos

Importa los estilos de Quickit una sola vez en el entry de tu app. Este archivo incluye los estilos base de los componentes, colores de acento, variables CSS y variantes dark compiladas de la librería.

```jsx
import "quickit-ui/styles.css";
```

Si tu proyecto también usa Tailwind CSS 4, importa primero Quickit y después Tailwind en tu CSS global. Ese orden deja el contrato base de Quickit cargado, pero permite que las utilidades y tokens de tu app queden al final de la cascada.

```css
@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

### Personalizar colores de acento

Los colores `primary` (blue) y `secondary` (purple) se mapean directamente a colores nativos de Tailwind. Para personalizarlos, sobrescribe el color Tailwind subyacente en `@theme`:

```css
@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-blue-600: oklch(0.5 0.2 250);
  --color-purple-500: oklch(0.55 0.18 290);
}
```

Cada variable `--color-<familia>-<tono>` modifica solo ese tono. Para personalizar la escala completa, redefine también los demás tonos que usan las clases de los componentes.

### Taxonomía de colores

La API de Quickit para props `color` usa `QuickitSemanticColor`:

- `primary`, `secondary`: acentos de producto.
- `success`, `danger`, `warning`, `info`: estados semánticos.
- `neutral`, `light`, `dark`: escalas neutras o de superficie.

Para construir wrappers o galerías puedes importar colecciones más precisas:

```js
import {
  QUICKIT_ACCENT_COLORS,
  QUICKIT_NEUTRAL_COLORS,
  QUICKIT_STATUS_COLORS,
} from "quickit-ui";
```

## Providers

Usa `QuickitProvider` si solo quieres fijar la política visual global.

```jsx
import { QuickitProvider } from "quickit-ui";

export function AppProviders({ children }) {
  return (
    <QuickitProvider
      theme="light"
      lang="es"
      focusRing
      ripple
      pressEffect="transform"
    >
      {children}
    </QuickitProvider>
  );
}
```

Usa `QuickitThemeProvider` si quieres tema persistente con `light`, `dark` y `system`.

```jsx
import { QuickitThemeProvider } from "quickit-ui";

export function AppProviders({ children }) {
  return (
    <QuickitThemeProvider defaultTheme="system" lang="es">
      {children}
    </QuickitThemeProvider>
  );
}
```

> **i18n**: Ambos providers aceptan `lang="es"` | `"en"`. Los textos internos (ARIA labels, placeholders, mensajes de error) se traducen automáticamente. Puedes importar los objetos completos con `import { TXT_ES, TXT_EN } from "quickit-ui"`.

Ambos providers comparten estas props de configuración:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `theme` | `string` (`"light"` \| `"dark"`) | `"light"` en `QuickitProvider` | Tema efectivo usado por los componentes. |
| `defaultTheme` | `"light"` \| `"dark"` \| `"system"` | `"system"` en `QuickitThemeProvider` | Preferencia inicial persistida. |
| `lang` | `"es"` \| `"en"` | `"es"` | Idioma de los textos internos. |
| `focusRing` | `boolean` \| `{ enabled?, disabledComponents? }` | `true` | Anillos de foco globales. |
| `ripple` | `boolean` \| `{ enabled?, disabledComponents? }` | `true` | Habilita la política de ripple. |
| `pressEffect` | `"none"` \| `"transform"` \| `"ripple"` | `"transform"` | Feedback de presión global. |
| `radius` | `"sharp"` \| `"xs"` \| `"sm"` \| `"md"` \| `"lg"` \| `"xl"` \| `"2xl"` \| CSS length | `"sm"` | Radio base propagado como `--qk-radius`. |
| `customScrollbar` | `boolean` | `true` | Scrollbar personalizado global. |
| `storageKey` | `string` | `"quickit-ui-theme"` | Clave de `localStorage` (solo `QuickitThemeProvider`). |

### Ripple global

`ripple` está habilitado por defecto, pero el efecto visual solo se dibuja cuando la política global de `pressEffect` está en `"ripple"`. Para verlo, configura ambas cosas:

```jsx
import { QuickitThemeProvider } from "quickit-ui";

export function AppProviders({ children }) {
  return (
    <QuickitThemeProvider
      defaultTheme="system"
      ripple={true}
      pressEffect="ripple"
    >
      {children}
    </QuickitThemeProvider>
  );
}
```

También puedes activarlo globalmente y excluir componentes concretos:

```jsx
<QuickitThemeProvider
  defaultTheme="system"
  pressEffect="ripple"
  ripple={{ enabled: true, disabledComponents: ["link"] }}
>
  <App />
</QuickitThemeProvider>
```

Notas:

- El ripple global aplica a `Button` y `Link` (tanto en apariencia de texto como de botón).
- `ripple` está activo por defecto, pero el efecto solo se dibuja cuando la política global es `pressEffect="ripple"`.
- Si usas `ripple={true}` pero dejas `pressEffect="transform"` o `"none"`, no verás ripple.
- `QuickitProvider` y `QuickitThemeProvider` aceptan la misma configuración de `ripple`, `focusRing`, `pressEffect`, `radius` y `customScrollbar`.

## Uso básico

```jsx
import "quickit-ui/styles.css";
import { Button, FormControl, Input, Label, QuickitThemeProvider } from "quickit-ui";

export default function App() {
  return (
    <QuickitThemeProvider defaultTheme="system">
      <div className="mx-auto flex max-w-md flex-col gap-4 p-8">
        <FormControl required>
          <Label>Correo</Label>
          <Input type="email" placeholder="equipo@quickit.dev" />
          <FormControl.Description>
            Usa tu correo principal.
          </FormControl.Description>
        </FormControl>

        <Button color="primary">Empezar</Button>
      </div>
    </QuickitThemeProvider>
  );
}
```

## Qué incluye

- Acciones: `Button`, `ButtonGroup` (+ `ButtonGroupDivider`), `Link`, `Badge`
- Formularios: `FormControl`, `Label`, `Input`, `InputGroup`, `Textarea`, `Select`, `DatePicker`, `TimePicker`, `Checkbox`, `Radio`, `Switch`, `Range`
- Navegación: `Tabs`, `Accordion`, `Breadcrumb`, `Pagination`, `Stepper`
- Overlays: `Modal`, `Drawer`, `Popover`, `Tooltip`, `Dropdown`, `Toaster`
- Datos y feedback: `DataTable`, `Alert`, `EmptyState`, `Skeleton`, `Progress`
- Identidad: `Avatar`, `AvatarGroup`, `AvatarPresence`, `UserChip`, `Initials`
- Layout: `Card`, `Container`, `Divider`
- Lógica declarativa: `Show`, `For`, `RenderSwitch`, `Match`, `Default`
- Hooks: `useBreakpoint`, `useMediaQuery`, `useFloatingLayer`, `useQuickitTheme`, `useQuickitThemeController`, `useQuickitLang`, `useTXT`, `useQuickitFocusRing`, `useQuickitFocusRingConfig`, `useQuickitRipple`, `useQuickitRippleConfig`, `useQuickitPressEffect`, `useQuickitRadius`, `useQuickitCustomScrollbar`, `useFormControl`, `useTabs`, `useDropdown`, `useModal`
- Utilidades y tokens: `cn`, `getControlRadius`, `getCheckboxRadius`, `getAvatarRadius`, `getInitials`, `lockAppScroll`, `unlockAppScroll`, `useMergeRefs`, `resolveQuickitToken`, `isQuickitTokenValue`, `resolveQuickitThemeMode`, `normalizeQuickitFocusRingConfig`, `normalizeQuickitRippleConfig`, `normalizeQuickitPressEffect`, `normalizeQuickitRadius`, `normalizeQuickitCustomScrollbar`, y las colecciones `QUICKIT_*`

Los detalles de cada prop están en el [manual](./Quicki-UI-manual.md), en la [documentación por componente](./docs/components/README.md) y en la documentación del sitio.

## Notas de integración

- `Range`: en modo `range`, `name` serializa el valor inicial y `endName` el valor final. Por defecto `endName` será `${name}End`.
- `Switch`: `onCheckedChange` recibe `(checked, event)`, alineado con `Checkbox` y `Radio`; el segundo argumento puede ignorarse si no lo necesitas.
- `TimePicker`: usa controles de incremento/decremento de hora y minuto, con el atajo «Ahora»; ya no emplea listas desplegables.

## Novedades de 1.9.0

- `ButtonGroupDivider` se exporta directamente desde `quickit-ui`, además de seguir disponible como `ButtonGroup.Divider`.
- `Card` y `Stepper` aceptan `color`; `Progress` acepta `valueText`; `Alert` permite personalizar el botón de cierre con `dismissButtonProps` y `dismissLabel`.
- `TimePicker` añade `dialogLabel`, `cancelLabel` y `applyLabel`, junto con controles incrementales y el atajo «Ahora».
- Mejoras de accesibilidad en `Stepper`, `DatePicker`, `Range` y en la sincronización de etiquetas, descripciones y mensajes de los controles de formulario.
- Varios textos accesibles de formularios se localizan automáticamente según `lang`.

Consulta el [CHANGELOG](./CHANGELOG.md) para el detalle completo.

## Novedades de 1.9.1

- Mejora la visibilidad y el contraste de estados de Button, Badge, controles de selección, Progress, Range y Tabs en temas claro y oscuro.
- Añade una galería de contraste y documentación detallada por componente.
- Refuerza las pruebas automáticas de accesibilidad y actualiza dependencias de desarrollo vulnerables.

## Documentación

- Sitio: [https://quickit-ui.vercel.app](https://quickit-ui.vercel.app)
- Manual completo: [Quicki-UI-manual.md](./Quicki-UI-manual.md)
- Documentación por componente: [docs/components/README.md](./docs/components/README.md)
- Guía de integración para agentes: [docs/agent-integration.md](./docs/agent-integration.md)
- Docs locales:

```bash
npm install
npm run dev
```

Rutas útiles:

- `/docs`
- `/docs/components`
- `/docs/hooks`

Build de documentación:

```bash
npm run build:docs
```

## Validación del paquete

La CI ejecuta `lint → test → build`. Para validar el paquete completo en local, sigue el mismo orden lógico y termina con la verificación del tarball:

```bash
npm run lint
npm test
npm run test:types
npm run build
npm run pack:check
```

`npm run pack:check` reconstruye `dist`, crea un tarball temporal, revisa su contenido y lo instala en un proyecto consumidor temporal. Después verifica imports ESM/CJS, declaraciones TypeScript y `quickit-ui/styles.css`.

## Migración y cambios

- Changelog: [CHANGELOG.md](./CHANGELOG.md)
- Guía de migración: [docs/migration.md](./docs/migration.md)
- Documentación por componente: [docs/components/README.md](./docs/components/README.md)
- Integración con agentes: [docs/agent-integration.md](./docs/agent-integration.md)

Versión actual: `1.9.1`

## Requisitos para consumidores

- React `^18.2.0 || ^19.0.0`
- React DOM `^18.2.0 || ^19.0.0`
- Node.js `>=18`
- Tailwind CSS 4 **solo si tu aplicación ya lo usa** (no es obligatorio para consumir Quickit)

El paquete publica ESM (`dist/quickit-ui.js`), CJS (`dist/quickit-ui.cjs`), tipos (`dist/quickit-ui.d.ts`) y los estilos compilados (`dist/styles.css`). El requisito de Node para consumir el paquete se mantiene en `>=18`; para desarrollar Quickit UI, Vite 8 requiere Node.js `^20.19.0 || >=22.12.0` y la CI valida Node 20.19, 22.12 y 24.

## Licencia

MIT © [Darel Masis](https://github.com/darelmasis)
