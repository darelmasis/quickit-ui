> Familia: Acciones · [Guía de familia](./actions.md) · [Índice de componentes](./README.md)

# ButtonGroupDivider

Separador explícito para dividir acciones dentro de un [`ButtonGroup`](./button-group.md).

```jsx
import { Button, ButtonGroup, ButtonGroupDivider } from "quickit-ui";

<ButtonGroup variant="outline">
  <Button>Anterior</Button>
  <ButtonGroupDivider />
  <Button>Siguiente</Button>
</ButtonGroup>;
```

También está disponible como `ButtonGroup.Divider`.

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `orientation` | `horizontal \| vertical` | `horizontal` | Orientación del grupo: `horizontal` pinta una línea vertical y `vertical` una horizontal. |
| `className` | `string` | - | Clases adicionales. |

La variante `solid` de `ButtonGroup` añade separadores automáticos entre botones cuando no se declara uno explícitamente.
