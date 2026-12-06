> Familia: Identidad y layout | [Guía de familia](./identity-layout.md) | [Índice de componentes](./README.md)

# AvatarPresence

Punto de disponibilidad sobre un avatar.

```jsx
<Avatar size="md">
  <Avatar.Image src="/team/ana.jpg" alt="Ana Torres" />
  <Avatar.Fallback>AT</Avatar.Fallback>
  <AvatarPresence status="busy" label="Ocupada" />
</Avatar>
```

Props:

| Prop | Tipo | Default | Descripción |
| --- | --- | --- | --- |
| `status` | `online \| away \| busy \| offline` | `online` | Estado. |
| `label` | `string` | - | Nombre accesible; sin `label` el indicador es decorativo. |
| `size` | `xs \| sm \| md \| lg \| xl \| 2xl` | tamaño del avatar | Tamaño del punto. |

Debe colocarse como hijo directo de `Avatar` para heredar tamaño y posición. Si pasas `label`, usa un texto en español.
