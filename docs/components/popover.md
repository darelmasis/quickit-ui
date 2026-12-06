> Familia: Overlays | [Guía de familia](./overlays.md) | [Índice de componentes](./README.md)

# Popover

```jsx
import { Button, Popover } from "quickit-ui";

<Popover
  trigger="click"
  interactive
  content={<Button size="sm">Acción</Button>}
>
  <Button variant="outline">Abrir</Button>
</Popover>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `content` | `ReactNode` | requerido | Contenido del panel. |
| `trigger` | `hover \| click \| manual` | `hover` | Forma de apertura. |
| `open` / `onOpenChange` | `boolean` / callback | - | Controlado. |
| `interactive` | `boolean` | `false` | Permite contenido accionable y foco. |
| `placement` | `string` | `bottom` | Posición preferida. |
| `offset` | `number` u objeto | - | Separación. |
| `showArrow` | `boolean` | `true` | Flecha. |
| `arrowPosition` | `left \| center \| right` | `center` | Posición de la flecha. |
| `autoCloseMs` | `number` | - | Cierre automático. |
| `hoverDelayPreset` | `fast \| normal \| slow` | `normal` | Retardo en hover. |
| `disableFlip` | `boolean` | `false` | Evita el cambio de lado automático. |
| `usePortal` | `boolean` | `true` | Portal. |
| `color` | `default \| QuickitSemanticColor` | `default` | Paleta del panel. |
| `zIndex` | `number` | interno | Apilado. |
| `asChild` | `boolean` | `false` | Usa el hijo como trigger. |

Para contenido interactivo usa `interactive`, `trigger="click"` o `trigger="manual"`.
