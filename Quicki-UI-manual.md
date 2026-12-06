# Quickit UI Manual Completo

Version documentada: `1.9.1`

Este manual resume la libreria instalable `quickit-ui` y su sistema de documentacion. Esta pensado para que una persona o un agente pueda entender Quickit UI sin leer todo el repositorio.

## 1. Que Es Quickit UI

Quickit UI es una libreria de componentes para React enfocada en interfaces de producto. Incluye componentes visuales, primitives compuestos, hooks, tokens, utilidades de tema, utilidades logicas y estilos empaquetados.

El proyecto contiene dos partes:

| Area | Ruta | Proposito |
| --- | --- | --- |
| Libreria instalable | `src/lib` | Codigo publicado como paquete npm `quickit-ui`. |
| Website/documentacion | `src/website` | Sitio que consume la libreria y documenta ejemplos, props, tokens y migraciones. |

La libreria publica:

| Contrato | Valor |
| --- | --- |
| Paquete | `quickit-ui` |
| Version actual | `1.9.1` |
| Modulo | ESM (`dist/quickit-ui.js`) + CJS (`dist/quickit-ui.cjs`) |
| React peer dependency | `^18.2.0 || ^19.0.0` |
| React DOM peer dependency | `^18.2.0 || ^19.0.0` |
| CSS publico | `quickit-ui/styles.css` |
| Tipos | `dist/quickit-ui.d.ts` |
| CSS distribuido | `dist/styles.css` |
| Build | ESM + CJS; React es peer dependency. |

### Novedades De 1.9.0

| Cambio | Detalle |
| --- | --- |
| `ButtonGroupDivider` | Nuevo export nombrado; `ButtonGroup.Divider` se mantiene. |
| `Card` y `Stepper` | Aceptan prop `color` (`QuickitSemanticColor`). |
| `Progress` | Nueva prop `valueText` para el texto accesible del valor. |
| `Alert` | Nuevas props `dismissButtonProps` y `dismissLabel` para personalizar el cierre. |
| `TimePicker` | Controles de incremento/decremento (sin listas), atajo «Ahora» y etiquetas `dialogLabel`, `cancelLabel`, `applyLabel`. |
| Accesibilidad | `Stepper` anuncia nombre/posición/estado; `DatePicker` y `Range` mejoran interacción y foco; `FormControl` sincroniza etiqueta, descripción y mensaje. |
| i18n | Más textos accesibles de formularios se localizan según `lang`. |

### Novedades De 1.9.1

| Cambio | Detalle |
| --- | --- |
| Contraste | Mejora la visibilidad de estados de controles en temas claro y oscuro. |
| Documentación | Se añade una galería de contraste y guías de integración por componente. |
| Calidad | Se amplían las pruebas de accesibilidad y se actualizan dependencias de desarrollo vulnerables. |

## 2. Instalacion

Instala el paquete:

```bash
npm install quickit-ui
```

Importa los estilos una sola vez en el entry de tu aplicacion:

```jsx
import "quickit-ui/styles.css";
```

Despues importa componentes desde el entry principal:

```jsx
import { Button, Input, QuickitThemeProvider } from "quickit-ui";

export function App() {
  return (
    <QuickitThemeProvider defaultTheme="system">
      <Button color="primary">Guardar</Button>
      <Input placeholder="Correo" />
    </QuickitThemeProvider>
  );
}
```

## 3. Contrato De Estilos

El contrato oficial de estilos es:

```jsx
import "quickit-ui/styles.css";
```

Ese archivo debe bastar para cargar:

| Incluye | Detalle |
| --- | --- |
| Colores de acento | `primary` (blue), `secondary` (purple), `success` (green), `danger` (red), `warning` (amber), `info` (cyan). |
| Utilidades Tailwind usadas por componentes | El CSS publicado ya viene compilado. |
| Variantes dark | Quickit usa selector por clase `.dark`. |
| Estilos auxiliares | Ripple, autofill, toasts, accordion y estilos internos. |

Quickit usa Tailwind CSS 4 en su build, pero el consumidor no necesita compilar el CSS fuente de la libreria. El consumidor solo necesita importar `quickit-ui/styles.css`.

Si tu app tambien usa Tailwind CSS 4:

```css
@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

Orden recomendado:

| Orden | Motivo |
| --- | --- |
| `quickit-ui/styles.css` primero | Carga el contrato base de Quickit: tokens, utilidades compiladas y estilos auxiliares. |
| `tailwindcss` despues | Permite que las utilidades y tokens de tu app queden al final de la cascada. |
| `@theme` al final | Hace que tus tokens ganen sobre los defaults de Quickit. |

Evita documentar como patron base `@import "tailwindcss";` antes de `@import "quickit-ui/styles.css";` en el mismo archivo global, porque Quickit puede quedar despues en la cascada y reintroducir defaults que la app queria sobrescribir.

`@custom-variant dark` solo es necesario para que tus propias clases `dark:*` usen la misma estrategia por clase que Quickit. Los componentes de Quickit ya salen compilados.

## 4. Tema

Quickit maneja dos conceptos:

| Concepto | Descripcion |
| --- | --- |
| Tema efectivo | `light` o `dark`, usado por los componentes para resolver clases. |
| Preferencia de tema | `light`, `dark` o `system`, usada por `QuickitThemeProvider`. |

### QuickitProvider

Usa `QuickitProvider` cuando quieres fijar una politica visual global simple:

```jsx
import { QuickitProvider } from "quickit-ui";

export function Providers({ children }) {
  return (
    <QuickitProvider theme="light" focusRing ripple pressEffect="transform">
      {children}
    </QuickitProvider>
  );
}
```

Props principales:

| Prop | Tipo | Uso |
| --- | --- | --- |
| `theme` | `"light" | "dark"` | Tema efectivo para la UI. Default `"light"`. |
| `lang` | `"es" | "en"` | Idioma para textos internos (ARIA, placeholders, mensajes). Default `"es"`. |
| `focusRing` | `boolean | object` | Activa o desactiva anillos de enfoque globales. Default `true`. |
| `ripple` | `boolean | object` | Activa o desactiva ripple para componentes soportados. Default `true`. |
| `pressEffect` | `"none" | "transform" | "ripple"` | Define el efecto de presion global. Default `"transform"`. |
| `radius` | `"sharp" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl"` o CSS length | Radio base que se propaga como `--qk-radius`. Default `"sm"`. |
| `customScrollbar` | `boolean` | Activa el scrollbar personalizado global. Default `true`. |

> Los textos internos se resuelven desde `QuickitLangContext`. Puedes importar los objetos completos: `import { TXT_ES, TXT_EN } from "quickit-ui"`.

### QuickitThemeProvider

Usa `QuickitThemeProvider` si quieres persistencia y soporte de `system`:

```jsx
import { QuickitThemeProvider } from "quickit-ui";

export function Providers({ children }) {
  return (
    <QuickitThemeProvider defaultTheme="system" storageKey="quickit-ui-theme" lang="es">
      {children}
    </QuickitThemeProvider>
  );
}
```

Este provider:

| Responsabilidad | Detalle |
| --- | --- |
| Persistencia | Guarda la preferencia en `localStorage`. |
| `system` | Lee `prefers-color-scheme`. |
| Clase `.dark` | Aplica o quita `.dark` en `document.documentElement`. |
| Hooks | Alimenta `useQuickitTheme` y `useQuickitThemeController`. |
| i18n | Propaga `lang` via `QuickitLangContext` para textos internos. |
| Politicas | Comparte `focusRing`, `ripple`, `pressEffect`, `radius` y `customScrollbar` con `QuickitProvider`. |
| `storageKey` | Clave de persistencia configurable. Default `"quickit-ui-theme"`. |

