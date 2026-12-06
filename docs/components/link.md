> Familia: Acciones | [Guía de familia](./actions.md) | [Índice de componentes](./README.md)

# Link

Navegación con apariencia de texto o de botón.

```jsx
import { Link } from "quickit-ui";

<Link href="/docs">Documentación</Link>

<Link href="/docs" appearance="button" color="primary">
  Abrir docs
</Link>

<Link href="https://example.com" target="_blank" underline="always">
  Sitio externo
</Link>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `appearance` | `text \| button` | `text` | Estilo de enlace o botón. |
| `variant` | `default \| muted \| subtle` en texto; variantes de botón en `button` | `default` efectivo en texto | Tratamiento visual. |
| `underline` | `always \| hover \| none` | `hover` | Subrayado en modo texto. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `QuickitControlSize` | `md` | En texto se resuelven `xs` a `lg`. |
| `shape` | `QuickitButtonShape` | `default` | Solo apariencia de botón. |
| `fullWidth` | `boolean` | `false` | Solo apariencia de botón. |
| `disabled` | `boolean` | `false` | Aplica `aria-disabled` y bloquea la interacción. |
| `target` | `string` | - | Si es `_blank`, añade `noopener noreferrer`. |
| `ripple` | `boolean` | provider | Override por instancia. |
| `pressEffect` | `none \| transform \| ripple` | provider | Override por instancia. |

Notas:

- El ripple aplica tanto en apariencia de texto como de botón.
- Para navegación real usa `href`; no uses `Link` como botón de acción sin `href` salvo que sea intencional.
