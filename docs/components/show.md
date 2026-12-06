> Familia: Lógica declarativa | [Guía de familia](./logic.md) | [Índice de componentes](./README.md)

# Show

Renderiza `children` cuando `when` es verdadero; si no, `fallback`.

```jsx
<Show when={user} fallback={<p>Inicia sesión para continuar.</p>}>
  <p>Hola, {user.name}</p>
</Show>;

<Show when={count > 0}>
  {(value) => <strong>{value} resultados</strong>}
</Show>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `when` | `T` | requerido | Valor evaluado por su veracidad. |
| `children` | `ReactNode \| ((value: T) => ReactNode)` | - | Contenido si `when` es verdadero. |
| `fallback` | `ReactNode \| ((value: T) => ReactNode)` | `null` | Contenido alternativo. |

Notas:

- `when` usa la veracidad de JavaScript: `0`, `""`, `false`, `null` y `undefined` caen en `fallback`.
- Si `children` o `fallback` son funciones, reciben el valor de `when` (ya truthy en `children`, el valor original en `fallback`).
- Es un componente, no un operador: se evalúa como `{when ? children : fallback}`.
