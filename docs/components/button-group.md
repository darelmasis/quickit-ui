> Familia: Acciones | [Guía de familia](./actions.md) | [Índice de componentes](./README.md)

# ButtonGroup

Agrupa botones y coordina esquinas y separadores.

```jsx
import { Button, ButtonGroup, ButtonGroupDivider } from "quickit-ui";

<ButtonGroup variant="outline" size="sm">
  <Button>Día</Button>
  <Button>Semana</Button>
  <ButtonGroupDivider />
  <Button>Mes</Button>
</ButtonGroup>
```

Props de `ButtonGroup`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `variant` | `solid \| outline \| soft \| ghost` | `soft` | Variante usada para el tratamiento del grupo. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta base. |
| `size` | `QuickitControlSize` | `md` heredado | Tamaño y radio. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Dirección. |
| `fullWidth` | `boolean` | `false` | Reparte el ancho disponible. |

`ButtonGroupDivider`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `orientation` | `horizontal \| vertical` | `horizontal` | Orientación del grupo: `horizontal` pinta una línea vertical y `vertical` una horizontal. |
| `className` | `string` | - | Clases adicionales. |

Notas:

- `1.9.0` exporta `ButtonGroupDivider` por nombre y mantiene `ButtonGroup.Divider`.
- La variante `solid` inserta divisores automáticos si no declaras uno explícito.
- En `orientation="vertical"` los botones se apilan.
