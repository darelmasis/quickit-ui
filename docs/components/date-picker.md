> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# DatePicker

```jsx
import { DatePicker } from "quickit-ui";

<DatePicker
  name="startDate"
  defaultValue={new Date()}
  onChange={(date) => console.log(date)}
/>;

<DatePicker
  selectionMode="between"
  onChange={(range) => console.log(range.from, range.to)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `Date \| string \| number` o `{ from, to }` | - | Según `selectionMode`. |
| `selectionMode` | `single \| between` | `single` | Fecha única o rango. |
| `onChange` | `(date) => void` o `(range) => void` | - | En rango, `to` es `null` hasta completar. |
| `minDate` / `maxDate` | `Date \| string \| number` | - | Límites. |
| `calendarColor` | `QuickitSemanticColor` | color del campo | Acento del calendario. |
| `dateStyle` | `short \| long \| full` | `long` | Formato visible con `Intl`. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta del campo. |
| `size` | `sm \| md \| lg` | `md` | Tamaño. |
| `name` | `string` | - | Hidden input. |
| `placeholder` | `string` | localizado | Texto sin valor. |

En `between`, el primer click define `from`; el segundo completa `to`. Si el segundo es anterior, la librería ordena el rango.
