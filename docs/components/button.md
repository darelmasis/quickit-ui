> Familia: Acciones | [Guía de familia](./actions.md) | [Índice de componentes](./README.md)

# Button

Botón base de la librería.

```jsx
import { Button } from "quickit-ui";

<Button color="primary">Guardar cambios</Button>
<Button variant="outline">Cancelar</Button>
<Button shape="circle" aria-label="Cerrar">×</Button>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `variant` | `solid \| outline \| soft \| ghost` | `soft` | Tratamiento visual. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `xs \| sm \| md \| lg \| xl \| 2xl` | `md` | Tamaño. |
| `shape` | `default \| square \| circle \| pill` | `default` | Geometría. |
| `type` | `button \| submit \| reset` | `button` | Tipo nativo. |
| `loading` | `boolean` | `false` | Deshabilita y muestra spinner. |
| `loadingText` | `ReactNode` | - | Texto alternativo durante la carga. |
| `spinner` | `boolean` | `true` | Muestra u oculta el spinner. |
| `fullWidth` | `boolean` | `false` | Ocupa el ancho disponible. |
| `active` | `boolean` | `false` | Fuerza el estado visual activo. |
| `pressed` | `boolean` | `false` | Aplica `aria-pressed` y el estado presionado. |
| `activeMotion` | `boolean` | - | Controla la animación de presión. |
| `align` | `left \| center \| right` | `center` | Alineación del contenido. |
| `pressEffect` | `none \| transform \| ripple` | provider | Override por instancia. |
| `ripple` | `boolean` | provider | Override por instancia. |
| `disabled` | `boolean` | `false` | Deshabilita la interacción. |

Notas:

- Un botón solo con icono necesita `aria-label`, `aria-labelledby` o `title`.
- `loading` también bloquea el click.
- El ripple solo se ve si `pressEffect` resuelve a `"ripple"`.
