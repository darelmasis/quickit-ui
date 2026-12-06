> Familia: Identidad y layout | [Guía de familia](./identity-layout.md) | [Índice de componentes](./README.md)

# Divider

Separador semántico.

```jsx
import { Divider } from "quickit-ui";

<Divider />
<Divider label="o continúa con" />

<div className="flex h-10 items-center gap-3">
  <span>Inicio</span>
  <Divider orientation="vertical" />
  <span>Documentación</span>
</div>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `orientation` | `horizontal \| vertical` | `horizontal` | Dirección. |
| `label` | `ReactNode` | - | Texto central; solo en horizontal. |
| `className` | `string` | - | Clases adicionales. |

Notas:

- Usa `role="separator"` y `aria-orientation`.
- En vertical necesita un contenedor con altura (`self-stretch` o `h-*`).
- El `label` se ignora en orientación vertical.