### Evitar FOUC En Tema Oscuro

Para evitar parpadeo entre light/dark antes de hidratar React, coloca un script sincronico en el `<head>`:

```html
<script>
  (function () {
    try {
      var theme = localStorage.getItem("quickit-ui-theme");
      var systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (theme === "dark" || ((!theme || theme === "system") && systemDark)) {
        document.documentElement.classList.add("dark");
      }
    } catch (_) {}
  })();
</script>
```

## 5. Comportamiento Global

Quickit tiene politicas visuales globales para interacciones.

### Focus Ring

El focus ring controla los anillos visibles en foco de teclado.

```jsx
<QuickitThemeProvider
  defaultTheme="system"
  focusRing={{ enabled: true, disabledComponents: ["input"] }}
>
  <App />
</QuickitThemeProvider>
```

Hooks relacionados:

| Hook | Uso |
| --- | --- |
| `useQuickitFocusRing(component?)` | Devuelve si el componente debe mostrar focus ring. |
| `useQuickitFocusRingConfig()` | Devuelve la configuracion global normalizada. |

### Press Effect

`pressEffect` define el feedback fisico de click/tap:

| Valor | Resultado |
| --- | --- |
| `none` | Sin feedback fisico global. |
| `transform` | Ligero movimiento/escala en controles compatibles. |
| `ripple` | Onda visual en componentes compatibles. |

### Ripple Global

Para activar ripple globalmente debes activar `pressEffect="ripple"`:

```jsx
<QuickitThemeProvider
  defaultTheme="system"
  ripple
  pressEffect="ripple"
>
  <App />
</QuickitThemeProvider>
```

Importante:

| Caso | Resultado |
| --- | --- |
| `ripple={true}` + `pressEffect="transform"` | No se ve ripple. |
| `ripple={true}` + `pressEffect="none"` | No se ve ripple. |
| `ripple={true}` + `pressEffect="ripple"` | Se ve ripple en componentes soportados. |
| `ripple={{ disabledComponents: ["link"] }}` | Desactiva ripple para componentes concretos. |

Componentes con ripple integrado: `Button` y `Link` (apariencia de texto y de boton). El valor por defecto de `ripple` es `true`, pero el efecto solo se pinta si `pressEffect` resuelve a `"ripple"`.

## 6. Tokens

Quickit exporta tokens para que wrappers, galerias y apps consumidoras usen la misma taxonomia que la libreria.

### Colores Compatibles

La union para props `color` se llama `QuickitSemanticColor`.

```js
import { QUICKIT_SEMANTIC_COLORS } from "quickit-ui";
```

Valores:

```txt
neutral, primary, secondary, success, danger, warning, info, light, dark
```

Conceptualmente, la taxonomia actual separa:

| Coleccion | Export | Valores | Uso |
| --- | --- | --- | --- |
| Acentos de producto | `QUICKIT_ACCENT_COLORS` | `neutral`, `primary`, `secondary`, `success`, `danger`, `warning`, `info` | Gama cromatica completa para componentes compactos como `Badge`. |
| Estados | `QUICKIT_STATUS_COLORS` | `success`, `danger`, `warning`, `info` | Feedback semantico. |
| Neutrales | `QUICKIT_NEUTRAL_COLORS` | `neutral`, `light`, `dark` | Superficies y jerarquia visual. |
| Compatibilidad | `QUICKIT_SEMANTIC_COLORS` | `neutral`, `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light`, `dark` | Props publicas `color`. |

### Colores de acento

Los colores `primary` y `secondary` se mapean directamente a colores nativos de Tailwind:

| Semantico | Color Tailwind |
| --- | --- |
| `primary` | blue |
| `secondary` | purple |
| `success` | green |
| `danger` | red |
| `warning` | amber |
| `info` | cyan |

Para personalizar, sobrescribe el color Tailwind subyacente en `@theme`:

```css
@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-blue-600: oklch(0.5 0.2 250);
  --color-purple-500: oklch(0.55 0.18 290);
}
```

### Tamanos, Variantes Y Shapes

Exports:

| Export | Valores |
| --- | --- |
| `QUICKIT_CONTROL_SIZES` | `xs`, `sm`, `md`, `lg`, `xl`, `2xl` |
| `QUICKIT_COMPACT_CONTROL_SIZES` | `sm`, `md` |
| `QUICKIT_BUTTON_VARIANTS` | `solid`, `outline`, `soft`, `ghost` |
| `QUICKIT_BUTTON_SHAPES` | `default`, `square`, `circle`, `pill` |
| `QUICKIT_AVATAR_SHAPES` | `circle`, `rounded`, `square` |
| `QUICKIT_AVATAR_SIZES` | `sm`, `md`, `lg`, `xl`, `2xl` |
| `QUICKIT_LINK_TEXT_VARIANTS` | `default`, `muted`, `subtle` |
| `QUICKIT_LINK_UNDERLINES` | `always`, `hover`, `none` |
| `QUICKIT_TAB_SIZES` | `xs`, `sm`, `md`, `lg`, `xl`, `2xl` |
| `QUICKIT_BREAKPOINTS` | `sm:640`, `md:768`, `lg:1024`, `xl:1280`, `2xl:1536` |
| `QUICKIT_PRESS_EFFECTS` | `none`, `transform`, `ripple` |
| `QUICKIT_FOCUS_RING_COMPONENTS` | `button`, `link`, `input`, `textarea`, `select`, `checkbox`, `radio`, `switch`, `tabs`, `accordion`, `dropdown`, `modal`, `drawer` |
| `QUICKIT_RIPPLE_COMPONENTS` | `button`, `link` |
| `QUICKIT_CONTROL_RADIUS_TOKENS` | Mapa tamano → clase de radio para controles. |
| `QUICKIT_AVATAR_RADIUS_TOKENS` | Mapa tamano/forma → clase de radio para avatares. |
| `QUICKIT_EASE_DEFAULT` | `cubic-bezier(0.22, 1, 0.36, 1)` |

### Helpers De Tokens

```js
import {
  isQuickitTokenValue,
  resolveQuickitToken,
  QUICKIT_SEMANTIC_COLORS,
} from "quickit-ui";

const color = resolveQuickitToken(
  QUICKIT_SEMANTIC_COLORS,
  userColor,
  "neutral",
);
```

| Helper | Uso |
| --- | --- |
| `isQuickitTokenValue(collection, value)` | Verifica si `value` pertenece a una coleccion. |
| `resolveQuickitToken(collection, value, fallback)` | Devuelve `value` si es valido; si no, `fallback`. |
| `normalizeQuickitFocusRingConfig(value)` | Normaliza `focusRing` a `{ enabled, disabledComponents }`. |
| `normalizeQuickitRippleConfig(value)` | Normaliza `ripple` a `{ enabled, disabledComponents }`. |
| `normalizeQuickitPressEffect(value)` | Normaliza `pressEffect`; valores desconocidos caen en `"transform"`. |
| `normalizeQuickitRadius(value)` | Normaliza la escala de radio o devuelve el CSS length recibido. |
| `normalizeQuickitCustomScrollbar(value)` | Normaliza el flag de scrollbar personalizado. |

## 7. Utilidades Publicas

