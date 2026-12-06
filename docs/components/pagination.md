> Familia: Navegación | [Guía de familia](./navigation.md) | [Índice de componentes](./README.md)

# Pagination

```jsx
import { Pagination } from "quickit-ui";

<Pagination
  count={12}
  defaultPage={1}
  onPageChange={(page) => console.log(page)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `count` | `number` | requerido | Número total de páginas. |
| `page` / `defaultPage` | `number` | `1` | Controlado/no controlado. |
| `onPageChange` | `(page: number) => void` | - | Callback al cambiar. |
| `siblingCount` | `number` | `1` | Páginas alrededor de la actual; en móvil se reduce a `0`. |
| `disabled` | `boolean` | `false` | Desactiva toda la paginación. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |

Notas:

- La página actual usa `aria-current="page"`.
- En móvil `siblingCount` se reduce a `0` y se añade un resumen «página X de Y».
- Los botones anterior/siguiente se deshabilitan en los extremos.
