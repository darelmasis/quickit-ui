# Integrar Quickit UI con un agente

Esta guía está pensada para que un agente (o una persona nueva en el proyecto) integre `quickit-ui@1.9.1` en una aplicación consumidora sin inventar APIs.

Documentos de apoyo:

- [`Quicki-UI-manual.md`](../Quicki-UI-manual.md): referencia completa de la librería.
- [`docs/components/`](./components/README.md): instalación y uso detallado por componente.
- [`src/lib/quickit-ui.d.ts`](../src/lib/quickit-ui.d.ts): tipos públicos (fuente de verdad cuando el manual no detalle una prop).

## 1. Contexto que debe recibir el agente

| Dato | Por qué |
| --- | --- |
| `package.json` de la app | Versiones de React, Vite/Next, TypeScript y Tailwind. |
| Entry de la app | Dónde montar el provider (`main.tsx`, `layout.tsx`, `_app.tsx`...). |
| CSS global | Dónde importar `quickit-ui/styles.css` y respetar el orden con Tailwind. |
| Componentes o pantallas existentes | Para reutilizar patrones visuales y de nombres. |
| Si usa Tailwind o no | Quickit no lo exige, pero cambia el orden de los imports. |
| Objetivo concreto | “Integra el formulario de checkout”, no “usa Quickit”. |

Si el agente tiene acceso al repositorio, pídele que consulte `src/lib/quickit-ui.d.ts` antes de escribir props.

## 2. Instalación

```bash
npm install quickit-ui
```

Requisitos:

- React y React DOM `^18.2.0 || ^19.0.0`.
- Node.js `>=18` para consumir el paquete.
- Tailwind CSS 4 solo si la app ya lo usa.

## 3. Estilos

Sin Tailwind, importa la hoja compilada una sola vez en el entry:

```js
import "quickit-ui/styles.css";
```

Con Tailwind CSS 4, el orden recomendado es Quickit primero:

```css
@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

Las personalizaciones de color van después, en `@theme`:

```css
@theme {
  --color-blue-600: oklch(0.5 0.2 250);
  --color-purple-500: oklch(0.55 0.18 290);
}
```

## 4. Provider

Para una app con tema persistente (`light` / `dark` / `system`):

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

Para una política visual fija, usa `QuickitProvider`:

```jsx
import { QuickitProvider } from "quickit-ui";

<QuickitProvider theme="light" lang="es" radius="sm">
  {children}
</QuickitProvider>;
```

Props compartidas más usadas: `lang`, `focusRing`, `ripple`, `pressEffect`, `radius` y `customScrollbar`. Los valores por defecto son `lang="es"`, `focusRing`, `ripple`, `pressEffect="transform"`, `radius="sm"` y `customScrollbar`.

Para evitar FOUC en modo oscuro, añade el script de [`Quicki-UI-manual.md` §4](../Quicki-UI-manual.md#evitar-fouc-en-tema-oscuro) antes de hidratar React.

## 5. Qué componente usar

| Necesidad | Componente |
| --- | --- |
| Acción principal o secundaria | `Button` |
| Varias acciones relacionadas | `ButtonGroup` |
| Navegación | `Link` |
| Etiqueta de estado | `Badge` |
| Formularios | `FormControl` + `Label` + `Input` / `Select` / `Textarea` |
| Fecha u hora | `DatePicker` / `TimePicker` |
| Booleanos | `Checkbox`, `Radio`, `Switch` |
| Rango numérico | `Range` |
| Diálogo | `Modal` |
| Panel lateral | `Drawer` |
| Menú de acciones | `Dropdown` |
| Contenido contextual | `Popover` |
| Ayuda breve | `Tooltip` |
| Notificaciones | `Toaster` + `toast` |
| Pestañas | `Tabs` |
| Secciones colapsables | `Accordion` |
| Ruta de navegación | `Breadcrumb` |
| Paginación | `Pagination` |
| Flujo por pasos | `Stepper` |
| Tabla | `DataTable` |
| Mensaje inline | `Alert` |
| Estado vacío | `EmptyState` |
| Carga | `Skeleton`, `Progress` |
| Identidad | `Avatar`, `UserChip` |
| Contenedores | `Card`, `Container`, `Divider` |
| Render condicional/iteración | `Show`, `For`, `RenderSwitch` |

## 6. Reglas duras para el agente

1. No inventar props. Si no está en el manual o en `quickit-ui.d.ts`, no existe.
2. Respetar los defaults: `variant="soft"` y `color="neutral"` en la mayoría de componentes.
3. No usar `variant="ghost"` en `Badge` ni `Alert`: el runtime 1.9.1 no lo implementa.
4. `TimePicker` usa controles incrementales y confirmación con «Aplicar»; no listas desplegables.
5. `Skeleton` usa `shape` y `animated`, no `variant`.
6. `Progress` usa `valueText`, no `label`.
7. Los botones solo con icono necesitan `aria-label`, `aria-labelledby` o `title`.
8. Montar un solo `Toaster` por aplicación.
9. Mantener los textos, comentarios y etiquetas ARIA en español.
10. No usar `CommandPalette`: no forma parte de la API pública desde `1.2.0`.
11. No mover el foco real a las opciones de listas: `Dropdown` y `Tabs` usan foco virtual.
12. Si se toca el CSS, mantener `quickit-ui/styles.css` antes de `tailwindcss`.

## 7. Validación

En el repositorio de Quickit:

```bash
npm run lint
npm test
npm run test:types
npm run build
npm run pack:check
```

En la app consumidora, como mínimo:

```bash
npm run lint
npm run build
npm test
```

## 8. Prompt listo para copiar

```txt
Vas a integrar Quickit UI 1.9.1 en mi aplicación.

Lee primero:
- Quicki-UI-manual.md
- docs/agent-integration.md
- La documentación del componente que vayas a usar en docs/components/

Contexto de mi app:
- Framework y versión: ...
- React: ...
- TypeScript: sí/no
- Tailwind: sí/no, versión ...
- Entry: ...
- CSS global: ...
- Provider actual: ...

Tareas:
1. Configura los estilos de Quickit.
2. Monta QuickitProvider o QuickitThemeProvider.
3. Integra Quickit en <pantalla o componente>.
4. No inventes props: consulta quickit-ui.d.ts.
5. No uses variant="ghost" en Badge ni Alert.
6. Mantén los textos y comentarios en español.
7. Al terminar, ejecuta lint, tests y build.

Antes de modificar archivos, muéstrame un plan breve con los archivos que tocarás.
```

## 9. Problemas frecuentes

| Síntoma | Causa probable |
| --- | --- |
| Los estilos no cargan | Falta `import "quickit-ui/styles.css"` o el orden con Tailwind es incorrecto. |
| El tema oscuro no cambia | No se montó `QuickitThemeProvider` o falta la clase `.dark`. |
| No se ve el ripple | `pressEffect` no es `"ripple"`. |
| Los textos salen en inglés | El provider no recibe `lang="es"` o el valor no es válido. |
| El modal queda detrás de otro overlay | Revisar `zIndex` y el orden de montaje. |
| Un formulario no asocia el error | Usar `FormControl` con `invalid` y `FormControl.Message`. |
| La tabla no ordena | La columna necesita `sortable: true`. |
| El toast no aparece | Falta montar `<Toaster />` una vez en la app. |
