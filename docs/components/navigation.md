# Navegación

Componentes para organizar secciones, rutas, páginas y flujos.

| Componente | Uso |
| --- | --- |
| `Tabs` | Paneles con pestañas. |
| `Accordion` | Secciones colapsables. |
| `Breadcrumb` | Ruta jerárquica. |
| `Pagination` | Navegación entre páginas. |
| `Stepper` | Progreso de un flujo guiado. |

## Tabs

```jsx
import { Tabs } from "quickit-ui";

<Tabs defaultValue="overview">
  <Tabs.List>
    <Tabs.Trigger value="overview">Resumen</Tabs.Trigger>
    <Tabs.Trigger value="settings">Ajustes</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">Resumen del proyecto.</Tabs.Content>
  <Tabs.Content value="settings">Preferencias.</Tabs.Content>
</Tabs>;
```

Props de `Tabs`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | - | Pestaña activa controlada/no controlada. |
| `onValueChange` | `(value: string) => void` | - | Callback al cambiar. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Dirección y navegación con flechas. |
| `activationMode` | `automatic \| manual` | `automatic` | `manual` requiere Enter/Espacio para activar. |
| `size` | `xs \| sm \| md \| lg \| xl \| 2xl` | `md` | Tamaño. |
| `color` | `QuickitSemanticColor` | `neutral` | Color del tab activo. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Tabs.List` | props de `div` | Contenedor de los triggers. |
| `Tabs.Trigger` | `value` (requerido), `disabled` | Botón de pestaña. |
| `Tabs.Content` | `value` (requerido), `forceMount` | Panel asociado. |

Notas:

- Las flechas usan `aria-activedescendant` con foco virtual; no muevas el foco real a los triggers manualmente.
- `forceMount` mantiene el contenido montado aunque no esté activo.
- `useTabs()` expone el contexto para subcomponentes personalizados.

## Accordion

```jsx
import { Accordion } from "quickit-ui";

<Accordion type="single" defaultValue="item-1" collapsible>
  <Accordion.Item value="item-1">
    <Accordion.Trigger>¿Qué incluye?</Accordion.Trigger>
    <Accordion.Content>Componentes, hooks y tokens.</Accordion.Content>
  </Accordion.Item>
</Accordion>;
```

Props de `Accordion`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `single` | Permite uno o varios abiertos. |
| `value` / `defaultValue` | `string \| string[] \| null` | - | Controlado/no controlado. |
| `onValueChange` | `(value) => void` | - | Callback al abrir/cerrar. |
| `collapsible` | `boolean` | `true` | Permite cerrar el item activo en modo single. |
| `clickOutside` | `boolean` | `false` | Cierra al hacer click fuera. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Accordion.Item` | `value` (requerido) | Sección. |
| `Accordion.Trigger` | props de `button` | Botón que abre/cierra. |
| `Accordion.Content` | `forceMount` | Panel colapsable. |

El contenido permanece montado para animar la apertura y el cierre.

## Breadcrumb

```jsx
import { Breadcrumb } from "quickit-ui";

<Breadcrumb>
  <Breadcrumb.List>
    <Breadcrumb.Item href="/">Inicio</Breadcrumb.Item>
    <Breadcrumb.Item href="/productos">Productos</Breadcrumb.Item>
    <Breadcrumb.Item current>Detalle</Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb>;
```

También puedes componer con primitives:

```jsx
<Breadcrumb>
  <Breadcrumb.List separator="/">
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/">Inicio</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Current>Detalle</Breadcrumb.Current>
    </Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb>
```

Props de `Breadcrumb.Item`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `href` | `string` | - | Convierte el item en enlace. |
| `current` | `boolean` | `false` | Marca la página actual con `aria-current="page"`. |
| `allowLink` | `boolean` | `false` | Fuerza el render como enlace. |
| `title` | `string` | - | Título nativo. |
| `linkVariant` | `default \| muted \| subtle` | `default` | Variante del enlace. |
| `underline` | `always \| hover \| none` | `hover` | Subrayado. |
| `contentClassName` | `string` | - | Clases del contenido. |

`Breadcrumb.List` acepta `separator` y `separatorClassName`. Los separadores se anuncian como decorativos.

## Pagination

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

## Stepper

```jsx
import { Stepper } from "quickit-ui";

<Stepper
  activeStep={1}
  color="primary"
  onStepChange={(index) => console.log(index)}
  steps={[
    { title: "Cuenta", description: "Datos básicos" },
    { title: "Pago", description: "Método de pago" },
    { title: "Confirmación" },
  ]}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `steps` | `StepperStep[]` | `[]` | Pasos en orden. |
| `activeStep` | `number` | `0` | Índice del paso actual (0-based). |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta de indicadores y líneas. |
| `onStepChange` | `(index: number) => void` | - | Habilita la navegación por click. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Disposición. |

Forma de `StepperStep`:

| Campo | Tipo | Uso |
| --- | --- | --- |
| `title` | `ReactNode` | Título del paso. |
| `description` | `ReactNode` | Texto de apoyo. |
| `clickable` | `boolean` | `false` impide el click en ese paso. |
| `id` | `string \| number` | Key estable. |

Accesibilidad: cada paso anuncia nombre, posición y estado (completado, actual o pendiente); el actual usa `aria-current="step"`. Sin `onStepChange` los pasos no son clicables.
