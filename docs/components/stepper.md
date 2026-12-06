> Familia: Navegación | [Guía de familia](./navigation.md) | [Índice de componentes](./README.md)

# Stepper

```jsx
import { Stepper } from "quickit-ui";

<Stepper
  activeStep={1}
  color="primary"
  onStepChange={(index) => console.log(index)}
  steps={[
    { title: "Cuenta", description: "Datos básicos" },
    { title: "Pago", description: "Método de pago" },
    { title: "Confirmación" },
  ]}
/>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `steps` | `StepperStep[]` | `[]` | Pasos en orden. |
| `activeStep` | `number` | `0` | Índice del paso actual (0-based). |
| `color` | `QuickitSemanticColor` | `neutral` | Paleta de indicadores y líneas. |
| `onStepChange` | `(index: number) => void` | - | Habilita la navegación por click. |
| `orientation` | `horizontal \| vertical` | `horizontal` | Disposición. |

Forma de `StepperStep`:

| Campo | Tipo | Uso |
| --- | --- | --- |
| `title` | `ReactNode` | Título del paso. |
| `description` | `ReactNode` | Texto de apoyo. |
| `clickable` | `boolean` | `false` impide el click en ese paso. |
| `id` | `string \| number` | Key estable. |

Accesibilidad: cada paso anuncia nombre, posición y estado (completado, actual o pendiente); el actual usa `aria-current="step"`. Sin `onStepChange` los pasos no son clicables.
