> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# Select

Selector composable con panel flotante.

```jsx
import { Select } from "quickit-ui";

<Select
  placeholder="Elige una opción"
  defaultValue="docs"
  onValueChange={(value) => console.log(value)}
>
  <option value="docs">Docs</option>
  <option value="tokens">Tokens</option>
</Select>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string \| number` | - | Controlado/no controlado. |
| `onValueChange` | `(value: string) => void` | - | Callback semántico. |
| `onChange` | `(event) => void` | - | Evento compatible con formularios. |
| `name` | `string` | - | Hidden input. |
| `placeholder` | `ReactNode` | localizado | Texto sin valor. |
| `maxHeight` | `string` | `max-h-72 sm:max-h-96` | Altura máxima del panel. |
| `emptyText` | `string` | localizado | Texto sin opciones. |
| `loading` | `boolean` | `false` | Estado de carga. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md \| lg` | `md` | Tamaño. |
| `shape` | `QuickitButtonShape` | `square` | Radio. |
| `invalid` / `required` / `disabled` | `boolean` | `false` | Estados. |
| `usePortal` | `boolean` | `true` | Renderiza el panel en portal. |
