# Datos y feedback

Componentes para mostrar tablas, mensajes inline, estados vacíos y progreso.

| Componente | Uso |
| --- | --- |
| `DataTable` | Tabla con ordenación por columna y cabecera sticky. |
| `Alert` | Mensaje inline de estado o error. |
| `EmptyState` | Estado vacío con icono, título y acciones. |
| `Skeleton` | Placeholder de carga. |
| `Progress` | Barra de progreso determinada. |

## DataTable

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

## Alert

Mensaje inline con título, descripción, icono y acciones.

```jsx
import { Alert, Button } from "quickit-ui";

<Alert
  color="warning"
  title="Conexión inestable"
  description="Los cambios se guardarán cuando vuelva la conexión."
  dismissible
  onDismiss={(reason) => console.log(reason)}
>
  <Alert.Actions>
    <Button size="sm" variant="outline">
      Reintentar
    </Button>
  </Alert.Actions>
</Alert>;
```

También acepta la composición por props:

```jsx
<Alert
  color="danger"
  title="No se pudo guardar"
  description="Revisa los campos marcados."
  actions={<Button size="sm">Revisar</Button>}
/>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `color` | `neutral \| info \| success \| danger \| warning` | `neutral` | Semántica del mensaje. |
| `variant` | `soft \| outline` | `soft` | Tratamiento visual. |
| `title` | `ReactNode` | - | Título. |
| `description` | `ReactNode` | - | Descripción. |
| `actions` | `ReactNode` | - | Zona de acciones. |
| `icon` | `ReactNode` | sin icono | Icono. |
| `dismissible` | `boolean` | `false` | Muestra botón de cierre. |
| `dismissLabel` | `string` | localizado | Nombre accesible del cierre. |
| `dismissButtonProps` | `Partial<ButtonProps>` | - | Props del botón de cierre. |
| `open` / `defaultOpen` | `boolean` | `true` | Visibilidad controlada/no controlada. |
| `onOpenChange` | `(open: boolean) => void` | - | Callback de visibilidad. |
| `onDismiss` | `(reason: "manual" \| "auto") => void` | - | Callback al cerrarse. |
| `autoDismiss` | `number` | - | Milisegundos hasta el cierre automático. |
| `pauseOnHover` | `boolean` | `true` | Pausa el auto-cierre al hover o foco. |

Subcomponentes:

| Subcomponente | Uso |
| --- | --- |
| `Alert.Title` | Título accesible. |
| `Alert.Description` | Descripción asociada. |
| `Alert.Actions` | Contenedor de acciones. |

Notas:

- Si pasas `children`, se ignoran `title`, `description` y `actions` de las props; usa los subcomponentes.
- `danger` y `warning` usan `role="alert"` y `aria-live="assertive"`; el resto, `role="status"` y `aria-live="polite"`.
- `variant="ghost"` no existe en el runtime 1.9.1.

## EmptyState

Estado vacío con icono, título, descripción y acciones.

```jsx
import { Button, EmptyState } from "quickit-ui";

<EmptyState
  icon={<InboxIcon />}
  title="Sin mensajes"
  description="Cuando recibas mensajes aparecerán aquí."
>
  <EmptyState.Actions>
    <Button size="sm">Actualizar</Button>
  </EmptyState.Actions>
</EmptyState>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `align` | `center \| start` | `center` | Alineación del bloque. |
| `icon` | `ReactNode` | - | Icono superior. |
| `title` | `ReactNode` | - | Título. |
| `description` | `ReactNode` | - | Descripción. |
| `children` | `ReactNode` | - | Contenido adicional, normalmente `EmptyState.Actions`. |

Subcomponentes: `EmptyState.Icon`, `EmptyState.Title`, `EmptyState.Description` y `EmptyState.Actions`.

## Skeleton

Placeholder animado para contenido en carga.

```jsx
import { Skeleton } from "quickit-ui";

<Skeleton shape="circle" className="size-12" />
<Skeleton shape="line" className="w-2/3" />
<Skeleton shape="rect" animated={false} />
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `shape` | `line \| rect \| circle` | `line` | Forma base. |
| `animated` | `boolean` | `true` | Aplica `animate-pulse`. |
| `className` | `string` | - | Tamaño y ajustes finales. |

Notas:

- El componente aplica `aria-hidden="true"`; el estado de carga debe anunciarse en el contenedor.
- El tamaño final se controla con `className` (`h-*`, `w-*`, `size-*`).

## Progress

Barra de progreso determinada.

```jsx
import { Progress } from "quickit-ui";

<Progress value={64} valueText="64 % completado" />

<Progress
  value={3}
  min={0}
  max={5}
  size="sm"
  color="success"
  valueText="3 de 5 pasos"
/>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` | `number` | `0` | Valor actual; se recorta a `[min, max]`. |
| `min` / `max` | `number` | `0` / `100` | Rango. |
| `size` | `sm \| md \| lg` | `md` | Grosor de la barra. |
| `color` | `QuickitSemanticColor` | `neutral` | Color del relleno. |
| `valueText` | `string` | - | Texto accesible del valor (`aria-valuetext`). |

Notas:

- Usa `role="progressbar"` con `aria-valuenow`, `aria-valuemin` y `aria-valuemax`.
- No tiene prop `label`; si necesitas texto visible, colócalo fuera del componente.
- Con `value` no finito se usa `min`.
- Si `max <= min`, el porcentaje es `0`.
