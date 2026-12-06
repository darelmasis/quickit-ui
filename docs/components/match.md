> Familia: Lógica declarativa | [Guía de familia](./logic.md) | [Índice de componentes](./README.md)

# Match

Rama de `RenderSwitch`.

Props:

| Prop | Tipo | Descripción |
| --- | --- | --- |
| `when` | `T \| readonly T[] \| ((value: T) => boolean)` | Criterio de coincidencia. |
| `children` | `ReactNode \| ((value: T) => ReactNode)` | Contenido de la rama. |

Reglas de coincidencia:

- Valor simple: `Object.is(when, value)`.
- Array: coincide si algún elemento cumple `Object.is`.
- Función: coincide si devuelve un valor verdadero al recibir `value`.
