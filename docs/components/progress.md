> Familia: Datos y feedback | [Guía de familia](./data.md) | [Índice de componentes](./README.md)

# Progress

Barra de progreso determinada.

```jsx
import { Progress } from "quickit-ui";

<Progress value={64} valueText="64 % completado" />

<Progress
  value={3}
  min={0}
  max={5}
  size="sm"
  color="success"
  valueText="3 de 5 pasos"
/>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` | `number` | `0` | Valor actual; se recorta a `[min, max]`. |
| `min` / `max` | `number` | `0` / `100` | Rango. |
| `size` | `sm \| md \| lg` | `md` | Grosor de la barra. |
| `color` | `QuickitSemanticColor` | `neutral` | Color del relleno. |
| `valueText` | `string` | - | Texto accesible del valor (`aria-valuetext`). |

Notas:

- Usa `role="progressbar"` con `aria-valuenow`, `aria-valuemin` y `aria-valuemax`.
- No tiene prop `label`; si necesitas texto visible, colócalo fuera del componente.
- Con `value` no finito se usa `min`.
- Si `max <= min`, el porcentaje es `0`.