| Utilidad | Uso |
| --- | --- |
| `cn(...classes)` | Combina clases con `clsx` y `tailwind-merge`. |
| `getControlRadius(size)` | Devuelve radio visual para controles (`xs` a `2xl`). |
| `getCheckboxRadius(size)` | Devuelve radio visual para checkbox/radio. |
| `getAvatarRadius(shape, size)` | Devuelve radio visual para avatares. |
| `getInitials(name)` | Genera iniciales a partir de un nombre. |
| `lockAppScroll()` | Bloquea scroll del documento para overlays custom. |
| `unlockAppScroll()` | Libera scroll bloqueado. |
| `useMergeRefs(...refs)` | Une refs internas y externas en un componente. |
| `resolveQuickitThemeMode(value)` | Normaliza tema efectivo a `light` o `dark`. |

Ejemplo:

```jsx
import { cn, getControlRadius } from "quickit-ui";

export function CardButton({ active }) {
  return (
    <button
      className={cn(
        "border p-4 transition-colors",
        getControlRadius("lg"),
        active ? "border-blue-500 bg-blue-50" : "border-neutral-200",
      )}
    >
      Accion
    </button>
  );
}
```

## 8. Hooks

### Hooks De Tema

| Hook | Retorno/Uso |
| --- | --- |
| `useQuickitTheme()` | Lee el tema efectivo `light` o `dark`. |
| `useQuickitThemeController()` | Lee/cambia `theme`, `resolvedTheme`, `systemTheme`, `setTheme`, `toggleTheme`. |
| `useQuickitLang()` | Lee el idioma actual (`"es"` \| `"en"`). |
| `useTXT()` | Devuelve el objeto de textos traducidos según el `lang` actual. |

```jsx
import { Button, useQuickitThemeController } from "quickit-ui";

export function ThemeToggle() {
  const { theme, resolvedTheme, toggleTheme } = useQuickitThemeController();

  return (
    <Button onClick={toggleTheme}>
      {theme} / {resolvedTheme}
    </Button>
  );
}
```

### Hooks Responsive

| Hook | Uso |
| --- | --- |
| `useBreakpoint(options?)` | Devuelve breakpoint actual, width, flags y ready. |
| `useMediaQuery(query, options?)` | Evalua una media query. |

`useBreakpoint` devuelve:

| Campo | Tipo |
| --- | --- |
| `breakpoint` | `xs | sm | md | lg | xl | 2xl` |
| `width` | `number | null` |
| `height` | `number | null` |
| `breakpoints` | Mapa de cortes usado en la medicion. |
| `isMobile` | `boolean` |
| `isTablet` | `boolean` |
| `isDesktop` | `boolean` |
| `ready` | `boolean` |

### Hooks De Formulario Y Componentes

| Hook | Uso |
| --- | --- |
| `useFormControl()` | Lee contexto de `FormControl`: ids, invalid, disabled, required. |
| `useTabs()` | Lee contexto de `Tabs` dentro de subcomponentes custom. |
| `useDropdown()` | Lee contexto de `Dropdown` para items/triggers personalizados. |
| `useModal()` | Permite cerrar un modal desde descendientes profundos. |
| `useFloatingLayer(options?)` | Wrapper avanzado sobre Floating UI para posicionamiento. |

### Hooks De Comportamiento

| Hook | Uso |
| --- | --- |
| `useQuickitFocusRing(component?)` | Consulta si focus ring aplica a un componente. |
| `useQuickitFocusRingConfig()` | Devuelve configuracion global de focus ring. |
| `useQuickitPressEffect()` | Devuelve `none`, `transform` o `ripple`. |
| `useQuickitRipple(component?)` | Consulta si ripple aplica a un componente. |
| `useQuickitRippleConfig()` | Devuelve configuracion global de ripple. |
| `useQuickitRadius()` | Devuelve el radio base resuelto (util para portales). |
| `useQuickitCustomScrollbar()` | Devuelve si el scrollbar personalizado esta activo. |
| `useQuickitControlState(component, props?)` | Centraliza la resolucion de tema, foco, ripple y press effect para componentes custom. |

## 9. Convenciones De API

Quickit intenta mantener una API consistente:

| Convencion | Uso |
| --- | --- |
| `variant` | Tratamiento visual: `solid`, `outline`, `ghost`, `soft`, etc. |
| `color` | Paleta compatible: `QuickitSemanticColor` o `"default"` en algunos overlays. |
| `size` | Escala visual. |
| `shape` | Geometria: `default`, `square`, `circle`, `pill`. |
| `disabled` | Desactiva interaccion. |
| `invalid` | Estado de error en formularios. |
| `required` | Estado requerido en formularios. |
| `value` / `defaultValue` | Controlado/no controlado. |
| `onValueChange` | Callback semantico de valor. |
| `onChange` | Evento estilo DOM o evento nativo segun componente. |
| `className` | Clases del nodo principal. |
| `containerClassName` | Clases del wrapper externo cuando existe. |
| `labelClassName` | Clases del label cuando el componente lo renderiza. |
| `usePortal` | Renderiza overlays/listas fuera del arbol local. |

## 10. Acciones

### Button

Componente base para acciones, triggers, CTA e icon buttons.

Import:

```jsx
import { Button } from "quickit-ui";
```

Uso:

```jsx
<Button size="lg">
  Guardar cambios
</Button>

<Button shape="circle" aria-label="Cerrar">
  X
</Button>
```

Props relevantes:

| Prop | Tipo | Default | Descripcion |
| --- | --- | --- | --- |
| `variant` | `solid | outline | ghost | soft` | `soft` | Tratamiento visual. Soft: borde + fondo sutil en reposo, sólido en hover. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta aplicada. |
| `size` | `sm | md | lg | xl | 2xl` | `md` | Tamanno visual. |
| `shape` | `default | square | circle | pill` | `default` | Geometria. |
| `type` | `button | submit | reset` | `button` | Tipo nativo. |
| `loading` | `boolean` | `false` | Deshabilita y muestra spinner. |
| `loadingText` | `ReactNode` | - | Texto durante loading. |
| `spinner` | `boolean` | `true` | Muestra spinner. |
| `fullWidth` | `boolean` | `false` | Ocupa ancho completo. |
| `active` | `boolean` | `false` | Fuerza estado visual activo. |
| `pressed` | `boolean` | `false` | Activa `aria-pressed`. |
| `pressEffect` | `transform | ripple` | provider | Override por instancia. |
| `ripple` | `boolean` | provider | Override por instancia. |

Notas:

| Tema | Recomendacion |
| --- | --- |
| Icon button | Si `shape="square"` o `shape="circle"` sin texto visible, usa `aria-label`, `aria-labelledby` o `title`. |
| Loading | `loading` tambien deshabilita click. |
| Ripple | Para ripple visible, la politica global debe usar `pressEffect="ripple"` o el boton debe forzarlo. |

### Link

Enlace de texto o enlace con apariencia de boton.

```jsx
import { Link } from "quickit-ui";

<Link href="/docs">Documentacion</Link>

<Link href="/docs" appearance="button" color="primary">
  Abrir docs
</Link>
```

Props relevantes:

| Prop | Tipo | Default | Descripcion |
| --- | --- | --- | --- |
| `appearance` | `text | button` | `text` | Decide si renderiza estilo enlace o boton. |
| `variant` | `default | muted | subtle` en texto; variantes de boton en button | `default` en texto | Tratamiento visual. |
| `underline` | `always | hover | none` | `hover` | Subrayado en modo texto. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `xs | sm | md | lg` o escala de boton | `md` | Tamanno. |
| `disabled` | `boolean` | `false` | Aplica `aria-disabled` y evita interaccion. |
| `target` | string | - | Si `_blank`, agrega `noopener noreferrer`. |

### ButtonGroup

Agrupa botones en un contenedor visual con esquinas y separadores coordinados.

