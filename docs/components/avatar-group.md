> Familia: Identidad y layout | [Guía de familia](./identity-layout.md) | [Índice de componentes](./README.md)

# AvatarGroup

Apila varios avatares con solapamiento y máscara.

```jsx
import { Avatar, AvatarGroup } from "quickit-ui";

<AvatarGroup stacked>
  <Avatar size="sm">
    <Avatar.Fallback>AT</Avatar.Fallback>
  </Avatar>
  <Avatar size="sm">
    <Avatar.Fallback>LM</Avatar.Fallback>
  </Avatar>
  <Avatar size="sm">
    <Avatar.Fallback>+3</Avatar.Fallback>
  </Avatar>
</AvatarGroup>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `stacked` | `boolean` | `true` | Aplica solapamiento y máscaras. |
| `children` | `ReactNode` | - | Avatares. |
| `className` | `string` | - | Clases adicionales. |

Notas:

- Cada hijo debe ser un `Avatar`; se clonan para calcular tamaño, forma y solapamiento.
- Con `stacked={false}` los avatares se muestran en fila sin solaparse.
- El último elemento suele usarse como contador (`+3`).
