> Familia: Datos y feedback | [Guía de familia](./data.md) | [Índice de componentes](./README.md)

# DataTable

Tabla de datos con ordenación opcional y estados de carga y vacío.

```jsx
import { DataTable } from "quickit-ui";

const columns = [
  { key: "name", header: "Nombre", sortable: true },
  { key: "email", header: "Correo" },
  {
    key: "role",
    header: "Rol",
    sortable: true,
    align: "right",
    render: (row) => <span>{row.role}</span>,
  },
];

<DataTable
  caption="Usuarios del equipo"
  columns={columns}
  data={users}
  rowKey={(row) => row.id}
  defaultSort={{ column: "name", dir: "asc" }}
  onSortChange={(sort) => console.log(sort)}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `columns` | `readonly DataTableColumn<Row>[]` | `[]` | Definición de columnas. |
| `data` | `readonly Row[]` | `[]` | Filas. |
| `caption` | `string` | - | Descripción accesible; se renderiza como `caption` solo para lectores de pantalla. |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta de la tabla. |
| `sort` / `defaultSort` | `DataTableSortState \| null` | `null` | Orden controlado/no controlado. |
| `onSortChange` | `(sort: DataTableSortState \| null) => void` | - | Notifica el nuevo orden. |
| `rowKey` | `(row, index) => React.Key` | `row.id ?? index` | Key de cada fila. |
| `loading` | `boolean` | `false` | Muestra 5 filas de skeleton. |
| `emptyText` | `string` | localizado | Texto cuando no hay filas. |
| `stickyHeader` | `boolean` | `true` | Cabecera fija al hacer scroll. |
| `className` | `string` | - | Clases del contenedor con scroll horizontal. |

Forma de `DataTableColumn`:

| Campo | Tipo | Uso |
| --- | --- | --- |
| `key` | `string` | Identificador y acceso por defecto a `row[key]`. |
| `header` | `ReactNode` | Texto de cabecera. |
| `accessor` | `(row) => unknown` | Valor usado para ordenar. |
| `render` | `(row, rowIndex) => ReactNode` | Celda personalizada. |
| `sortable` | `boolean` | Habilita el botón de ordenación. |
| `align` | `left \| center \| right` | Alineación de cabecera y celdas. |
| `headerClassName` / `cellClassName` | `string` | Clases adicionales. |

Forma de `DataTableSortState`:

```ts
{ column: string; dir: "asc" | "desc" }
```

Notas:

- Cada click en una columna ordenable cicla `asc` → `desc` → sin orden.
- La ordenación es local: números con resta, texto con `localeCompare`, `null`/`undefined` al final.
- `aria-sort` se aplica solo a columnas `sortable`.
- Si `sort` está definido, el componente es controlado y no cambia su estado interno.