```jsx
import { Button, ButtonGroup, ButtonGroupDivider } from "quickit-ui";

<ButtonGroup variant="outline" size="sm">
  <Button>Dia</Button>
  <Button>Semana</Button>
  <ButtonGroupDivider />
  <Button>Mes</Button>
</ButtonGroup>
```

Props:

| Prop | Tipo | Default | Descripcion |
| --- | --- | --- | --- |
| `variant` | `solid | outline | soft | ghost` | `soft` | Variante aplicada al grupo. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta base. |
| `size` | `QuickitControlSize` | - | Tamanno y radio del grupo. |
| `orientation` | `horizontal | vertical` | `horizontal` | Direccion. |
| `fullWidth` | `boolean` | `false` | Ocupa el ancho disponible. |

`1.9.0` expone `ButtonGroupDivider` como export nombrado; `ButtonGroup.Divider` sigue disponible. El divisor acepta `orientation` (`horizontal`/`vertical`) y `className`. La variante `solid` inserta divisores automaticos entre botones cuando no declaras divisores explicitos.

## 11. Formularios

### FormControl

Agrupa label, control, descripcion y mensaje. Propaga `invalid`, `disabled`, `required` e ids accesibles.

```jsx
import { FormControl, Label, Input } from "quickit-ui";

<FormControl controlId="email" required invalid>
  <Label>Correo</Label>
  <Input type="email" />
  <FormControl.Description>Usa tu correo principal.</FormControl.Description>
  <FormControl.Message>El correo es obligatorio.</FormControl.Message>
</FormControl>
```

Subcomponentes:

| Subcomponente | Uso |
| --- | --- |
| `FormControl.Description` | Texto de ayuda conectado por `aria-describedby`. |
| `FormControl.Message` | Mensaje de validacion conectado cuando `invalid`. |

Exports compatibles: `FormDescription`, `FormMessage`.

### Label

Etiqueta accesible para inputs y controles.

```jsx
<Label htmlFor="email">Correo</Label>
```

Dentro de `FormControl`, puede conectarse con el `controlId`.

### Input

Campo base para texto, email, search, password y composicion con elementos laterales.

```jsx
<Input placeholder="Buscar" type="search" clearButton />

<Input
  type="password"
  passwordToggle
  showPasswordLabel="Mostrar"
  hidePasswordLabel="Ocultar"
/>
```

Props comunes:

| Prop | Uso |
| --- | --- |
| `color` | Paleta visual del campo. |
| `size` | `sm`, `md`, `lg`, `xl`, `2xl`. |
| `shape` | Radio visual. |
| `invalid` | Estado de error. |
| `clearButton` | Boton para limpiar en campos compatibles. |
| `passwordToggle` | Muestra/oculta password. |
| `leftElement` / `rightElement` | Elementos decorativos o interactivos laterales. |
| `leftAddon` / `rightAddon` | Addons acoplados. |
| `leftAction` / `rightAction` | Acciones acopladas. |

### InputGroup

Contenedor para componer inputs, addons y acciones.

```jsx
<InputGroup attached shape="pill">
  <InputGroupAddon align="inline-start">https://</InputGroupAddon>
  <Input placeholder="quickit.dev" />
  <InputGroupAction variant="outline">Ir</InputGroupAction>
</InputGroup>
```

Subcomponentes:

| Subcomponente | Uso |
| --- | --- |
| `InputGroup` | Contenedor y contexto visual. |
| `InputGroupItem` | Item con span/layout. |
| `InputGroupAddon` | Texto o contenido auxiliar. |
| `InputGroupAction` | Boton integrado. |

### Textarea

Area de texto multilinea alineada con `Input`.

```jsx
<Textarea placeholder="Notas" minRows={4} />
```

Props:

| Prop | Uso |
| --- | --- |
| `color` | Paleta del campo. |
| `size` | `sm`, `md`, `lg`, `xl`, `2xl`. Controla tipografía y radio. |
| `shape` | Radio. |
| `minRows` | Filas iniciales cuando no pasas `rows`; no hace autosize. |
| `rows` | Atributo nativo. |
| `invalid`, `required`, `disabled` | Estados de formulario. |
| `InputGroup` | Si se usa dentro de `InputGroup`, hereda `color`, `shape` y `size` del contexto. |

### Select

Selector composable con trigger y panel flotante.

```jsx
<Select defaultValue="docs" onValueChange={(value) => console.log(value)}>
  <option value="docs">Docs</option>
  <option value="tokens">Tokens</option>
</Select>
```

Props:

| Prop | Uso |
| --- | --- |
| `value` / `defaultValue` | Valor controlado/no controlado. |
| `onValueChange(value)` | Callback semantico. |
| `onChange(event)` | Evento sintetico estilo DOM con `target.value`. |
| `name` | Hidden input para formularios. |
| `placeholder` | Contenido cuando no hay valor. |
| `maxHeight` | Altura máxima del dropdown (CSS string, ej. `"200px"`, `"30rem"`). Si no se pasa, aplica `max-h-72 sm:max-h-96`. |
| `emptyText` | Texto cuando no hay opciones. |
| `loading` | Muestra estado de carga. |
| `color`, `size`, `invalid`, `required`, `disabled` | Visual y estado. |
| `usePortal` | Renderiza lista en portal. |

### DatePicker

Selector de fecha con calendario en popover.

```jsx
<DatePicker
  name="startDate"
  defaultValue={new Date()}
  onChange={(date) => console.log(date)}
/>

<DatePicker
  selectionMode="between"
  onChange={(range) => console.log(range.from, range.to)}
/>
```

Props destacadas:

| Prop | Uso |
| --- | --- |
| `value` / `defaultValue` | Fecha o rango controlado/no controlado. |
| `selectionMode` | `single` o `between`. |
| `onChange` | Devuelve `Date` en single o `{ from, to }` en range. |
| `minDate` / `maxDate` | Limites. |
| `calendarColor` | Color del calendario/rango. |
| `dateStyle` | Formato visible: `short`, `long` (default) o `full`; usa `Intl`. |
| `name` | Serializacion del input. |
| `placeholder` | Texto visible cuando no hay valor. |

### TimePicker

Selector de hora con controles de incremento/decremento para hora y minuto, soporte 12h/24h y atajo «Ahora». Desde `1.9.0` ya no usa listas desplegables.

```jsx
<TimePicker
  defaultValue="09:30"
  minuteStep={15}
  hourCycle="24h"
  dialogLabel="Elige una hora"
  cancelLabel="Cancelar"
  applyLabel="Aplicar"
  onChange={(value) => console.log(value)}
/>
```

Props:

| Prop | Uso |
| --- | --- |
| `value` / `defaultValue` | `Date`, string o numero; se normaliza a `HH:mm`. |
| `onChange(value)` | Devuelve string `HH:mm` o `null` al limpiar. |
| `hourCycle` | `12h` (default) o `24h`; en 12h muestra acciones AM/PM. |
| `minuteStep` | Intervalo de minutos (default `5`). |
| `minTime` / `maxTime` | Ventana horaria permitida. |
| `clearButton` | Permite limpiar (default `true`). |
| `clearButtonLabel` | Label accesible del boton limpiar. |
| `dialogLabel` | Label accesible del dialogo flotante. |
| `cancelLabel` | Texto del boton cancelar. |
| `applyLabel` | Texto del boton aplicar. |
| `size` | `sm`, `md`, `lg`. |
| `color` | Paleta del campo. |
| `name` | Hidden input para formularios. |

Notas:

| Tema | Detalle |
| --- | --- |
| Confirmacion | Los cambios se confirman con «Aplicar»; «Cancelar» restaura el valor seleccionado. |
| Atajo | El boton «Ahora» aplica la hora actual redondeada a `minuteStep`. |
| Popover | La flecha del popover esta desactivada (`showArrow={false}`). |

