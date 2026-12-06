# Lógica declarativa

Helpers para renderizar condicionales, listas y ramas sin escribir `&&`, `map` o cadenas de `if` dentro del JSX.

| Componente | Uso |
| --- | --- |
| `Show` | Render condicional con fallback. |
| `For` | Iteración sobre cualquier `Iterable` con fallback. |
| `RenderSwitch` | Selección de rama por valor. |
| `Match` | Rama de `RenderSwitch`. |
| `Default` | Rama por defecto de `RenderSwitch`. |

```jsx
import { Default, For, Match, RenderSwitch, Show } from "quickit-ui";
```

## Show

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

## For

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

## RenderSwitch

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

## Match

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

## Default

Rama por defecto de `RenderSwitch`.

| Prop | Tipo | Descripción |
| --- | --- | --- |
| `children` | `ReactNode \| ((value: T) => ReactNode)` | Contenido por defecto. |

Notas:

- Se usa solo si ninguna `Match` coincide.
- Tiene prioridad sobre `fallback`.
- Puede colocarse en cualquier posición; `RenderSwitch` la detecta por tipo.

## Orden de evaluación

1. `RenderSwitch` recorre los hijos en orden.
2. Si encuentra una `Match` que coincide, renderiza esa rama y termina.
3. Si no hay coincidencias, usa `Default`.
4. Si tampoco hay `Default`, usa `fallback`.
5. Si no hay nada, renderiza `null`.

## Buenas prácticas

- Usa `Show` para condiciones simples y `RenderSwitch` para tres o más ramas.
- Usa `For` cuando necesites el índice o un fallback; para listas triviales, `map` sigue siendo válido.
- No mezcles `RenderSwitch` con otros hijos que no sean `Match` o `Default`: se ignoran.
- Mantén los textos de fallback en español.
- No uses estos helpers para lógica con efectos secundarios; son puramente de render.
