> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# Textarea

```jsx
import { Textarea } from "quickit-ui";

<Textarea placeholder="Notas" minRows={4} />
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md \| lg \| xl \| 2xl` | `md` | Tamaño y tipografía. |
| `shape` | `square \| pill` | `square` | Radio. |
| `minRows` | `number` | - | Filas iniciales si no pasas `rows`. |
| `rows` | `number` | - | Atributo nativo. |
| `invalid` / `required` / `disabled` | `boolean` | `false` | Estados. |

`minRows` no activa autosize; solo define el alto inicial.
