> Familia: Datos y feedback | [Guía de familia](./data.md) | [Índice de componentes](./README.md)

# Skeleton

Placeholder animado para contenido en carga.

```jsx
import { Skeleton } from "quickit-ui";

<Skeleton shape="circle" className="size-12" />
<Skeleton shape="line" className="w-2/3" />
<Skeleton shape="rect" animated={false} />
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `shape` | `line \| rect \| circle` | `line` | Forma base. |
| `animated` | `boolean` | `true` | Aplica `animate-pulse`. |
| `className` | `string` | - | Tamaño y ajustes finales. |

Notas:

- El componente aplica `aria-hidden="true"`; el estado de carga debe anunciarse en el contenedor.
- El tamaño final se controla con `className` (`h-*`, `w-*`, `size-*`).
