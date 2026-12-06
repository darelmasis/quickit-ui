> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# TimePicker

Selector de hora con controles de incremento/decremento.

```jsx
import { TimePicker } from "quickit-ui";

<TimePicker
  defaultValue="09:30"
  minuteStep={15}
  hourCycle="24h"
  dialogLabel="Elige una hora"
  cancelLabel="Cancelar"
  applyLabel="Aplicar"
  onChange={(value) => console.log(value)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `Date \| string \| number` | - | Se normaliza a `HH:mm`. |
| `onChange` | `(value: string \| null) => void` | - | Devuelve `HH:mm` o `null` al limpiar. |
| `hourCycle` | `12h \| 24h` | `12h` | En 12h muestra AM/PM. |
| `minuteStep` | `number` | `5` | Intervalo de minutos. |
| `minTime` / `maxTime` | `Date \| string \| number` | - | Ventana permitida. |
| `clearButton` | `boolean` | `true` | Botón limpiar. |
| `clearButtonLabel` | `string` | localizado | Nombre accesible. |
| `dialogLabel` | `string` | localizado | Nombre del diálogo. |
| `cancelLabel` / `applyLabel` | `string` | localizados | Acciones. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md \| lg` | `md` | Tamaño. |
| `name` | `string` | - | Hidden input. |

Los cambios se confirman con «Aplicar». «Ahora» aplica la hora actual redondeada a `minuteStep`. La flecha del popover está desactivada.
