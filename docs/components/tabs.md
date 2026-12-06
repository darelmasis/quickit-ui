> Familia: Navegación | [Guía de familia](./navigation.md) | [Índice de componentes](./README.md)

# Tabs

```jsx
import { Tabs } from "quickit-ui";

<Tabs defaultValue="overview">
  <Tabs.List>
    <Tabs.Trigger value="overview">Resumen</Tabs.Trigger>
    <Tabs.Trigger value="settings">Ajustes</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">Resumen del proyecto.</Tabs.Content>
  <Tabs.Content value="settings">Preferencias.</Tabs.Content>
</Tabs>;
```

Props de `Tabs`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | - | Pestaña activa controlada/no controlada. |
| `onValueChange` | `(value: string) => void` | - | Callback al cambiar. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Dirección y navegación con flechas. |
| `activationMode` | `automatic \| manual` | `automatic` | `manual` requiere Enter/Espacio para activar. |
| `size` | `xs \| sm \| md \| lg \| xl \| 2xl` | `md` | Tamaño. |
| `color` | `QuickitSemanticColor` | `neutral` | Color del tab activo. |

Subcomponentes:

| Subcomponente | Props | Uso |
| --- | --- | --- |
| `Tabs.List` | props de `div` | Contenedor de los triggers. |
| `Tabs.Trigger` | `value` (requerido), `disabled` | Botón de pestaña. |
| `Tabs.Content` | `value` (requerido), `forceMount` | Panel asociado. |

Notas:

- Las flechas usan `aria-activedescendant` con foco virtual; no muevas el foco real a los triggers manualmente.
- `forceMount` mantiene el contenido montado aunque no esté activo.
- `useTabs()` expone el contexto para subcomponentes personalizados.
