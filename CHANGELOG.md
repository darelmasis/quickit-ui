# Changelog

## [1.9.1] — 2026-12-06

### Changed
- Se mejora el contraste y la visibilidad de estados interactivos en controles de selección, progreso y navegación, en temas claro y oscuro.
- La documentación incorpora una galería de contraste y guías de integración por componente.

### Fixed
- `Input` numérico: los controles de incremento y decremento quedan alineados con el borde del campo.
- Se amplía la verificación automática de accesibilidad para controles de formulario y widgets de navegación.
- Se actualizan dependencias de desarrollo con avisos de seguridad conocidos.

## [1.9.0] — 2026-11-15

### Added
- `ButtonGroupDivider` se exporta directamente desde `quickit-ui`, además de estar disponible como `ButtonGroup.Divider`.
- `Card` y `Stepper` aceptan `color`; `Progress` acepta `valueText`; `Alert` permite personalizar las props del botón de cierre.
- `TimePicker` añade etiquetas configurables para el diálogo y sus acciones.

### Changed
- `TimePicker` reemplaza las listas desplegables de hora y minuto por controles de incremento/decremento y añade el atajo «Ahora».
- Los textos accesibles de varios controles de formulario se localizan automáticamente según `lang`.

### Fixed
- `Stepper`: los pasos anuncian nombre, posición y estado accesibles; se ajusta el contraste de sus variantes.
- `DatePicker`: mejora la previsualización visual de rangos y el área de interacción del calendario.
- `Range`: se corrigen las etiquetas accesibles de sus controles y la actualización de valores en interacciones de puntero; el thumb enfocado muestra un indicador visual al navegar con teclado.
- `FormControl` y componentes de formulario: se mantienen sincronizadas las relaciones accesibles entre etiqueta, descripción, mensaje y control.

## [1.8.1] — 2026-08-02

### Added
- `Dropdown`, `Popover` y `Tooltip`: nueva prop `arrowPosition` (`"left" | "center" | "right"`) para controlar la posición horizontal de la flecha.

### Fixed
- El color de la flecha (`fill` y `stroke`) en `Dropdown`, `Popover`, `Tooltip` y `TimePicker` ya no se deriva de `getComputedStyle` en runtime (que causaba desajustes cuando el panel no estaba montado aún o tenía fondos translúcidos). Ahora se resuelve de forma determinista desde la paleta del tema/color del panel, por lo que siempre coincide con el fondo y borde del elemento flotante.
- `TimePicker`: la flecha del popover queda deshabilitada (`showArrow={false}`); es un popover de formulario y la flecha se veía desalineada apuntando al input.
- Playground: el radio global que define el usuario ahora también se aplica a los componentes flotantes (portal), propagando `--qk-radius` a `document.documentElement`.

## [1.7.1] — 2026-08-02

### Fixed
- `Dropdown`/`Popover`: corregida la flecha (`FloatingArrow`) que se renderizaba duplicada porque los estilos CSS (`fill` y `stroke` vía `--qk-arrow-*`) se aplicaban a los dos `<path>` del arrow. Ahora el relleno va al path principal y el `stroke` solo al path con `clip-path`.

## [1.7.0] — 2026-08-02

### Fixed
- `Dropdown`: corregida la flecha (`FloatingArrow`) que era recortada por el `overflow-y-auto` de la superficie flotante. El scroll ahora vive en un contenedor interno, por lo que la flecha se renderiza correctamente.

## [1.6.0] — 2026-07-26

### Added
- `Select.maxHeight` prop: permite personalizar la altura máxima del dropdown (`string` CSS, ej. `"200px"`, `"30rem"`). Por defecto `max-h-72 sm:max-h-96`.
- `Dropdown`: se agregó `max-h-72 overflow-y-auto` a la superficie flotante para limitar altura y habilitar scroll con muchas opciones.
- `maxHeight` documentado en `select.doc.jsx`, `docs-content.js` y el manual.

## [1.5.0] — 2026-07-26

### Added
- i18n: sistema de internacionalización con `lang`, `TXT_ES` y `TXT_EN`
- `QuickitProvider` y `QuickitThemeProvider` ahora aceptan prop `lang` (`"es"` | `"en"`)
- `EmptyStateIcon` exportado desde la API pública
- WebsiteSidebar: componente shell compartido para los 3 sidebars del sitio
- Sidebar de Ejemplos ahora incluye buscador de flujos

### Fixed
- `dismissToast()` y `getCheckboxRadius()` declarados en tipos públicos
- `TOAST_ICON_CLASSES` tipado correctamente como `Record<QuickitThemeMode, unknown>`
- `InputProps`: agregadas 6 props faltantes en `.d.ts`
- `TextareaProps`: agregados `size` y `shape` en `.d.ts`
- `Modal.trapFocusWithin` pasa `nativeEvent` a `contains()`
- `Textarea` ahora integra con `InputGroup` (hereda color/shape/size del contexto)
- Tests corregidos: prefijo `qi-` → `qk-` en atributos de datos
- Documentación de Modal, Drawer, Card y Button corregida

