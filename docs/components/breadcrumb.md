> Familia: Navegación | [Guía de familia](./navigation.md) | [Índice de componentes](./README.md)

# Breadcrumb

```jsx
import { Breadcrumb } from "quickit-ui";

<Breadcrumb>
  <Breadcrumb.List>
    <Breadcrumb.Item href="/">Inicio</Breadcrumb.Item>
    <Breadcrumb.Item href="/productos">Productos</Breadcrumb.Item>
    <Breadcrumb.Item current>Detalle</Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb>;
```

También puedes componer con primitives:

```jsx
<Breadcrumb>
  <Breadcrumb.List separator="/">
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/">Inicio</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Current>Detalle</Breadcrumb.Current>
    </Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb>
```

Props de `Breadcrumb.Item`:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `href` | `string` | - | Convierte el item en enlace. |
| `current` | `boolean` | `false` | Marca la página actual con `aria-current="page"`. |
| `allowLink` | `boolean` | `false` | Fuerza el render como enlace. |
| `title` | `string` | - | Título nativo. |
| `linkVariant` | `default \| muted \| subtle` | `default` | Variante del enlace. |
| `underline` | `always \| hover \| none` | `hover` | Subrayado. |
| `contentClassName` | `string` | - | Clases del contenido. |

`Breadcrumb.List` acepta `separator` y `separatorClassName`. Los separadores se anuncian como decorativos.
