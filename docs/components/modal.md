> Familia: Overlays | [Guía de familia](./overlays.md) | [Índice de componentes](./README.md)

# Modal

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
