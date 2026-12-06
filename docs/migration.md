# Guía de migración

Esta guía se basa en los cambios registrados en [CHANGELOG.md](../CHANGELOG.md). La versión actual del paquete es `1.9.1`. No se atribuye una fecha de migración a cambios que el changelog no identifica.

## De 1.2.0 a 1.9.1

El changelog no marca cambios incompatibles posteriores a `1.2.0`. Sí incluye cambios de comportamiento y correcciones; revisa las entradas de cada versión si dependes de esos comportamientos. `1.9.1` conserva la compatibilidad e incorpora mejoras visuales y de calidad sobre `1.9.0`, sin requerir cambios de migración. Actualiza el paquete y adopta las opciones nuevas solo si las necesitas:

```bash
npm install quickit-ui@1.9.1
```

| Versión | Cambio documentado |
| --- | --- |
| `1.3.0` | El changelog anuncia la variante `ghost` para `Badge` y `Alert`, pero el runtime `1.9.1` no la implementa; usa `soft`, `solid` u `outline`. |
| `1.5.0` | Los providers aceptan `lang`; se exporta `EmptyStateIcon`. |
| `1.6.0` | `Select` añade `maxHeight`; el contenido de `Dropdown` se limita y permite scroll. |
| `1.7.0` y `1.7.1` | Correcciones de visualización de la flecha en `Dropdown` y `Popover`. |
| `1.8.1` | `Dropdown`, `Popover` y `Tooltip` añaden `arrowPosition`. La flecha de `TimePicker` queda desactivada. |
| `1.9.0` | Se añade `ButtonGroupDivider` como export nombrado; `ButtonGroup.Divider` se mantiene. Se agregan opciones a `Card`, `Stepper`, `Progress`, `Alert` y `TimePicker`, además de mejoras accesibles y localizadas en controles de formulario. |
| `1.9.1` | Mejoras de contraste en estados interactivos, galería de contraste, documentación por componente y ampliación de pruebas de accesibilidad. Sin cambios incompatibles. |

Ejemplos de las props añadidas:

```jsx
import { Alert, Badge, QuickitThemeProvider, Select } from "quickit-ui";

function Example() {
  return (
    <QuickitThemeProvider defaultTheme="system" lang="es">
      <>
        <Badge variant="outline">Activo</Badge>
        <Alert variant="outline" title="Aviso" />
        <Select maxHeight="20rem">
          <option value="one">Uno</option>
        </Select>
      </>
    </QuickitThemeProvider>
  );
}
```

Para controlar la flecha en un overlay:

```jsx
<Dropdown showArrow arrowPosition="left">
  <Dropdown.Trigger>Opciones</Dropdown.Trigger>
  <Dropdown.Content>
    <Dropdown.Item>Editar</Dropdown.Item>
  </Dropdown.Content>
</Dropdown>
```

## Cambios incompatibles registrados hasta 1.2.0

### 1.1.0: valores predeterminados

El valor predeterminado de `variant` pasó a `"soft"` y el de `color` a `"neutral"`. Si necesitas conservar el aspecto anterior, especifica las props:

```jsx
<Button variant="solid" color="primary">Guardar</Button>
```

### 1.2.0: cambios de API y escalas de color

`primary` pasó de `sky` a `blue`, `success` de `emerald` a `green` y `danger` de `rose` a `red`; se añadió `secondary`, asignado a `purple`. Si sobrescribes clases o tokens de Tailwind directamente, actualiza los tonos que utilice tu aplicación.

`CommandPalette` dejó de formar parte de la API pública a partir de `1.2.0`. Elimina sus importaciones y usos al migrar; no hay un reemplazo directo documentado. La versión `1.0.16` todavía la incluía.

La personalización se realiza con los tokens nativos de Tailwind CSS 4:

```css
@theme {
  --color-blue-600: oklch(0.5 0.2 240);
  --color-purple-500: oklch(0.6 0.25 280);
}
```

## Versiones sin historial suficiente

Para migraciones anteriores a `1.0.16` o versiones que no aparecen en `CHANGELOG.md`, no hay aquí suficiente historial para afirmar cambios específicos.

## Validación sugerida

```bash
npm run lint
npm test
npm run test:types
npm run build
npm run build:docs
npm run pack:check
```
