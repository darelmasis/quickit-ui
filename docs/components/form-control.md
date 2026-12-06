> Familia: Formularios | [Guía de familia](./forms.md) | [Índice de componentes](./README.md)

# FormControl

Coordina los ids accesibles y los estados de un campo.

```jsx
import { FormControl, Input, Label } from "quickit-ui";

<FormControl controlId="email" required invalid>
  <Label>Correo</Label>
  <Input type="email" placeholder="equipo@quickit.dev" />
  <FormControl.Description>Usa tu correo principal.</FormControl.Description>
  <FormControl.Message>El correo es obligatorio.</FormControl.Message>
</FormControl>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `controlId` | `string` | generado | Id del control asociado. |
| `id` | `string` | generado | Id del contenedor. |
| `invalid` | `boolean` | `false` | Marca el campo como inválido. |
| `disabled` | `boolean` | `false` | Propaga el estado deshabilitado. |
| `required` | `boolean` | `false` | Propaga el estado requerido. |

Subcomponentes:

| Subcomponente | Descripción |
| --- | --- |
| `FormControl.Description` | Texto de ayuda conectado con `aria-describedby`. |
| `FormControl.Message` | Mensaje de error; solo se renderiza si `invalid` es `true`. |
| `FormControl.ErrorMessage` | Alias de `FormControl.Message`. |

También se exportan `FormDescription` y `FormMessage` como alias sueltos.

`useFormControl()` devuelve el contexto (`controlId`, `invalid`, `disabled`, `required`, ids) para controles personalizados.
