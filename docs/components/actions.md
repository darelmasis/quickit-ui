# Acciones

Componentes para ejecutar acciones, agruparlas, navegar y etiquetar estados.

| Componente | Uso |
| --- | --- |
| `Button` | Acción principal, secundaria o icon button. |
| `ButtonGroup` | Varias acciones relacionadas en un solo bloque visual. |
| `ButtonGroupDivider` | Separador dentro de un `ButtonGroup`. |
| `Link` | Navegación como texto o como botón. |
| `Badge` | Etiqueta compacta de estado, categoría o conteo. |

## Button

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

## ButtonGroup

Agrupa botones y coordina esquinas y separadores.

```jsx
import { Button, ButtonGroup, ButtonGroupDivider } from "quickit-ui";

<ButtonGroup variant="outline" size="sm">
  <Button>Día</Button>
  <Button>Semana</Button>
  <ButtonGroupDivider />
  <Button>Mes</Button>
</ButtonGroup>
```

Props de `ButtonGroup`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `variant` | `solid \| outline \| soft \| ghost` | `soft` | Variante usada para el tratamiento del grupo. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta base. |
| `size` | `QuickitControlSize` | `md` heredado | Tamaño y radio. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Dirección. |
| `fullWidth` | `boolean` | `false` | Reparte el ancho disponible. |

`ButtonGroupDivider`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `orientation` | `horizontal \| vertical` | `horizontal` | Orientación del grupo: `horizontal` pinta una línea vertical y `vertical` una horizontal. |
| `className` | `string` | - | Clases adicionales. |

Notas:

- `1.9.0` exporta `ButtonGroupDivider` por nombre y mantiene `ButtonGroup.Divider`.
- La variante `solid` inserta divisores automáticos si no declaras uno explícito.
- En `orientation="vertical"` los botones se apilan.

## Link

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

## Badge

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
