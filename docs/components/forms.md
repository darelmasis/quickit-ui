# Formularios

Componentes de entrada, selección y validación.

| Componente | Uso |
| --- | --- |
| `FormControl` | Agrupa label, control, descripción y mensaje. |
| `Label` | Etiqueta accesible. |
| `Input` | Campo de una línea. |
| `InputGroup` | Compone inputs, addons y acciones. |
| `Textarea` | Campo multilínea. |
| `Select` | Selector con panel flotante. |
| `DatePicker` | Fecha o rango de fechas. |
| `TimePicker` | Hora con controles incrementales. |
| `Checkbox` | Selección booleana. |
| `Radio` | Selección exclusiva. |
| `Switch` | Toggle visual. |
| `Range` | Slider simple o doble. |

## FormControl

Coordina los ids accesibles y los estados de un campo.

```jsx
import { FormControl, Input, Label } from "quickit-ui";

<FormControl controlId="email" required invalid>
  <Label>Correo</Label>
  <Input type="email" placeholder="equipo@quickit.dev" />
  <FormControl.Description>Usa tu correo principal.</FormControl.Description>
  <FormControl.Message>El correo es obligatorio.</FormControl.Message>
</FormControl>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `controlId` | `string` | generado | Id del control asociado. |
| `id` | `string` | generado | Id del contenedor. |
| `invalid` | `boolean` | `false` | Marca el campo como inválido. |
| `disabled` | `boolean` | `false` | Propaga el estado deshabilitado. |
| `required` | `boolean` | `false` | Propaga el estado requerido. |

Subcomponentes:

| Subcomponente | Descripción |
| --- | --- |
| `FormControl.Description` | Texto de ayuda conectado con `aria-describedby`. |
| `FormControl.Message` | Mensaje de error; solo se renderiza si `invalid` es `true`. |
| `FormControl.ErrorMessage` | Alias de `FormControl.Message`. |

También se exportan `FormDescription` y `FormMessage` como alias sueltos.

`useFormControl()` devuelve el contexto (`controlId`, `invalid`, `disabled`, `required`, ids) para controles personalizados.

## Label

```jsx
import { Label } from "quickit-ui";

<Label htmlFor="email">Correo</Label>
<Label requiredIndicator="*" htmlFor="name">Nombre</Label>
<Label optional htmlFor="phone">Teléfono</Label>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `htmlFor` | `string` | - | Id del control. |
| `optional` | `boolean` | `false` | Muestra el texto de opcional. |
| `requiredIndicator` | `ReactNode \| false` | `"*"` | Indicador de requerido; `false` lo oculta. |
| `size` | `sm \| md` | `md` | Tamaño. |

Dentro de `FormControl`, el `required` del contexto activa el indicador automáticamente.

## Input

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

## InputGroup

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

## Textarea

```jsx
import { Textarea } from "quickit-ui";

<Textarea placeholder="Notas" minRows={4} />
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md \| lg \| xl \| 2xl` | `md` | Tamaño y tipografía. |
| `shape` | `square \| pill` | `square` | Radio. |
| `minRows` | `number` | - | Filas iniciales si no pasas `rows`. |
| `rows` | `number` | - | Atributo nativo. |
| `invalid` / `required` / `disabled` | `boolean` | `false` | Estados. |

`minRows` no activa autosize; solo define el alto inicial.

## Select

Selector composable con panel flotante.

```jsx
import { Select } from "quickit-ui";

<Select
  placeholder="Elige una opción"
  defaultValue="docs"
  onValueChange={(value) => console.log(value)}
>
  <option value="docs">Docs</option>
  <option value="tokens">Tokens</option>
</Select>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string \| number` | - | Controlado/no controlado. |
| `onValueChange` | `(value: string) => void` | - | Callback semántico. |
| `onChange` | `(event) => void` | - | Evento compatible con formularios. |
| `name` | `string` | - | Hidden input. |
| `placeholder` | `ReactNode` | localizado | Texto sin valor. |
| `maxHeight` | `string` | `max-h-72 sm:max-h-96` | Altura máxima del panel. |
| `emptyText` | `string` | localizado | Texto sin opciones. |
| `loading` | `boolean` | `false` | Estado de carga. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md \| lg` | `md` | Tamaño. |
| `shape` | `QuickitButtonShape` | `square` | Radio. |
| `invalid` / `required` / `disabled` | `boolean` | `false` | Estados. |
| `usePortal` | `boolean` | `true` | Renderiza el panel en portal. |

## DatePicker

```jsx
import { DatePicker } from "quickit-ui";

<DatePicker
  name="startDate"
  defaultValue={new Date()}
  onChange={(date) => console.log(date)}
/>;

