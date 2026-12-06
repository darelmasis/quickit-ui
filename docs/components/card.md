> Familia: Identidad y layout | [Guía de familia](./identity-layout.md) | [Índice de componentes](./README.md)

# Card

Contenedor con cabecera, cuerpo y pie.

```jsx
import { Card } from "quickit-ui";

<Card color="neutral">
  <Card.Header>
    <h3 className="font-semibold">Resumen</h3>
  </Card.Header>
  <Card.Body>Contenido principal.</Card.Body>
  <Card.Footer>
    <span className="text-sm text-neutral-500">Actualizado hace 2 min</span>
  </Card.Footer>
</Card>;
```

Props de `Card`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta del borde y superficie. |
| `className` | `string` | - | Clases adicionales. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Card.Header` | `color` | Cabecera con borde inferior. |
| `Card.Body` | props de `div` | Cuerpo flexible. |
| `Card.Footer` | `color` | Pie con borde superior. |

`Card.Body` no acepta `color`; hereda la superficie base.