### Checkbox

Control binario con label opcional.

```jsx
<Checkbox
  label="Acepto terminos"
  defaultChecked
  onCheckedChange={(checked, event) => console.log(checked)}
/>
```

Props:

| Prop | Uso |
| --- | --- |
| `checked` / `defaultChecked` | Controlado/no controlado. |
| `onCheckedChange(checked, event)` | Callback semantico. |
| `onChange(event)` | Evento nativo. |
| `label` | Label integrado. |
| `name`, `value` | Formularios. |
| `color`, `size`, `invalid`, `required` | Visual/estado. |

### Radio

Control de seleccion exclusiva.

```jsx
<Radio name="plan" value="pro" label="Pro" />
```

Notas:

| Tema | Detalle |
| --- | --- |
| Grupo | Usa el mismo `name` para opciones mutuamente excluyentes. |
| Callback | `onCheckedChange(checked, event)` entrega estado y evento. |
| Accesibilidad | Puede usar `label` integrado o `aria-labelledby`. |

### Switch

Toggle visual basado en `button[role="switch"]`.

```jsx
<Switch
  label="Notificaciones"
  name="notifications"
  onCheckedChange={(checked, event) => console.log(checked)}
/>
```

Notas:

| Tema | Detalle |
| --- | --- |
| Formulario | Si pasas `name`, agrega checkbox oculto para submit HTML. |
| Callback | `onCheckedChange(checked, event)` se alinea con Checkbox y Radio. |
| Accesibilidad | Usa `role="switch"` y `aria-checked`. |

### Range

Slider nativo estilizado con modo simple y modo doble.

```jsx
<Range defaultValue={40} min={0} max={100} />

<Range
  range
  name="priceMin"
  endName="priceMax"
  defaultValue={[20, 80]}
  startLabel="Precio minimo"
  endLabel="Precio maximo"
/>
```

Props:

| Prop | Uso |
| --- | --- |
| `range` | Activa dos thumbs. |
| `value` / `defaultValue` | Numero o tuple `[start, end]`. |
| `onValueChange(value)` | Devuelve numero o tuple. |
| `onChange(event)` | Evento del input interno. |
| `name` | En simple serializa valor; en doble serializa valor inicial. |
| `startName` | Nombre del hidden input inicial en modo doble. |
| `endName` | Nombre del hidden input final; por defecto `${name}End`. |
| `startLabel` / `endLabel` | Labels accesibles de thumbs en modo doble. |
| `orientation` | `horizontal` o `vertical`. |
| `allowWheel` | Permite rueda del mouse. |
| `showValueTooltip` | Muestra tooltip de valor. |
| `tooltipFormatter` | Formatea tooltip. |
| `getAriaValueText` | Texto accesible del valor. |

## 12. Navegacion

### Accordion

Secciones colapsables.

```jsx
<Accordion type="single" defaultValue="item-1">
  <Accordion.Item value="item-1">
    <Accordion.Trigger>Pregunta</Accordion.Trigger>
    <Accordion.Content>Respuesta</Accordion.Content>
  </Accordion.Item>
</Accordion>
```

Uso:

| Parte | Descripcion |
| --- | --- |
| `Accordion` | Controla modo single/multiple. |
| `Accordion.Item` | Define una seccion. |
| `Accordion.Trigger` | Boton que abre/cierra. |
| `Accordion.Content` | Panel colapsable. |

### Breadcrumb

Ruta jerarquica.

```jsx
<Breadcrumb>
  <Breadcrumb.List>
    <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
    <Breadcrumb.Item current>Productos</Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb>
```

Tambien existen primitives mas verbosos como `Breadcrumb.Link`, `Breadcrumb.Current` y `Breadcrumb.Separator`.

### Pagination

Paginacion controlada o no controlada.

```jsx
<Pagination
  count={12}
  defaultPage={1}
  onPageChange={(page) => console.log(page)}
/>
```

Props tipicas:

| Prop | Uso |
| --- | --- |
| `count` | Numero total de paginas. |
| `page` / `defaultPage` | Controlado/no controlado (default `1`). |
| `onPageChange(page)` | Cambio de pagina. |
| `siblingCount` | Paginas alrededor de la actual (default `1`; en movil se reduce a `0`). |
| `disabled` | Desactiva toda la paginacion. |
| `renderButton(config, children)` | Personaliza el render de cada boton (prop del runtime; aun no listada en `quickit-ui.d.ts`). |
| `color` | Paleta. |

### Tabs

Navegacion por paneles con teclado.

```jsx
<Tabs defaultValue="overview">
  <Tabs.List>
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">Resumen</Tabs.Content>
  <Tabs.Content value="settings">Ajustes</Tabs.Content>
</Tabs>
```

Props:

| Prop | Uso |
| --- | --- |
| `value` / `defaultValue` | Tab activo controlado/no controlado. |
| `onValueChange(value)` | Callback. |
| `orientation` | `horizontal` o `vertical`. |
| `activationMode` | `automatic` o `manual`. |
| `size` | `xs`, `sm`, `md`, `lg`, `xl`, `2xl`. |
| `color` | Color del tab activo. |

### Stepper

Pasos numerados para flujos guiados.

```jsx
<Stepper
  activeStep={1}
  steps={[
    { title: "Cuenta", description: "Datos basicos" },
    { title: "Pago", description: "Metodo de pago" },
  ]}
/>
```

Props:

| Prop | Uso |
| --- | --- |
| `steps` | Lista de pasos (`title`, `description`, `clickable`, `id`). |
| `activeStep` | Paso activo (0-based). |
| `color` | Paleta de los indicadores y lineas (default `neutral`). |
| `onStepChange(index)` | Habilita navegacion por click. |
| `orientation` | `horizontal` o `vertical`. |

Accesibilidad: cada paso anuncia su nombre, posicion y estado (completado, actual o pendiente) mediante texto solo para lectores de pantalla; el paso actual usa `aria-current="step"`. Los pasos solo son clicables si pasas `onStepChange` y el paso no tiene `clickable: false`.

## 13. Overlays

### Modal

Dialogo modal con overlay, trigger, contenido y acciones.

```jsx
<Modal>
  <Modal.Trigger asChild>
    <Button>Abrir</Button>
  </Modal.Trigger>
  <Modal.Content>
    <Modal.Header>
      <Modal.Title>Confirmar</Modal.Title>
    </Modal.Header>
    <Modal.Body>Esta accion no se puede deshacer.</Modal.Body>
    <Modal.Actions>
      <Modal.Action variant="outline">Cancelar</Modal.Action>
      <Modal.Action color="danger">Eliminar</Modal.Action>
    </Modal.Actions>
  </Modal.Content>
</Modal>
```

Props comunes:

| Prop | Uso |
| --- | --- |
| `open` / `defaultOpen` | Controlado/no controlado. |
| `onOpenChange(open)` | Callback. |
| `closeOnEscape` | Cierra con Escape. |
| `outsideClick` | Cierra al click fuera. |
| `showCloseButton` | Muestra boton cerrar. |

### Drawer

Panel lateral o inferior con overlay y acciones.

```jsx
<Drawer placement="right">
  <Drawer.Trigger asChild>
    <Button>Abrir panel</Button>
  </Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Filtros</Drawer.Title>
    </Drawer.Header>
    <Drawer.Body>Contenido</Drawer.Body>
  </Drawer.Content>
</Drawer>
```

Props similares a `Modal`, con `placement` para lado.

### Dropdown

Menu flotante composable.

