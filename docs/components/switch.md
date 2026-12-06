> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# Switch

```jsx
import { Switch } from "quickit-ui";

<Switch
  label="Notificaciones"
  name="notifications"
  onCheckedChange={(checked, event) => console.log(checked, event)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | - | Controlado/no controlado. |
| `onCheckedChange` | `(checked, event) => void` | - | Callback semántico. |
| `onChange` | `(event) => void` | - | Evento compatible. |
| `label` | `ReactNode` | - | Label integrado. |
| `name` / `value` | `string` | - | Si pasas `name`, añade un checkbox oculto para submit. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md` | `md` | Tamaño. |
| `invalid` / `required` / `disabled` | `boolean` | `false` | Estados. |

Usa `role="switch"` y `aria-checked` internamente.
