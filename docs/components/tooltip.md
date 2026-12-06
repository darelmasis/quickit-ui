> Familia: Overlays | [Guía de familia](./overlays.md) | [Índice de componentes](./README.md)

# Tooltip

```jsx
import { Button, Tooltip } from "quickit-ui";

<Tooltip content="Crear nuevo elemento">
  <Button shape="circle" aria-label="Agregar">+</Button>
</Tooltip>;
```

`Tooltip` acepta las mismas props que `Popover` excepto `autoCloseMs`, `interactive` y `trigger`. Está pensado para texto breve y no interactivo; si necesitas acciones, usa `Popover`.