```jsx
<Dropdown>
  <Dropdown.Trigger asChild>
    <Button variant="outline">Opciones</Button>
  </Dropdown.Trigger>
  <Dropdown.Content>
    <Dropdown.Item onSelect={() => {}}>Editar</Dropdown.Item>
    <Dropdown.Separator />
    <Dropdown.Item variant="danger">Eliminar</Dropdown.Item>
  </Dropdown.Content>
</Dropdown>
```

Subcomponentes:

| Subcomponente | Uso |
| --- | --- |
| `Dropdown.Trigger` | Trigger del menu. |
| `Dropdown.Content` | Panel flotante. |
| `Dropdown.Item` | Accion, link o item custom. |
| `Dropdown.Separator` | Separador visual. |

### Popover

Capa contextual para contenido informativo o interactivo.

```jsx
<Popover
  trigger="click"
  interactive
  content={<Button size="sm">Accion</Button>}
>
  <Button variant="outline">Abrir</Button>
</Popover>
```

Props:

| Prop | Uso |
| --- | --- |
| `content` | Contenido del popover. |
| `trigger` | `hover`, `click` o `manual`. |
| `open` / `onOpenChange` | Controlado. |
| `interactive` | Activa semantica/foco para contenido accionable. |
| `placement` | Posicion preferida. |
| `offset` | Separacion. |
| `showArrow` | Flecha. |
| `arrowPosition` | `left`, `center` o `right` para la flecha (`1.8.1+`). |
| `autoCloseMs` | Cierre automatico. |
| `color` | `"default" | QuickitSemanticColor`. |
| `usePortal` | Portal. |

### Tooltip

Ayuda breve no interactiva.

```jsx
<Tooltip content="Crear nuevo elemento">
  <Button shape="circle" aria-label="Agregar">+</Button>
</Tooltip>
```

Tooltip fuerza un patron de ayuda breve. Para contenido accionable usa `Popover`.

### Toaster

Sistema de toasts con API imperativa.

```jsx
import { Toaster, toast, dismiss } from "quickit-ui";

function App() {
  return <Toaster position="bottom-right" />;
}

toast("Guardado");
toast({ title: "Listo", kind: "success" });
toast({ title: "No se pudo guardar", kind: "error" });
dismiss();
```

Props de `Toaster`:

| Prop | Uso |
| --- | --- |
| `position` | `top-left`, `top-right`, `bottom-left`, `bottom-right`. |
| `visibleToasts` | Maximo visible en stack colapsado. |
| `gap` | Separacion. |
| `expandOnHover` | Expande/pausa al hover o foco. |
| `showCloseButton` | Boton de cierre. |
| `defaultIcon` | Icono default. |
| `icons` | Iconos por kind. |
| `toastClassName` | Clases de tarjeta. |

Kinds:

```txt
default, loading, success, error
```

No existen helpers publicos tipo `toast.success(...)` o `toast.error(...)`.
Usa `toast({ kind: "success" })`, `toast({ kind: "error" })` o `toast.promise(...)`.
Tampoco existe `kind: "info"` como icono incorporado; usa `default` con `icon` propio.

## 14. Tables

### DataTable

Tabla con columnas, ordenacion y estilos por color.

```jsx
<DataTable
  columns={[
    { key: "name", header: "Nombre", sortable: true },
    { key: "status", header: "Estado" },
  ]}
  data={[
    { id: 1, name: "Quickit", status: "Activo" },
  ]}
  rowKey={(row) => row.id}
/>
```

Columnas:

| Campo | Uso |
| --- | --- |
| `key` | Clave de datos. |
| `header` | Header visible. |
| `render(row)` | Render custom. |
| `sortable` | Activa ordenacion. |
| `headerClassName` | Clases del header. |
| `cellClassName` | Clases de celda. |

Props:

| Prop | Uso |
| --- | --- |
| `columns` | Definicion de columnas. |
| `data` | Filas. |
| `rowKey` | Key estable. |
| `caption` | Caption accesible. |
| `stickyHeader` | Header sticky. |
| `color` | Tratamiento visual. |
| `loading` | Muestra estado de carga. |
| `emptyText` | Texto cuando no hay filas. |
| `sort` / `defaultSort` | Ordenacion controlada/no controlada. |
| `onSortChange(sort)` | Callback al ordenar. |

Campos de columna adicionales: `accessor(row)` para derivar el valor y `align` (`left`, `center`, `right`).

## 15. Estado, Identidad Y Layout

### Alert

Mensaje inline con variantes y dismiss.

```jsx
<Alert
  color="warning"
  title="Espacio casi lleno"
  description="Revisa tu almacenamiento."
  dismissible
  autoDismiss={4000}
/>
```

Props:

| Prop | Uso |
| --- | --- |
| `color` | `neutral`, `info`, `success`, `danger`, `warning` (default `neutral`). |
| `variant` | `soft` (default) u `outline`. |
| `title`, `description`, `icon`, `actions` | Contenido. |
| `dismissible` | Cierre manual. |
| `dismissLabel` | Label accesible del boton de cierre. |
| `dismissButtonProps` | `Partial<ButtonProps>` para personalizar el boton de cierre. |
| `autoDismiss` | Tiempo en ms. |
| `pauseOnHover` | Pausa cierre (default `true`). |
| `open` / `defaultOpen`, `onOpenChange` | Visibilidad controlada/no controlada. |
| `onDismiss(reason)` | Cierre manual (`"manual"`) o automatico (`"auto"`). |

Los colores `danger` y `warning` usan por defecto `role="alert"` con `aria-live="assertive"`; el resto usa `role="status"` con `aria-live="polite"`. Puedes sobrescribirlo con las props `role` y `aria-live`.

### Badge

Etiqueta compacta para estado, categoria o conteo.

```jsx
<Badge color="success" variant="soft">Activo</Badge>
```

Props:

| Prop | Uso |
| --- | --- |
| `color` | `QuickitAccentColor`. |
| `variant` | `soft` (default), `solid`, `outline`. |
| `size` | Tamanno compacto: `sm`, `md`. |

> Nota de fidelidad: el changelog de `1.3.0` menciona una variante `ghost` para `Badge` y `Alert`, pero el runtime de `1.9.1` solo resuelve `soft`, `solid` y `outline` en `Badge`, y `soft`/`outline` en `Alert`. Evita `ghost` hasta que el runtime lo implemente.

### EmptyState

Estado vacio componible.

```jsx
<EmptyState>
  <EmptyState.Icon>
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" />
  </EmptyState.Icon>
  <EmptyState.Title>Sin resultados</EmptyState.Title>
  <EmptyState.Description>No hay elementos por mostrar.</EmptyState.Description>
  <EmptyState.Actions>
    <Button>Recargar</Button>
  </EmptyState.Actions>
</EmptyState>
```

Subcomponentes:

| Subcomponente | Uso |
| --- | --- |
| `EmptyState.Icon` | Icono superior. |
| `EmptyState.Title` | Titulo. |
| `EmptyState.Description` | Texto de apoyo. |
| `EmptyState.Actions` | Acciones mobile-first de ancho completo en movil. |

### Skeleton

Marcador de carga. Usa `shape` para la geometria y `animated` para la animacion.

```jsx
<Skeleton shape="line" />
<Skeleton shape="rect" className="h-24" />
<Skeleton shape="circle" className="size-10" />
<Skeleton shape="rect" animated={false} />
```

Props:

| Prop | Uso |
| --- | --- |
| `shape` | `line` (default), `rect` o `circle`. |
| `animated` | Activa `animate-pulse` (default `true`). |

El componente es decorativo (`aria-hidden="true"`); anuncia la carga desde el contenedor o con `aria-busy`.

### Progress

Indicador lineal de progreso.

```jsx
<Progress value={60} max={100} />
```

