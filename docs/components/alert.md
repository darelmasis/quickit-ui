> Familia: Datos y feedback | [Guía de familia](./data.md) | [Índice de componentes](./README.md)

# Alert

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
