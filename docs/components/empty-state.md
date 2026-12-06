> Familia: Datos y feedback | [Guía de familia](./data.md) | [Índice de componentes](./README.md)

# EmptyState

Estado vacío con icono, título, descripción y acciones.

```jsx
import { Button, EmptyState } from "quickit-ui";

<EmptyState
  icon={<InboxIcon />}
  title="Sin mensajes"
  description="Cuando recibas mensajes aparecerán aquí."
>
  <EmptyState.Actions>
    <Button size="sm">Actualizar</Button>
  </EmptyState.Actions>
</EmptyState>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `align` | `center \| start` | `center` | Alineación del bloque. |
| `icon` | `ReactNode` | - | Icono superior. |
| `title` | `ReactNode` | - | Título. |
| `description` | `ReactNode` | - | Descripción. |
| `children` | `ReactNode` | - | Contenido adicional, normalmente `EmptyState.Actions`. |

Subcomponentes: `EmptyState.Icon`, `EmptyState.Title`, `EmptyState.Description` y `EmptyState.Actions`.
