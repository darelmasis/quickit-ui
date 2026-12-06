# Identidad y layout

Componentes para representar personas, agrupar contenido y estructurar la página.

| Componente | Uso |
| --- | --- |
| `Avatar` | Imagen o iniciales de una persona. |
| `AvatarGroup` | Varios avatares apilados. |
| `AvatarPresence` | Indicador de disponibilidad. |
| `Initials` | Iniciales calculadas a partir de un nombre. |
| `UserChip` | Ficha compacta de usuario. |
| `Card` | Contenedor con cabecera, cuerpo y pie. |
| `Container` | Ancho máximo y padding de página. |
| `Divider` | Separador horizontal o vertical. |

## Avatar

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

## AvatarGroup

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

## AvatarPresence

Punto de disponibilidad sobre un avatar.

```jsx
<Avatar size="md">
  <Avatar.Image src="/team/ana.jpg" alt="Ana Torres" />
  <Avatar.Fallback>AT</Avatar.Fallback>
  <AvatarPresence status="busy" label="Ocupada" />
</Avatar>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `status` | `online \| away \| busy \| offline` | `online` | Estado. |
| `label` | `string` | - | Nombre accesible; sin `label` el indicador es decorativo. |
| `size` | `xs \| sm \| md \| lg \| xl \| 2xl` | tamaño del avatar | Tamaño del punto. |

Debe colocarse como hijo directo de `Avatar` para heredar tamaño y posición. Si pasas `label`, usa un texto en español.

## Initials

Calcula iniciales a partir de un nombre.

```jsx
import { Initials } from "quickit-ui";

<Initials name="Ana Torres" />
<Initials name="quickit-ui" max={1} fallback="Q" />
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `name` | `string \| number` | requerido | Nombre de origen. |
| `max` | `number` | `2` | Máximo de iniciales. |
| `fallback` | `string` | `"?"` | Valor si el nombre está vacío. |

El nombre se separa por espacios, puntos, guiones y guiones bajos. Una sola palabra usa sus primeras letras.

## UserChip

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

## Card

Contenedor con cabecera, cuerpo y pie.

```jsx
import { Card } from "quickit-ui";

<Card color="neutral">
  <Card.Header>
    <h3 className="font-semibold">Resumen</h3>
  </Card.Header>
  <Card.Body>Contenido principal.</Card.Body>
  <Card.Footer>
    <span className="text-sm text-neutral-500">Actualizado hace 2 min</span>
  </Card.Footer>
</Card>;
```

Props de `Card`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta del borde y superficie. |
| `className` | `string` | - | Clases adicionales. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Card.Header` | `color` | Cabecera con borde inferior. |
| `Card.Body` | props de `div` | Cuerpo flexible. |
| `Card.Footer` | `color` | Pie con borde superior. |

`Card.Body` no acepta `color`; hereda la superficie base.

## Container

Limita el ancho y aplica padding de página.

```jsx
import { Container } from "quickit-ui";

<Container size="lg" padding="md">
  <h1>Panel</h1>
</Container>;

<Container as="main" size="full" padding="none" center={false}>
  Contenido a ancho completo.
</Container>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `as` | `React.ElementType` | `"div"` | Elemento o componente raíz. |
| `size` | `sm \| md \| lg \| xl \| 2xl \| full` | `lg` | Ancho máximo. |
| `padding` | `none \| sm \| md \| lg \| xl` | `md` | Padding horizontal responsive. |
| `center` | `boolean` | `true` | Aplica `mx-auto`. |
| `className` | `string` | - | Clases adicionales. |

## Divider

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
