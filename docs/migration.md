# Guía de migración

Esta guía se basa en los cambios registrados en [CHANGELOG.md](../CHANGELOG.md). La versión actual del paquete es `1.8.1`. No se atribuye una fecha de migración a cambios que el changelog no identifica.

## De 1.2.0 a 1.8.1

El changelog no registra cambios incompatibles posteriores a `1.2.0`; las versiones siguientes documentan incorporaciones y correcciones. Actualiza el paquete y adopta las nuevas opciones solo si las necesitas:

```bash
npm install quickit-ui@1.8.1
```

| Versión | Cambio documentado |
| --- | --- |
| `1.3.0` | Se añade la variante `ghost` a `Badge` y `Alert`. |
| `1.5.0` | Los providers aceptan `lang`; se exporta `EmptyStateIcon`. |
| `1.6.0` | `Select` añade `maxHeight`; el contenido de `Dropdown` se limita y permite scroll. |
| `1.7.0` y `1.7.1` | Correcciones de visualización de la flecha en `Dropdown` y `Popover`. |
| `1.8.1` | `Dropdown`, `Popover` y `Tooltip` añaden `arrowPosition`. La flecha de `TimePicker` queda desactivada. |

Ejemplos de las props añadidas:

```jsx
import { Alert, Badge, QuickitThemeProvider, Select } from "quickit-ui";

function Example() {
  return (
    <QuickitThemeProvider defaultTheme="system" lang="es">
      <>
        <Badge variant="ghost">Activo</Badge>
        <Alert variant="ghost" title="Aviso" />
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

## Cambios incompatibles registrados antes de 1.2.0

### 1.1.0: valores predeterminados

El valor predeterminado de `variant` pasó a `"soft"` y el de `color` a `"neutral"`. Si necesitas conservar el aspecto anterior, especifica las props:

```jsx
<Button variant="solid" color="primary">Guardar</Button>
```

### 1.2.0: escalas de color

`primary` pasó de `sky` a `blue`, `success` de `emerald` a `green` y `danger` de `rose` a `red`; se añadió `secondary`, asignado a `purple`. Si sobrescribes clases o tokens de Tailwind directamente, actualiza los tonos que utilice tu aplicación.

La personalización se realiza con los tokens nativos de Tailwind CSS 4:

```css
@theme {
  --color-blue-600: oklch(0.5 0.2 240);
  --color-purple-500: oklch(0.6 0.25 280);
}
```

## APIs no incluidas en el changelog

La API actual no exporta `CommandPalette`. El changelog consultado no registra la versión en que dejó de estar disponible, por lo que esta guía no atribuye su retirada a `1.2.0` ni a otra versión. Comprueba los exports de la versión que uses antes de migrar código que dependa de ese nombre.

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
