> Familia: Overlays | [Guía de familia](./overlays.md) | [Índice de componentes](./README.md)

# Drawer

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