Props:

| Prop | Uso |
| --- | --- |
| `value` | Valor actual (default `0`). |
| `min` / `max` | Rango (default `0` / `100`). |
| `color` | Paleta. |
| `size` | Altura: `sm`, `md`, `lg` (default `md`). |
| `valueText` | Texto accesible del valor actual (`aria-valuetext`). |

El componente ya expone `role="progressbar"` y `aria-valuenow/min/max`; usa `valueText` cuando el numero por si solo no describa el estado (por ejemplo, «3 de 10 pasos»).

### Avatar

Sistema de identidad visual.

```jsx
<Avatar size="lg" shape="rounded">
  <Avatar.Image src="/user.jpg" alt="Elena Ruiz" />
  <Avatar.Fallback>ER</Avatar.Fallback>
  <Avatar.Presence status="online" />
</Avatar>
```

Exports relacionados:

| Export | Uso |
| --- | --- |
| `Avatar` | Componente compuesto principal. |
| `AvatarImage` | Imagen. |
| `AvatarFallback` | Fallback. |
| `AvatarPresence` | Estado online/away/busy/offline. |
| `AvatarGroup` | Agrupa avatares. |
| `Initials` | Renderiza iniciales. |
| `UserChip` | Avatar + texto descriptivo. |
| `getInitials(name)` | Utilidad para iniciales. |

Notas:

| Tema | Detalle |
| --- | --- |
| Presence | Decorativo por defecto. Si quieres anuncio en lectores de pantalla, pasa `label`. |
| Shapes | `circle`, `rounded`, `square`. |
| Sizes | `sm`, `md`, `lg`, `xl`, `2xl`. |

### Card

Contenedor componible con header, body y footer.

```jsx
import { Button, Card } from "quickit-ui";

<Card color="primary">
  <Card.Header>Resumen</Card.Header>
  <Card.Body>Contenido de la tarjeta.</Card.Body>
  <Card.Footer>
    <Button size="sm">Guardar</Button>
  </Card.Footer>
</Card>
```

Props:

| Prop | Tipo | Default | Descripcion |
| --- | --- | --- | --- |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta del contenedor. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Card.Header` | `color` | Seccion superior con borde inferior. |
| `Card.Body` | - | Contenido principal; ocupa el espacio restante. |
| `Card.Footer` | `color` | Seccion inferior con borde superior para acciones. |

`Card.Header` y `Card.Footer` aceptan su propio `color`, util para combinar un encabezado de acento con un cuerpo neutro. El radio sale de `--qk-radius-xl`, por lo que respeta `radius` del provider.

### Divider

Separador horizontal o vertical con label opcional.

```jsx
<Divider />
<Divider label="o" />
<Divider orientation="vertical" className="h-6" />
```

| Prop | Tipo | Default | Descripcion |
| --- | --- | --- | --- |
| `orientation` | `horizontal | vertical` | `horizontal` | Direccion del separador. |
| `label` | `ReactNode` | - | Texto central en orientacion horizontal. |

Expone `role="separator"` y `aria-orientation`.

### Container

Wrapper de ancho maximo y padding responsive.

```jsx
<Container size="md" padding="lg">
  <PageContent />
</Container>
```

| Prop | Tipo | Default | Descripcion |
| --- | --- | --- | --- |
| `as` | `ElementType` | `div` | Elemento raiz. |
| `size` | `sm | md | lg | xl | 2xl | full` | `lg` | Ancho maximo. |
| `padding` | `none | sm | md | lg | xl` | `md` | Padding horizontal responsive. |
| `center` | `boolean` | `true` | Aplica `mx-auto`. |

## 16. Utilidades Logicas

### Show

Render condicional.

```jsx
<Show when={user} fallback={<p>Sin usuario</p>}>
  {(currentUser) => <p>{currentUser.name}</p>}
</Show>
```

### For

Iteracion declarativa.

```jsx
<For each={items} fallback={<p>Sin items</p>}>
  {(item) => <span key={item.id}>{item.name}</span>}
</For>
```

### RenderSwitch, Match Y Default

Control declarativo de estados.

```jsx
<RenderSwitch value={status}>
  <Match when="loading">Cargando</Match>
  <Match when="success">Listo</Match>
  <Default>Estado desconocido</Default>
