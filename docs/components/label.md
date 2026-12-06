> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# Label

```jsx
import { Label } from "quickit-ui";

<Label htmlFor="email">Correo</Label>
<Label requiredIndicator="*" htmlFor="name">Nombre</Label>
<Label optional htmlFor="phone">Teléfono</Label>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `htmlFor` | `string` | - | Id del control. |
| `optional` | `boolean` | `false` | Muestra el texto de opcional. |
| `requiredIndicator` | `ReactNode \| false` | `"*"` | Indicador de requerido; `false` lo oculta. |
| `size` | `sm \| md` | `md` | Tamaño. |

Dentro de `FormControl`, el `required` del contexto activa el indicador automáticamente.
