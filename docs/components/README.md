# Componentes de Quickit UI

Documentación detallada de instalación y uso de cada componente público de `quickit-ui@1.9.1`.

## Instalación

```bash
npm install quickit-ui
```

Importa los estilos una sola vez:

```js
import "quickit-ui/styles.css";
```

Si la aplicación usa Tailwind CSS 4:

```css
@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

## Provider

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

Monta `QuickitProvider` o `QuickitThemeProvider` en la raíz. Varios componentes usan `useTXT` y lanzan un error si no hay provider; además, el provider aporta tema, idioma, focus ring, ripple y radio.

## Convenciones comunes

| Prop | Valores habituales | Notas |
| --- | --- | --- |
| `variant` | `soft`, `solid`, `outline`, `ghost` | El default suele ser `soft`. `Badge` y `Alert` no implementan `ghost` en 1.9.1. |
| `color` | `neutral`, `primary`, `secondary`, `success`, `danger`, `warning`, `info`, `light`, `dark` | `Alert` solo acepta `neutral`, `info`, `success`, `danger`, `warning`. |
| `size` | `xs`, `sm`, `md`, `lg`, `xl`, `2xl` | Algunos controles solo llegan a `lg`. |
| `shape` | `default`, `square`, `circle`, `pill` | En campos suele ser `square`/`pill`. |
| `className` | `string` | Se combina con `tailwind-merge`. |
| `ref` | `Ref` | Todos los componentes principales reenvían ref. |

Patrones:

- **Controlado/no controlado**: `value`/`defaultValue`, `checked`/`defaultChecked`, `open`/`defaultOpen`, `page`/`defaultPage`.
- **Callbacks semánticos**: `onValueChange`, `onCheckedChange`, `onOpenChange`, `onPageChange`.
- **Portales**: `usePortal` en overlays, `Select`, `Dropdown`, etc.
- **Accesibilidad**: los controles con icono necesitan nombre accesible; los formularios se conectan solos dentro de `FormControl`.

## Índice

| Familia | Componentes |
| --- | --- |
| [Acciones](./actions.md) | `Button`, `ButtonGroup`, `ButtonGroupDivider`, `Link`, `Badge` |
| [Formularios](./forms.md) | `FormControl`, `Label`, `Input`, `InputGroup`, `Textarea`, `Select`, `DatePicker`, `TimePicker`, `Checkbox`, `Radio`, `Switch`, `Range` |
| [Navegación](./navigation.md) | `Tabs`, `Accordion`, `Breadcrumb`, `Pagination`, `Stepper` |
| [Overlays](./overlays.md) | `Modal`, `Drawer`, `Dropdown`, `Popover`, `Tooltip`, `Toaster` |
| [Datos y feedback](./data.md) | `DataTable`, `Alert` (+ `Alert.Title`, `Alert.Description`, `Alert.Actions`), `EmptyState`, `Skeleton`, `Progress` |
| [Identidad y layout](./identity-layout.md) | `Avatar`, `AvatarGroup`, `AvatarPresence`, `Initials`, `UserChip`, `Card`, `Container`, `Divider` |
| [Lógica declarativa](./logic.md) | `Show`, `For`, `RenderSwitch`, `Match`, `Default` |

## Referencia por componente

### Acciones

[`Badge`](./badge.md) · [`Button`](./button.md) · [`ButtonGroup`](./button-group.md) · [`ButtonGroupDivider`](./button-group-divider.md) · [`Link`](./link.md)

### Formularios

[`Checkbox`](./checkbox.md) · [`DatePicker`](./date-picker.md) · [`FormControl`](./form-control.md) · [`Input`](./input.md) · [`InputGroup`](./input-group.md) · [`Label`](./label.md) · [`Radio`](./radio.md) · [`Range`](./range.md) · [`Select`](./select.md) · [`Switch`](./switch.md) · [`Textarea`](./textarea.md) · [`TimePicker`](./time-picker.md)

### Navegación

[`Accordion`](./accordion.md) · [`Breadcrumb`](./breadcrumb.md) · [`Pagination`](./pagination.md) · [`Stepper`](./stepper.md) · [`Tabs`](./tabs.md)

### Overlays y notificaciones

[`Drawer`](./drawer.md) · [`Dropdown`](./dropdown.md) · [`Modal`](./modal.md) · [`Popover`](./popover.md) · [`Toaster`](./toaster.md) · [`Tooltip`](./tooltip.md)

### Datos y feedback

[`Alert`](./alert.md) · [`DataTable`](./data-table.md) · [`EmptyState`](./empty-state.md) · [`Progress`](./progress.md) · [`Skeleton`](./skeleton.md)

### Identidad y layout

[`Avatar`](./avatar.md) · [`AvatarGroup`](./avatar-group.md) · [`AvatarPresence`](./avatar-presence.md) · [`Card`](./card.md) · [`Container`](./container.md) · [`Divider`](./divider.md) · [`Initials`](./initials.md) · [`UserChip`](./user-chip.md)

### Lógica declarativa

[`Default`](./default.md) · [`For`](./for.md) · [`Match`](./match.md) · [`RenderSwitch`](./render-switch.md) · [`Show`](./show.md)

## Componentes retirados

`CommandPalette` dejó de formar parte de la API pública en `1.2.0`. No está exportado en `1.9.1`.

## Validación

```bash
npm run lint
npm test
npm run test:types
npm run build
npm run pack:check
```