<DatePicker
  selectionMode="between"
  onChange={(range) => console.log(range.from, range.to)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `Date \| string \| number` o `{ from, to }` | - | Según `selectionMode`. |
| `selectionMode` | `single \| between` | `single` | Fecha única o rango. |
| `onChange` | `(date) => void` o `(range) => void` | - | En rango, `to` es `null` hasta completar. |
| `minDate` / `maxDate` | `Date \| string \| number` | - | Límites. |
| `calendarColor` | `QuickitSemanticColor` | color del campo | Acento del calendario. |
| `dateStyle` | `short \| long \| full` | `long` | Formato visible con `Intl`. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta del campo. |
| `size` | `sm \| md \| lg` | `md` | Tamaño. |
| `name` | `string` | - | Hidden input. |
| `placeholder` | `string` | localizado | Texto sin valor. |

En `between`, el primer click define `from`; el segundo completa `to`. Si el segundo es anterior, la librería ordena el rango.

## TimePicker

Selector de hora con controles de incremento/decremento.

```jsx
import { TimePicker } from "quickit-ui";

<TimePicker
  defaultValue="09:30"
  minuteStep={15}
  hourCycle="24h"
  dialogLabel="Elige una hora"
  cancelLabel="Cancelar"
  applyLabel="Aplicar"
  onChange={(value) => console.log(value)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `Date \| string \| number` | - | Se normaliza a `HH:mm`. |
| `onChange` | `(value: string \| null) => void` | - | Devuelve `HH:mm` o `null` al limpiar. |
| `hourCycle` | `12h \| 24h` | `12h` | En 12h muestra AM/PM. |
| `minuteStep` | `number` | `5` | Intervalo de minutos. |
| `minTime` / `maxTime` | `Date \| string \| number` | - | Ventana permitida. |
| `clearButton` | `boolean` | `true` | Botón limpiar. |
| `clearButtonLabel` | `string` | localizado | Nombre accesible. |
| `dialogLabel` | `string` | localizado | Nombre del diálogo. |
| `cancelLabel` / `applyLabel` | `string` | localizados | Acciones. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md \| lg` | `md` | Tamaño. |
| `name` | `string` | - | Hidden input. |

Los cambios se confirman con «Aplicar». «Ahora» aplica la hora actual redondeada a `minuteStep`. La flecha del popover está desactivada.

## Checkbox

```jsx
import { Checkbox } from "quickit-ui";

<Checkbox
  label="Acepto los términos"
  defaultChecked
  onCheckedChange={(checked, event) => console.log(checked, event)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | - | Controlado/no controlado. |
| `onCheckedChange` | `(checked, event) => void` | - | Callback semántico. |
| `onChange` | `ChangeEventHandler` | - | Evento nativo. |
| `label` | `ReactNode` | - | Label integrado. |
| `name` / `value` | `string` | - | Formularios. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md` | `md` | Tamaño. |
| `invalid` / `required` / `disabled` | `boolean` | `false` | Estados. |
| `containerClassName` / `labelClassName` | `string` | - | Clases del wrapper y label. |

## Radio

```jsx
import { Radio } from "quickit-ui";

<Radio name="plan" value="pro" label="Pro" />
<Radio name="plan" value="team" label="Team" />
```

Comparte props con `Checkbox` (`checked`, `onCheckedChange`, `label`, `name`, `value`, `color`, `size`, estados). Usa el mismo `name` para opciones mutuamente excluyentes.

## Switch

```jsx
import { Switch } from "quickit-ui";

<Switch
  label="Notificaciones"
  name="notifications"
  onCheckedChange={(checked, event) => console.log(checked, event)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | - | Controlado/no controlado. |
| `onCheckedChange` | `(checked, event) => void` | - | Callback semántico. |
| `onChange` | `(event) => void` | - | Evento compatible. |
| `label` | `ReactNode` | - | Label integrado. |
| `name` / `value` | `string` | - | Si pasas `name`, añade un checkbox oculto para submit. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
| `size` | `sm \| md` | `md` | Tamaño. |
| `invalid` / `required` / `disabled` | `boolean` | `false` | Estados. |

Usa `role="switch"` y `aria-checked` internamente.

## Range

```jsx
import { Range } from "quickit-ui";

<Range defaultValue={40} min={0} max={100} />;

<Range
  range
  name="priceMin"
  endName="priceMax"
  defaultValue={[20, 80]}
  startLabel="Precio mínimo"
  endLabel="Precio máximo"
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `range` | `boolean` | `false` | Activa dos thumbs. |
| `value` / `defaultValue` | `number` o `[start, end]` | - | Controlado/no controlado. |
| `onValueChange` | `(value) => void` | - | Devuelve número o tupla. |
| `onChange` | `ChangeEventHandler` | - | Evento del input interno. |
| `name` | `string` | - | En simple serializa el valor; en doble, el inicio. |
| `startName` | `string` | - | Hidden input inicial en doble. |
| `endName` | `string` | `${name}End` | Hidden input final. |
| `startLabel` / `endLabel` | `ReactNode` | - | Nombres accesibles de los thumbs. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Dirección. |
| `allowWheel` | `boolean` | `true` | Permite rueda del ratón. |
| `showValueTooltip` | `boolean` | `true` | Tooltip del valor. |
| `tooltipFormatter` | `(value, thumb) => ReactNode` | - | Formatea el tooltip. |
| `getAriaValueText` | `(value, thumb) => string` | - | Texto accesible del valor. |
| `tooltipPlacement` / `tooltipOffset` / `tooltipCrossOffset` | varios | - | Posición del tooltip. |
| `tooltipHideDelay` | `number` | - | Retardo de ocultación. |
| `size` | `sm \| md \| lg` | `md` | Tamaño. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta. |