</RenderSwitch>
```

## 17. Arquitectura De Componentes

Quickit favorece primitives compuestos cuando el componente tiene partes internas:

| Patron | Ejemplos |
| --- | --- |
| `Component.Subcomponent` | `Tabs.List`, `Modal.Content`, `EmptyState.Title`. |
| Exports sueltos compatibles | `TabsList`, `ModalContent`, `FormMessage` cuando existen. |
| Contexto interno | `FormControl`, `Tabs`, `Dropdown`, `Modal`, `Avatar`. |
| Controlled/uncontrolled | `open/defaultOpen`, `value/defaultValue`, `checked/defaultChecked`. |

Reglas de integracion:

| Regla | Motivo |
| --- | --- |
| Usa `onValueChange` para negocio | Evita depender de eventos sinteticos cuando solo necesitas el valor. |
| Usa `onChange` para adapters | Util si una libreria espera evento tipo DOM. |
| Pasa labels accesibles en icon buttons | Evita controles sin nombre. |
| Usa `FormControl` para forms complejos | Centraliza ids, mensajes y estados. |
| Monta un solo `Toaster` | Evita duplicar stacks globales. |
| `CommandPalette` | No se exporta en la API actual; verifica los exports de la versión antes de migrar código legado. |

## 18. Accesibilidad

Quickit incorpora varias decisiones de accesibilidad:

| Area | Implementacion |
| --- | --- |
| Forms | `FormControl` conecta label, descripcion y mensaje. |
| Switch | Usa `button role="switch"` y `aria-checked`. |
| Range dual | Cada thumb tiene label accesible configurable. |
| DatePicker/TimePicker | Popovers con `role="dialog"` y labels. |
| Modal/Drawer | Manejo de foco, escape, overlay y acciones. |
| AvatarPresence | Decorativo por defecto para no anunciar ruido. |
| Button icon-only | Warning de desarrollo si falta nombre accesible. |

Buenas practicas:

| Caso | Recomendacion |
| --- | --- |
| Icon buttons | Siempre `aria-label`, `aria-labelledby` o `title`. |
| Tooltips | Mantener contenido corto y no interactivo. |
| Popovers interactivos | Usar `interactive` y trigger `click` o `manual`. |
| Formularios HTML | Revisar `name`, hidden inputs y callbacks. |
| Rango doble | Usar `startLabel`, `endLabel`, `name`, `endName`. |

## 19. Public API Resumida Por Familia

### Acciones

```js
import {
  Badge,
  Button,
  ButtonGroup,
  ButtonGroupDivider,
  Link,
} from "quickit-ui";
```

También exporta componentes compuestos como `DropdownItem`, `DropdownContent`, `TabsList`, `TabsTrigger`, `TabsContent`, `ModalContent`, `EmptyStateIcon`, `AccordionItem`, `BreadcrumbList`, `AccordionTrigger`, etc.

### Formularios

```js
import {
  FormControl,
  Label,
  Input,
  InputGroup,
  InputGroupItem,
  InputGroupAddon,
  InputGroupAction,
  Textarea,
  Select,
  DatePicker,
  TimePicker,
  Checkbox,
  Radio,
  Switch,
  Range,
} from "quickit-ui";
```

### Navegacion

```js
import {
  Accordion,
  Breadcrumb,
  Pagination,
  Tabs,
  Stepper,
} from "quickit-ui";
```

### Overlays

```js
import {
  Modal,
  Drawer,
  Dropdown,
  Popover,
  Tooltip,
  Toaster,
  toast,
  dismiss,
} from "quickit-ui";
```

### Datos, Estado E Identidad

```js
import {
  DataTable,
  Alert,
  Badge,
  EmptyState,
  Skeleton,
  Progress,
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarPresence,
  AvatarGroup,
  Initials,
  UserChip,
  getInitials,
} from "quickit-ui";
```

### Layout

```js
import { Card, Container, Divider } from "quickit-ui";
```

### Logica

```js
import {
  Show,
  For,
  RenderSwitch,
  Match,
  Default,
} from "quickit-ui";
```

### Hooks

```js
import {
  useBreakpoint,
  useMediaQuery,
  useFloatingLayer,
  useQuickitTheme,
  useQuickitThemeController,
  useQuickitFocusRing,
  useQuickitFocusRingConfig,
  useQuickitPressEffect,
  useQuickitRipple,
  useQuickitRippleConfig,
  useQuickitRadius,
  useQuickitCustomScrollbar,
  useQuickitControlState,
  useFormControl,
  useTabs,
  useDropdown,
  useModal,
  useQuickitLang,
  useTXT,
} from "quickit-ui";
```

### Tokens Y Utils

```js
import {
  QUICKIT_SEMANTIC_COLORS,
  QUICKIT_STATUS_COLORS,
  QUICKIT_ACCENT_COLORS,
  QUICKIT_NEUTRAL_COLORS,
  QUICKIT_CONTROL_SIZES,
  QUICKIT_COMPACT_CONTROL_SIZES,
  QUICKIT_BUTTON_VARIANTS,
  QUICKIT_BUTTON_SHAPES,
  QUICKIT_TAB_SIZES,
  QUICKIT_BREAKPOINTS,
  QUICKIT_PRESS_EFFECTS,
  QUICKIT_FOCUS_RING_COMPONENTS,
  QUICKIT_RIPPLE_COMPONENTS,
  QUICKIT_EASE_DEFAULT,
  cn,
  getControlRadius,
  getAvatarRadius,
  getCheckboxRadius,
  getInitials,
  lockAppScroll,
  unlockAppScroll,
  useMergeRefs,
  resolveQuickitToken,
  isQuickitTokenValue,
  normalizeQuickitFocusRingConfig,
  normalizeQuickitRippleConfig,
  normalizeQuickitPressEffect,
  normalizeQuickitRadius,
  normalizeQuickitCustomScrollbar,
  resolveQuickitThemeMode,
  TXT_ES,
  TXT_EN,
} from "quickit-ui";
```

## 20. Migración

La guía mantenida para consumidores está en [`docs/migration.md`](docs/migration.md) y el historial de releases en [`CHANGELOG.md`](CHANGELOG.md). Ambos se basan en cambios registrados, sin asignar fechas a migraciones que el changelog no documenta.

Para integración paso a paso, consulta [`docs/agent-integration.md`](docs/agent-integration.md). Para instalación y uso detallado de cada componente, consulta [`docs/components/README.md`](docs/components/README.md).

La versión actual es `1.9.1`. `CommandPalette` dejó de formar parte de la API pública desde `1.2.0`; no está disponible como export actual.

`1.9.1` conserva la compatibilidad de `1.9.0`; incluye mejoras visuales, documentación y correcciones de calidad sin cambios incompatibles. No hay cambios incompatibles registrados después de `1.2.0`; actualizar a `1.9.1` no exige modificar código existente.

## 21. Guia Para Agentes O Implementadores

Si usas este manual como contexto para un agente, empieza por [`docs/agent-integration.md`](docs/agent-integration.md) y usa [`docs/components/`](docs/components/README.md) para el detalle de cada componente.

| Tarea | Regla |
| --- | --- |
| Cambiar UI | Mantener props compatibles y no romper `QuickitSemanticColor`. |
| Documentar ejemplos | Alinear snippets con runtime real, no con API deseada. |
| Tocar estilos | Recordar que el contrato minimo es `quickit-ui/styles.css`; si la app usa Tailwind, Quickit va antes de `tailwindcss`. |
| Tocar tokens | `primary` y `secondary` son acentos reemplazables via `@theme`. Estados: `success/danger/warning/info`. |
| Tocar forms | Revisar `FormControl`, `name`, hidden inputs y `aria-describedby`. |
| Tocar overlays | Revisar foco, Escape, outside click, roles, portal y scroll lock. |
| CommandPalette | No está exportado desde `1.2.0`; no reintroducirlo como API pública. |
| Tocar tipos | Actualizar `src/lib/quickit-ui.d.ts` y `tests/types/public-api.tsx`. |
| Tocar defaults | `variant` ahora default a `"soft"`, `color` a `"neutral"` en todos los componentes. |
| Tocar variante soft | Borde + fondo sutil del color seleccionado en reposo, sólido en hover. |
| Tocar providers | Mantener `lang`, `focusRing`, `ripple`, `pressEffect`, `radius` y `customScrollbar` alineados entre `QuickitProvider` y `QuickitThemeProvider`. |
| Tocar `TimePicker` | Recordar que usa controles incrementales y confirmacion con «Aplicar»; no reintroducir listas. |
| Tocar `Progress` | Usar `valueText`, no `label`, para el texto accesible. |

Validacion minima antes de publicar (mismo orden logico que la CI, terminando con el tarball):

```bash
npm run lint
npm test
npm run test:types
npm run build
npm run pack:check
```

## 22. Limitaciones Y Deuda Tecnica Conocida

| Tema | Estado |
| --- | --- |
| Tipos manuales | `src/lib/quickit-ui.d.ts` es manual; conviene generar tipos automaticamente en una futura version. |
| Docs bundle | `build:docs` puede advertir chunk grande; conviene code splitting futuro. |
| Nombres historicos | `QuickitSemanticColor` conserva valores no estrictamente semanticos por compatibilidad. |
| Tailwind `@theme` | Es la forma recomendada con Tailwind 4; consumidores sin Tailwind deben sobreescribir variables CSS equivalentes. |
| Overlays | `Modal` y `Drawer` comparten mucha logica conceptual; podrian extraer primitives internos en el futuro. |
| Variante `ghost` | El changelog de `1.3.0` la anuncia para `Badge` y `Alert`, pero el runtime de `1.9.1` no la implementa. Documentar solo `soft`, `solid` y `outline`. |
| Tipos vs runtime | `src/lib/quickit-ui.d.ts` tambien lista `Badge.variant` sin `ghost`; conviene corregir changelog o implementacion en una proxima version. |

## 23. Resumen Mental Rapido

Quickit UI se entiende mejor asi:

| Capa | Resumen |
| --- | --- |
| Estilos | Sin Tailwind: un import `quickit-ui/styles.css`; con Tailwind: Quickit primero, Tailwind despues. |
| Tema | `QuickitThemeProvider` controla `light/dark/system` y `.dark`. |
| Comportamiento | `focusRing`, `ripple`, `pressEffect`, `radius`, `customScrollbar`. |
| Tokens | `QuickitSemanticColor` incluye acentos (`primary`, `secondary`), estados (`success`, `danger`, `warning`, `info`) y neutros (`neutral`, `light`, `dark`). |
| Defaults globales | Todos los componentes: `variant="soft"`, `color="neutral"`. |
| Forms | `FormControl` coordina accesibilidad; controles aceptan estados coherentes. |
| Overlays | Basados en primitives compuestos, portal, foco y cierre. |
| Docs | Website consume la libreria real y debe mantenerse alineado con runtime. |
| Publicacion | Build genera JS, CSS, tipos y `styles.css` empaquetado. |
