> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# InputGroup

Contenedor para componer campos, addons y acciones.

```jsx
import {
  Input,
  InputGroup,
  InputGroupAction,
  InputGroupAddon,
} from "quickit-ui";

<InputGroup attached shape="pill">
  <InputGroupAddon align="inline-start">https://</InputGroupAddon>
  <Input placeholder="quickit.dev" />
  <InputGroupAction variant="outline">Ir</InputGroupAction>
</InputGroup>;
```

Props de `InputGroup`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `attached` | `boolean` | `false` | Une visualmente los hijos. |
| `layout` | `inline \| grid` | `inline` | Disposición. |
| `columns` | `number \| string` | - | Columnas en modo grid. |
| `fullWidth` | `boolean` | `false` | Ocupa el ancho disponible. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta heredada. |
| `shape` | `square \| pill` | `square` | Radio heredado. |
| `size` | `sm \| md \| lg` | `md` | Tamaño heredado. |

Subcomponentes:

| Subcomponente | Props principales | Uso |
| --- | --- | --- |
| `InputGroup.Item` | `grow`, `span` | Celda del layout. |
| `InputGroup.Addon` | `align`, `color`, `shape`, `size` | Texto o contenido auxiliar. |
| `InputGroup.Action` | `variant`, `color`, `shape`, `size`, `activeMotion` | Botón integrado. |

`Input`, `Textarea`, `Select` y `TimePicker` heredan `color`, `shape` y `size` del contexto.
