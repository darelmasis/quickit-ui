> Familia: Lógica declarativa | [Guía de familia](./logic.md) | [Índice de componentes](./README.md)

# RenderSwitch

Selecciona la primera rama `Match` cuyo `when` coincida con `value`.

```jsx
<RenderSwitch value={status} fallback={<Badge>Desconocido</Badge>}>
  <Match when="active">
    <Badge color="success">Activo</Badge>
  </Match>
  <Match when="paused">
    <Badge color="warning">Pausado</Badge>
  </Match>
  <Default>
    <Badge color="neutral">Sin estado</Badge>
  </Default>
</RenderSwitch>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` | `T` | requerido | Valor a comparar. |
| `children` | `ReactNode` | - | Ramas `Match` y, opcionalmente, `Default`. |
| `fallback` | `ReactNode \| ((value: T) => ReactNode)` | `null` | Render si ninguna rama coincide y no hay `Default`. |
