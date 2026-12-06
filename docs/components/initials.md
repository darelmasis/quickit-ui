> Familia: Identidad y layout | [Guía de familia](./identity-layout.md) | [Índice de componentes](./README.md)

# Initials

Calcula iniciales a partir de un nombre.

```jsx
import { Initials } from "quickit-ui";

<Initials name="Ana Torres" />
<Initials name="quickit-ui" max={1} fallback="Q" />
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `name` | `string \| number` | requerido | Nombre de origen. |
| `max` | `number` | `2` | Máximo de iniciales. |
| `fallback` | `string` | `"?"` | Valor si el nombre está vacío. |

El nombre se separa por espacios, puntos, guiones y guiones bajos. Una sola palabra usa sus primeras letras.
