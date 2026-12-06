> Familia: Identidad y layout | [Guía de familia](./identity-layout.md) | [Índice de componentes](./README.md)

# Avatar

Representa a una persona con imagen y fallback de iniciales.

```jsx
import { Avatar } from "quickit-ui";

<Avatar size="md" shape="circle">
  <Avatar.Image src="/team/ana.jpg" alt="Ana Torres" />
  <Avatar.Fallback>AT</Avatar.Fallback>
</Avatar>;

<Avatar size="lg" shape="rounded">
  <Avatar.Fallback>
    <Avatar.Initials name="Ana Torres" />
  </Avatar.Fallback>
  <Avatar.Presence status="online" label="En línea" />
</Avatar>;
```

Props de `Avatar`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `size` | `xs \| sm \| md \| lg \| xl \| 2xl` | `md` | Tamaño. |
| `shape` | `circle \| rounded \| square` | `circle` | Geometría. |
| `className` | `string` | - | Clases adicionales. |

> El tipo público incluye `xs`, pero el runtime 1.9.1 no define clases para ese tamaño de avatar; usa de `sm` a `2xl`.

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Avatar.Image` | `src`, `alt` (default `""`), `onLoad`, `onError` | Imagen; se oculta si falla. |
| `Avatar.Fallback` | props de `span` | Contenido cuando no hay imagen o falla. |
| `Avatar.Group` | ver `AvatarGroup` | Apilado. |
| `Avatar.Presence` | ver `AvatarPresence` | Indicador de estado. |
| `Avatar.Initials` | ver `Initials` | Iniciales. |
| `Avatar.UserChip` | ver `UserChip` | Ficha de usuario. |

El fallback se muestra automáticamente si la imagen falla o no tiene `src`. `Avatar.Image` necesita estar dentro de un `Avatar`.
