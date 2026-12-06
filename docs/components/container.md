> Familia: Identidad y layout | [Guía de familia](./identity-layout.md) | [Índice de componentes](./README.md)

# Container

Limita el ancho y aplica padding de página.

```jsx
import { Container } from "quickit-ui";

<Container size="lg" padding="md">
  <h1>Panel</h1>
</Container>;

<Container as="main" size="full" padding="none" center={false}>
  Contenido a ancho completo.
</Container>;
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `as` | `React.ElementType` | `"div"` | Elemento o componente raíz. |
| `size` | `sm \| md \| lg \| xl \| 2xl \| full` | `lg` | Ancho máximo. |
| `padding` | `none \| sm \| md \| lg \| xl` | `md` | Padding horizontal responsive. |
| `center` | `boolean` | `true` | Aplica `mx-auto`. |
| `className` | `string` | - | Clases adicionales. |
