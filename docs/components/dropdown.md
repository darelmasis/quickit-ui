> Familia: Overlays | [Guía de familia](./overlays.md) | [Índice de componentes](./README.md)

# Dropdown

```jsx
import { Button, Dropdown } from "quickit-ui";

<Dropdown showArrow arrowPosition="center">
  <Dropdown.Trigger asChild>
    <Button variant="outline">Opciones</Button>
  </Dropdown.Trigger>
  <Dropdown.Content>
    <Dropdown.Item onSelect={() => {}}>Editar</Dropdown.Item>
    <Dropdown.Separator />
    <Dropdown.Item variant="danger">Eliminar</Dropdown.Item>
  </Dropdown.Content>
</Dropdown>;
```

Props de `Dropdown`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | `boolean` | `false` | Controlado/no controlado. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback. |
| `trigger` | `click \| hover` | `click` | Forma de apertura. |
| `placement` | `string` | `bottom-start` | Posición preferida. |
| `showArrow` | `boolean` | `false` | Flecha del panel. |
| `arrowPosition` | `left \| center \| right` | `center` | Posición horizontal de la flecha. |
| `closeOnClickOutside` | `boolean` | `true` | Cierra al click fuera. |
| `closeOnScroll` | `boolean` | - | Cierra al hacer scroll. |
| `offsetX` | `number` | - | Desplazamiento horizontal. |
| `collisionPadding` | `number` | - | Margen contra bordes. |
| `usePortal` | `boolean` | `true` | Renderiza en portal. |
| `color` | `string` | - | Paleta del panel. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Dropdown.Trigger` | `asChild` | Disparador. |
| `Dropdown.Content` | props de `div` | Panel flotante. |
| `Dropdown.Item` | `as`, `href`, `disabled`, `variant: default \| danger`, `closeOnClick` | Acción o enlace. |
| `Dropdown.Separator` | props de `div` | Separador. |

Las opciones usan foco virtual: no muevas el foco real a cada item.
