> Familia: Acciones | [Guía de familia](./actions.md) | [Índice de componentes](./README.md)

# Badge

Etiqueta compacta.

```jsx
import { Badge } from "quickit-ui";

<Badge color="success" variant="soft">Activo</Badge>
<Badge color="danger" variant="solid">Vencido</Badge>
<Badge color="info" variant="outline" size="md">Nuevo</Badge>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `color` | `QuickitAccentColor` | `neutral` | Paleta de acento. |
| `variant` | `soft \| solid \| outline` | `soft` | Tratamiento visual. |
| `size` | `sm \| md` | `sm` | Tamaño compacto. |

> `variant="ghost"` no está implementado en el runtime 1.9.1 aunque el changelog de `1.3.0` lo mencione.
