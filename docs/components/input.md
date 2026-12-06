> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# Input

```jsx
import { Input } from "quickit-ui";

<Input placeholder="Buscar" type="search" />
<Input type="password" passwordToggle />
<Input type="number" numberButtons />
<Input leftElement={<SearchIcon />} placeholder="Con icono" />
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta del campo. |
| `size` | `sm \| md \| lg` | `md` | Tamaño. |
| `shape` | `square \| pill` | `square` | Radio visual. |
| `invalid` | `boolean` | `false` | Estado de error. |
| `required` | `boolean` | `false` | Estado requerido. |
| `clearButton` | `boolean` | auto en `type="search"` | Botón para limpiar. |
| `clearButtonLabel` | `string` | localizado | Nombre accesible del botón limpiar. |
| `clearIcon` | `ReactNode` | icono interno | Icono del botón limpiar. |
| `onClear` | `() => void` | - | Callback al limpiar. |
| `passwordToggle` | `boolean` | auto en `type="password"` | Muestra/oculta contraseña. |
| `showPasswordLabel` / `hidePasswordLabel` | `string` | localizados | Nombres accesibles. |
| `showPasswordIcon` / `hidePasswordIcon` | `ReactNode` | iconos internos | Iconos del toggle. |
| `defaultPasswordVisible` | `boolean` | `false` | Estado inicial visible. |
| `onPasswordVisibilityChange` | `(visible: boolean) => void` | - | Callback del toggle. |
| `numberButtons` | `boolean` | `false` | Botones +/- en tipos numéricos. |
| `numberLayout` | `horizontal \| vertical` | `horizontal` | Disposición de los botones numéricos. |
| `incrementLabel` / `decrementLabel` | `string` | localizados | Nombres accesibles. |
| `onIncrement` / `onDecrement` | `() => void` | - | Callbacks de los botones numéricos. |
| `leftElement` / `rightElement` | `ReactNode` | - | Contenido lateral dentro del campo. |
| `actionShape` | `square \| circle` | `circle` | Forma de las acciones internas. |

Para addons y acciones acopladas usa `InputGroup`, no props de `Input`.
