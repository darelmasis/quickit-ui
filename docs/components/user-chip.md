> Familia: Identidad y layout | [Guía de familia](./identity-layout.md) | [Índice de componentes](./README.md)

# UserChip

Ficha compacta con avatar, nombre, detalles y acción opcional.

```jsx
import { UserChip } from "quickit-ui";

<UserChip
  name="Ana Torres"
  src="/team/ana.jpg"
  presence="online"
  details={{ role: "Diseñadora", email: "ana@quickit.dev", username: "anatorres" }}
  trailing={<Badge color="success">Activa</Badge>}
/>;

<UserChip name="Luis Márquez" href="/equipo/luis" description="Frontend" />;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `name` | `ReactNode` | requerido | Nombre visible. |
| `src` | `string` | - | Imagen del avatar. |
| `initials` | `string` | calculadas de `name` | Fallback manual. |
| `description` | `ReactNode` | - | Descripción simple si no hay `details`. |
| `details` | `{ role?, email?, username? }` | - | Detalles enriquecidos en varias líneas. |
| `presence` | `online \| away \| busy \| offline` | - | Indicador de estado. |
| `shape` | `circle \| rounded \| square` | `circle` | Forma del avatar. |
| `size` | `xs \| sm \| md \| lg \| xl \| 2xl` | `md` | Tamaño (evita `xs` en 1.9.1). |
| `href` | `string` | - | Convierte la ficha en enlace. |
| `target` / `rel` | `string` | - | Atributos del enlace. |
| `trailing` | `ReactNode` | - | Contenido a la derecha del nombre. |

Notas:

- Si `details` tiene algún campo, tiene prioridad sobre `description`.
- `username` se muestra con `@`.
- Sin `href` se renderiza un `div`; con `href`, un `a`.
- Las iniciales solo se calculan automáticamente si `name` es `string` o `number`; con un nodo React pasa `initials` o `src`.
