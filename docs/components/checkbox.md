> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# Checkbox

```jsx
import { Checkbox } from "quickit-ui";

<Checkbox
  label="Acepto los términos"
  defaultChecked
  onCheckedChange={(checked, event) => console.log(checked, event)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | - | Controlado/no controlado. |
| `onCheckedChange` | `(checked, event) => void` | - | Callback semántico. |
| `onChange` | `ChangeEventHandler` | - | Evento nativo. |
| `label` | `ReactNode` | - | Label integrado. |
| `name` / `value` | `string` | - | Formularios. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md` | `md` | Tamaño. |
| `invalid` / `required` / `disabled` | `boolean` | `false` | Estados. |
| `containerClassName` / `labelClassName` | `string` | - | Clases del wrapper y label. |
