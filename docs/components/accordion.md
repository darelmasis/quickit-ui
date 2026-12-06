> Familia: Navegación | [Guía de familia](./navigation.md) | [Índice de componentes](./README.md)

# Accordion

```jsx
import { Accordion } from "quickit-ui";

<Accordion type="single" defaultValue="item-1" collapsible>
  <Accordion.Item value="item-1">
    <Accordion.Trigger>¿Qué incluye?</Accordion.Trigger>
    <Accordion.Content>Componentes, hooks y tokens.</Accordion.Content>
  </Accordion.Item>
</Accordion>;
```

Props de `Accordion`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `type` | `single \| multiple` | `single` | Permite uno o varios abiertos. |
| `value` / `defaultValue` | `string \| string[] \| null` | - | Controlado/no controlado. |
| `onValueChange` | `(value) => void` | - | Callback al abrir/cerrar. |
| `collapsible` | `boolean` | `true` | Permite cerrar el item activo en modo single. |
| `clickOutside` | `boolean` | `false` | Cierra al hacer click fuera. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Accordion.Item` | `value` (requerido) | Sección. |
| `Accordion.Trigger` | props de `button` | Botón que abre/cierra. |
| `Accordion.Content` | `forceMount` | Panel colapsable. |

El contenido permanece montado para animar la apertura y el cierre.
