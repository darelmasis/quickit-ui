> Familia: Overlays | [Guía de familia](./overlays.md) | [Índice de componentes](./README.md)

# Toaster

Sistema de notificaciones con API imperativa.

```jsx
import { Toaster, toast, dismiss } from "quickit-ui";

export function App() {
  return (
    <>
      <Toaster position="bottom-right" />
      <Button
        onClick={() => toast({ title: "Guardado", kind: "success" })}
      >
        Guardar
      </Button>
    </>
  );
}

const id = toast("Guardado");
toast({ title: "No se pudo guardar", kind: "error" });
dismiss();      // cierra todos
dismiss(id);    // cierra uno
```

Props de `Toaster`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `position` | `top-left \| top-right \| bottom-left \| bottom-right` | `bottom-right` | Esquina del stack. |
| `visibleToasts` | `number` | `3` | Máximo visible en colapsado. |
| `gap` | `number \| { collapsed, expanded }` | interno | Separación. |
| `expandOnHover` | `boolean` | `true` | Expande y pausa al hover/foco. |
| `showCloseButton` | `boolean` | `true` | Botón de cierre. |
| `defaultIcon` | `ReactNode` | - | Icono por defecto. |
| `icons` | `{ loading, success, error, default }` | - | Iconos por kind. |
| `toastClassName` | `string` | - | Clases de cada tarjeta. |

Opciones de `toast`:

| Opción | Tipo | Uso |
| --- | --- | --- |
| `title` | `string` | Título. |
| `description` | `ReactNode` | Detalle. |
| `kind` | `default \| loading \| success \| error` | Estilo e icono. |
| `duration` | `number` | `0` u omitido: sin auto-cierre. |
| `action` | `{ label, onClick }` | Acción. |
| `icon` | `ReactNode` | Icono propio. |
| `id` | `string` | Id manual. |

`toast.promise(promise, { loading, success, error })` devuelve un id y actualiza el mismo toast.

Notas:

- Monta un solo `Toaster` por aplicación.
- No existen `toast.success()` ni `toast.error()`; usa `kind`.
- Tampoco existe `kind: "info"`; usa `default` con `icon`.
