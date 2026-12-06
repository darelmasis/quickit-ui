> Familia: Lógica declarativa | [Guía de familia](./logic.md) | [Índice de componentes](./README.md)

# For

Itera sobre arrays, `Set`, `Map`, strings o cualquier `Iterable`.

```jsx
<For each={users} fallback={<p>No hay usuarios.</p>}>
  {(user, index) => (
    <UserChip key={user.id} name={user.name} />
  )}
</For>;

<For each={tags}>
  {(tag) => <Badge key={tag}>{tag}</Badge>}
</For>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `each` | `Iterable<T> \| null` | - | Colección a recorrer. |
| `children` | `(item: T, index: number) => ReactNode` | - | Render de cada elemento. |
| `fallback` | `ReactNode \| ((items: T[]) => ReactNode)` | `null` | Render cuando la colección está vacía. |

Notas:

- `each` se convierte a array con `Array.from` cuando no es un array.
- `null` y `undefined` se tratan como colección vacía.
- Si `children` no es una función, se renderiza tal cual aunque haya elementos; no es el uso recomendado.
- El `fallback` recibe el array vacío (`[]`).
- `For` devuelve un fragmento: asigna `key` al elemento raíz que devuelvas.