### Changed
- Sidebars del website unificados visualmente (misma máscara fade, colores active/hover, tokens compartidos)
- Playground: toggle de tema ahora cicla 3 estados (light/dark/system)
- Playground: botón Reestablecer también limpia `globalRadius` y `previewTheme`
- Playground: `showArrow` default corregido de `true` a `false`

## [1.3.0] — 2026-07-13

### Added
- Variante `ghost` para `Badge` y `Alert` (light + dark, 9 colores)

### Changed
- Unificados todos los fallback colors a `"neutral"` en Alert, Progress y Button (action-control)
- `Textarea` ahora escala la tipografía según `size`: `lg` usa `text-base`, `xl`/`2xl` usan `text-lg`
- `Select` dropdown ahora respeta el `color` prop para los items del menú
- `Tabs.Trigger` deshabilitado: `opacity-50` → `opacity-60` (consistente con otros componentes)
- Corregido dark mode del color `"light"` en action-control soft (usaba `bg-neutral-100`, ahora usa `bg-neutral-900`)
- `Pagination` ellipsis ahora tiene clases dark mode

### Fixed
- Fallback de `resolveActionActivePseudoClasses` cambiado de `"primary"` a `"neutral"`

## [1.2.0] — 2026-07-12

### Added
- `secondary` color semántico mapeado a `purple`, registrado en `QUICKIT_SEMANTIC_COLORS` y `QUICKIT_ACCENT_COLORS`
- 5 nuevos archivos theme-classes: `input-group`, `input-affix`, `date-picker`, `avatar`, `toaster`
- Documentación del sistema de temas en `docs/architecture.md`

### Changed
- **Breaking**: Mapa de colores semánticos actualizado:
  - `primary` ahora mapea a `blue` (antes `sky`)
  - `secondary` mapea a `purple` (nuevo)
  - `success` ahora mapea a `green` (antes `emerald`)
  - `danger` ahora mapea a `red` (antes `rose`)
- Todas las clases de color Tailwind migradas a `src/lib/theme/theme-classes/`; ningún componente JSX contiene literales de color
- El modo oscuro se maneja con objetos `light`/`dark` separados en cada theme-classes file, no con selectores CSS `.dark`
- Los colores se personalizan vía `@theme` sobrescribiendo variables nativas (ej. `--color-blue-600`) sin capa de variables intermedias

## [1.1.0] — 2026-07-11

### Added
- New `soft` variant for all action controls (Button, ButtonGroup, Link, etc.): border + subtle background in normal state, solid fill on hover
- `"soft"` added to `QUICKIT_BUTTON_VARIANTS` and TypeScript declarations

### Changed
- **Breaking default change**: All components with a `variant` prop now default to `"soft"` (was `"solid"`/`"default"`)
- **Breaking default change**: All components with a `color` prop now default to `"neutral"` (was `"primary"`/`"info"`)
- ButtonGroup redesigned: outline uses negative-margin overlap; solid/ghost auto-inject dividers between buttons
- Removed 36 per-component `index.js` barrel files — imports resolve directly to component files

### Fixed
- `Show` component: children no longer evaluated eagerly when `when` is falsy
- `forwardRef` warnings in DataTable and Pagination (ref destructured from props instead of second parameter)
- Playground page no longer crashes when Combobox selection is cleared

## [1.0.17] — 2026-07-11

### Added
- ARIA compliance: `aria-describedby`, `aria-label` fallbacks, `aria-controls` conditional on open, `aria-haspopup`/`aria-controls` on Combobox/Select triggers
- 9 accessibility tests in `tests/runtime/accessibility.test.jsx`
- `loading` and `emptyText` props to DataTable, Select, Combobox
- `forwardRef` support to Accordion, Tabs, FormControl, Stepper, Toaster, Popover, Tooltip, DataTable, Pagination, Modal (Trigger/Content/Action), Drawer (Trigger/Content/Action)
- TypeScript declarations for ButtonGroup, lockAppScroll/unlockAppScroll, useMergeRefs, 10 theme-classes constants, `emptyText`/`loading` props
- Scaffolding script (`npm run component:create Nombre`)
- Centralized texts in `src/lib/texts.js` (27 constants)

### Changed
- Replaced Tailwind v4-removed `space-y-*`/`space-x-*` with `flex flex-col gap-*` (4 in lib/, 100+ in website/)
- Split monolithic `theme-classes.js` (1190 lines) into 25 per-component files under `src/lib/theme/theme-classes/`
- Standardized export patterns: all components have both named + default export

### Fixed
- Tabs bubble bug (`display: ""` → `"block"` in `measureIndicator`)
- Removed erroneous `aria-selected` from CommandPalette options

## [1.0.16] — 2026-06-30

### Added
- Initial public release
- 36 components: Accordion, Alert, Avatar, Badge, Breadcrumb, Button, ButtonGroup, Checkbox, Combobox, CommandPalette, Container, DataTable, DatePicker, Drawer, Dropdown, EmptyState, FormControl, Input, Label, Link, Modal, Pagination, Popover, Progress, Radio, Range, Select, Skeleton, Stepper, Switch, Tabs, Textarea, TimePicker, Toaster, Tooltip
- Light/dark mode support
- Custom theme engine with CSS variables
- Floating UI integration for popovers, tooltips, dropdowns