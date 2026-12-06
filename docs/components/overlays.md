# Overlays

Capas flotantes, diálogos y notificaciones.

| Componente | Uso |
| --- | --- |
| `Modal` | Diálogo modal centrado. |
| `Drawer` | Panel lateral o inferior. |
| `Dropdown` | Menú de acciones. |
| `Popover` | Contenido contextual informativo o interactivo. |
| `Tooltip` | Ayuda breve no interactiva. |
| `Toaster` | Notificaciones globales. |

## Modal

```jsx
import { Button, Modal } from "quickit-ui";

<Modal>
  <Modal.Trigger asChild>
    <Button>Abrir</Button>
  </Modal.Trigger>
  <Modal.Content>
    <Modal.Header>
      <Modal.Title>Confirmar</Modal.Title>
    </Modal.Header>
    <Modal.Body>Esta acción no se puede deshacer.</Modal.Body>
    <Modal.Actions>
      <Modal.Action variant="outline">Cancelar</Modal.Action>
      <Modal.Action color="danger">Eliminar</Modal.Action>
    </Modal.Actions>
  </Modal.Content>
</Modal>;
```

Props de `Modal`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | `boolean` | `false` | Controlado/no controlado. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback de visibilidad. |
| `closeOnEscape` | `boolean` | `true` | Cierra con Escape. |
| `outsideClick` | `boolean` | `true` | Cierra al hacer click fuera. |
| `showCloseButton` | `boolean` | `true` | Muestra el botón de cierre. |
| `blockingOverlay` | `boolean` | `true` | Si es `false`, el backdrop no intercepta clicks. |
| `maxWidth` | `string` | `"max-w-md"` | Ancho máximo de la superficie. |
| `onBeforeClose` | `() => boolean \| Promise<boolean \| void> \| void` | - | Permite cancelar el cierre. |
| `zIndex` | `number` | interno | Orden de apilado. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Modal.Trigger` | `as`, `asChild`, `disabled` | Abre el modal. |
| `Modal.Content` | props de `div` | Superficie del diálogo. |
| `Modal.Header` | props de `div` | Cabecera. |
| `Modal.Title` | `centered` | Título accesible. |
| `Modal.Body` | props de `div` | Contenido; se registra como descripción accesible. |
| `Modal.Actions` | `placement: start \| center \| end` | Zona de acciones. |
| `Modal.Action` | props de `Button` + `closeOnClick` | Botón que puede cerrar. |

No existen `Modal.Description` ni `Modal.Cancel`: usa `Modal.Body` y `Modal.Action`.

`useModal()` permite cerrar el modal desde descendientes profundos.

## Drawer

```jsx
import { Button, Drawer } from "quickit-ui";

<Drawer placement="right" size="24rem">
  <Drawer.Trigger asChild>
    <Button>Abrir panel</Button>
  </Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Filtros</Drawer.Title>
    </Drawer.Header>
    <Drawer.Body>Contenido del panel.</Drawer.Body>
    <Drawer.Actions>
      <Drawer.Action closeOnClick>Aplicar</Drawer.Action>
    </Drawer.Actions>
  </Drawer.Content>
</Drawer>;
```

Props de `Drawer`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | `boolean` | `false` | Controlado/no controlado. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback de visibilidad. |
| `placement` | `right \| left \| bottom \| top` | `right` | Lado de aparición. |
| `size` | `string` | interno | Ancho o alto según el lado. |
| `closeOnEscape` | `boolean` | `true` | Cierra con Escape. |
| `outsideClick` | `boolean` | `true` | Cierra al hacer click fuera. |
| `showCloseButton` | `boolean` | `true` | Botón de cierre. |
| `onBeforeClose` | `() => boolean \| Promise<boolean \| void> \| void` | - | Cancela el cierre. |
| `zIndex` | `number` | interno | Orden de apilado. |

Subcomponentes: `Drawer.Trigger`, `Content`, `Header`, `Title`, `Body`, `Actions` y `Action`, con la misma lógica que `Modal`.

## Dropdown

```jsx
import { Button, Dropdown } from "quickit-ui";

<Dropdown showArrow arrowPosition="center">
  <Dropdown.Trigger asChild>
    <Button variant="outline">Opciones</Button>
  </Dropdown.Trigger>
  <Dropdown.Content>
    <Dropdown.Item onSelect={() => {}}>Editar</Dropdown.Item>
    <Dropdown.Separator />
    <Dropdown.Item variant="danger">Eliminar</Dropdown.Item>
  </Dropdown.Content>
