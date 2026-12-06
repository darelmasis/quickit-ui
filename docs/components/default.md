> Familia: Lógica declarativa | [Guía de familia](./logic.md) | [Índice de componentes](./README.md)

# Default

Rama por defecto de `RenderSwitch`.

| Prop | Tipo | Descripción |
| --- | --- | --- |
| `children` | `ReactNode \| ((value: T) => ReactNode)` | Contenido por defecto. |

Notas:

- Se usa solo si ninguna `Match` coincide.
- Tiene prioridad sobre `fallback`.
- Puede colocarse en cualquier posición; `RenderSwitch` la detecta por tipo.
