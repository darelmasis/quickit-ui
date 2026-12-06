> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# Range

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