</Dropdown>;
```

Props de `Dropdown`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `open` / `defaultOpen` | `boolean` | `false` | Controlado/no controlado. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback. |
| `trigger` | `click \| hover` | `click` | Forma de apertura. |
| `placement` | `string` | `bottom-start` | Posición preferida. |
| `showArrow` | `boolean` | `false` | Flecha del panel. |
| `arrowPosition` | `left \| center \| right` | `center` | Posición horizontal de la flecha. |
| `closeOnClickOutside` | `boolean` | `true` | Cierra al click fuera. |
| `closeOnScroll` | `boolean` | - | Cierra al hacer scroll. |
| `offsetX` | `number` | - | Desplazamiento horizontal. |
| `collisionPadding` | `number` | - | Margen contra bordes. |
| `usePortal` | `boolean` | `true` | Renderiza en portal. |
| `color` | `string` | - | Paleta del panel. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Dropdown.Trigger` | `asChild` | Disparador. |
| `Dropdown.Content` | props de `div` | Panel flotante. |
| `Dropdown.Item` | `as`, `href`, `disabled`, `variant: default \| danger`, `closeOnClick` | Acción o enlace. |
| `Dropdown.Separator` | props de `div` | Separador. |

Las opciones usan foco virtual: no muevas el foco real a cada item.

## Popover

```jsx
import { Button, Popover } from "quickit-ui";

<Popover
  trigger="click"
  interactive
  content={<Button size="sm">Acción</Button>}
>
  <Button variant="outline">Abrir</Button>
</Popover>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `content` | `ReactNode` | requerido | Contenido del panel. |
| `trigger` | `hover \| click \| manual` | `hover` | Forma de apertura. |
| `open` / `onOpenChange` | `boolean` / callback | - | Controlado. |
| `interactive` | `boolean` | `false` | Permite contenido accionable y foco. |
| `placement` | `string` | `bottom` | Posición preferida. |
| `offset` | `number` u objeto | - | Separación. |
| `showArrow` | `boolean` | `true` | Flecha. |
| `arrowPosition` | `left \| center \| right` | `center` | Posición de la flecha. |
| `autoCloseMs` | `number` | - | Cierre automático. |
| `hoverDelayPreset` | `fast \| normal \| slow` | `normal` | Retardo en hover. |
| `disableFlip` | `boolean` | `false` | Evita el cambio de lado automático. |
| `usePortal` | `boolean` | `true` | Portal. |
| `color` | `default \| QuickitSemanticColor` | `default` | Paleta del panel. |
| `zIndex` | `number` | interno | Apilado. |
| `asChild` | `boolean` | `false` | Usa el hijo como trigger. |

Para contenido interactivo usa `interactive`, `trigger="click"` o `trigger="manual"`.

## Tooltip

```jsx
import { Button, Tooltip } from "quickit-ui";

<Tooltip content="Crear nuevo elemento">
  <Button shape="circle" aria-label="Agregar">+</Button>
</Tooltip>;
```

`Tooltip` acepta las mismas props que `Popover` excepto `autoCloseMs`, `interactive` y `trigger`. Está pensado para texto breve y no interactivo; si necesitas acciones, usa `Popover`.

## Toaster

Sistema de notificaciones con API imperativa.

```jsx
import { Toaster, toast, dismiss } from "quickit-ui";

export function App() {
  return (
    <>
      <Toaster position="bottom-right" />
      <Button
        onClick={() => toast({ title: "Guardado", kind: "success" })}
      >
        Guardar
      </Button>
    </>
  );
}

const id = toast("Guardado");
toast({ title: "No se pudo guardar", kind: "error" });
dismiss();      // cierra todos
dismiss(id);    // cierra uno
```

Props de `Toaster`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `position` | `top-left \| top-right \| bottom-left \| bottom-right` | `bottom-right` | Esquina del stack. |
| `visibleToasts` | `number` | `3` | Máximo visible en colapsado. |
| `gap` | `number \| { collapsed, expanded }` | interno | Separación. |
| `expandOnHover` | `boolean` | `true` | Expande y pausa al hover/foco. |
| `showCloseButton` | `boolean` | `true` | Botón de cierre. |
| `defaultIcon` | `ReactNode` | - | Icono por defecto. |
| `icons` | `{ loading, success, error, default }` | - | Iconos por kind. |
| `toastClassName` | `string` | - | Clases de cada tarjeta. |

Opciones de `toast`:

| Opción | Tipo | Uso |
| --- | --- | --- |
| `title` | `string` | Título. |
| `description` | `ReactNode` | Detalle. |
| `kind` | `default \| loading \| success \| error` | Estilo e icono. |
| `duration` | `number` | `0` u omitido: sin auto-cierre. |
| `action` | `{ label, onClick }` | Acción. |
| `icon` | `ReactNode` | Icono propio. |
| `id` | `string` | Id manual. |

`toast.promise(promise, { loading, success, error })` devuelve un id y actualiza el mismo toast.

Notas:

- Monta un solo `Toaster` por aplicación.
- No existen `toast.success()` ni `toast.error()`; usa `kind`.
- Tampoco existe `kind: "info"`; usa `default` con `icon`.
