import { Component, useContext, useEffect, useMemo, useState } from "react";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  Container,
  DataTable,
  DatePicker,
  Divider,
  Drawer,
  Dropdown,
  EmptyState,
  For,
  FormControl,
  Input,
  Label,
  Link,
  Modal,
  Pagination,
  Popover,
  Progress,
  Radio,
  Range,
  Select,
  Show,
  Skeleton,
  Stepper,
  Switch,
  Tabs,
  Textarea,
  TimePicker,
  Toaster,
  Tooltip,
  UserChip,
  QuickitThemeContext,
  useQuickitTheme,
} from "@/lib";
import { normalizeQuickitRadius } from "@/lib/theme/radius";
import { toast } from "@/lib/components/toaster/toast-store";
import { cn } from "@/lib/utils";
import WebsiteLayout from "@/website/components/WebsiteLayout";
import WebsiteSidebar from "@/website/components/WebsiteSidebar";
import {
  sidebarLinkCn,
  SIDEBAR_GROUP_CLASSES,
} from "@/website/components/sidebar-constants";
import { WEBSITE_COMPONENT_GROUPS } from "@/website/docs-metadata";
import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";
import { serializePlaygroundCode } from "@/website/playground-serializer";

const SIZE_OPTIONS_FULL = ["xs", "sm", "md", "lg", "xl", "2xl"];
const SIZE_OPTIONS_LG = ["sm", "md", "lg"];
const SIZE_OPTIONS_MD = ["sm", "md"];
const RADIUS_OPTIONS = ["sharp", "xs", "sm", "md", "lg", "xl", "2xl"];
const SHAPE_OPTIONS_BUTTON = ["default", "square", "circle", "pill"];
const SHAPE_OPTIONS_INPUT = ["square", "pill"];
const SHAPE_OPTIONS_AVATAR = ["circle", "rounded", "square"];
const VARIANT_OPTIONS_SOG = ["solid", "outline", "soft", "ghost"];
const VARIANT_OPTIONS_SOSG = ["soft", "outline", "solid"];
const VARIANT_OPTIONS_SO = ["soft", "outline"];
const PLACEMENT_TOOLTIP = ["top", "bottom", "left", "right"];
const PLACEMENT_DROPDOWN = [
  "bottom-start",
  "bottom-end",
  "top-start",
  "top-end",
];
const PLACEMENT_DRAWER = ["right", "left", "bottom", "top"];
const PLACEMENT_TOASTER = [
  "top-right",
  "top-left",
  "bottom-right",
  "bottom-left",
];

const COLOR_SWATCH_MAP = {
  primary: "bg-blue-500",
  secondary: "bg-purple-500",
  neutral: "bg-neutral-500",
  success: "bg-green-500",
  danger: "bg-red-500",
  warning: "bg-amber-500",
  info: "bg-cyan-500",
  light: "bg-neutral-100 border border-neutral-300",
  dark: "bg-neutral-800",
};

const COLOR_ACCESSIBLE_NAMES = {
  primary: "primario",
  secondary: "secundario",
  neutral: "neutro",
  success: "de éxito",
  danger: "de peligro",
  warning: "de advertencia",
  info: "de información",
  light: "claro",
  dark: "oscuro",
};

const PROP_GROUPS = {
  appearance: { label: "Apariencia", props: ["size", "color", "variant", "shape", "orientation", "appearance", "underline", "hourCycle"] },
  state: { label: "Estado", props: ["disabled", "loading", "fullWidth", "invalid", "required", "indeterminate"] },
  behavior: { label: "Comportamiento", props: ["clearButton", "passwordToggle", "dismissible", "showValueTooltip", "stickyHeader", "closeOnScroll", "showCloseButton", "interactive", "showArrow", "collapsible", "center", "animated", "placement", "position", "type", "trigger", "outsideClick", "closeOnEscape", "selectionMode", "optional"] },
};

function getPropGroups(propNames) {
  const groups = { appearance: [], state: [], behavior: [] };
  propNames.forEach((name) => {
    if (PROP_GROUPS.appearance.props.includes(name)) groups.appearance.push(name);
    else if (PROP_GROUPS.state.props.includes(name)) groups.state.push(name);
    else groups.behavior.push(name);
  });
  return Object.entries(groups).filter(([, items]) => items.length > 0);
}

const PROP_TYPES = {
  size: { label: "Tamaño", options: SIZE_OPTIONS_FULL },
  color: {
    label: "Color",
    options: [
      "primary",
      "secondary",
      "neutral",
      "success",
      "warning",
      "danger",
      "info",
      "light",
      "dark",
    ],
  },
  variant: { label: "Variante", options: VARIANT_OPTIONS_SOG },
  shape: { label: "Forma", options: SHAPE_OPTIONS_BUTTON },
  disabled: { label: "Desactivado", type: "boolean" },
  fullWidth: { label: "Ancho completo", type: "boolean" },
  loading: { label: "Cargando", type: "boolean" },
  orientation: { label: "Orientación", options: ["horizontal", "vertical"] },
  appearance: { label: "Apariencia", options: ["text", "button"] },
  underline: { label: "Subrayado", options: ["always", "hover", "none"] },
  clearButton: { label: "Botón limpiar", type: "boolean" },
  passwordToggle: { label: "Toggle contraseña", type: "boolean" },
  invalid: { label: "Inválido", type: "boolean" },
  required: { label: "Requerido", type: "boolean" },
  indeterminate: { label: "Indeterminado", type: "boolean" },
  showValueTooltip: { label: "Tooltip valor", type: "boolean" },
  dismissible: { label: "Descartable", type: "boolean" },
  hourCycle: { label: "Formato hora", options: ["12h", "24h"] },
  "aria-label": { label: "Etiqueta accesible", type: "text" },
  stickyHeader: { label: "Cabecera fija", type: "boolean" },
  closeOnScroll: { label: "Cerrar al scroll", type: "boolean" },
  showCloseButton: { label: "Botón cerrar", type: "boolean" },
  interactive: { label: "Interactivo", type: "boolean" },
  showArrow: { label: "Mostrar flecha", type: "boolean" },
  collapsible: { label: "Colapsable", type: "boolean" },
  center: { label: "Centrado", type: "boolean" },
  animated: { label: "Animado", type: "boolean" },
  placement: { label: "Posición", options: PLACEMENT_TOOLTIP },
  position: { label: "Posición", options: PLACEMENT_TOASTER },
  type: { label: "Tipo", options: ["single", "multiple"] },
  trigger: { label: "Trigger", options: ["click", "hover"] },
  outsideClick: { label: "Cerrar al exterior", type: "boolean" },
  closeOnEscape: { label: "Cerrar con Escape", type: "boolean" },
  selectionMode: { label: "Modo selección", options: ["single", "between"] },
  optional: { label: "Opcional", type: "boolean" },
  count: { label: "Páginas", type: "number", min: 1, max: 100 },
};

const DEFAULTS = {
  size: "md",
  color: "neutral",
  variant: "soft",
  shape: "default",
  disabled: false,
  fullWidth: false,
  loading: false,
  invalid: false,
  required: false,
  indeterminate: false,
  clearButton: true,
  passwordToggle: false,
  dismissible: false,
  showValueTooltip: true,
  stickyHeader: false,
  closeOnScroll: false,
  showCloseButton: true,
  interactive: false,
  showArrow: false,
  collapsible: true,
  type: "single",
  hourCycle: "12h",
  orientation: "horizontal",
  "aria-label": "Valor del rango",
  appearance: "text",
  underline: "hover",
  center: false,
  animated: true,
  outsideClick: true,
  closeOnEscape: true,
  selectionMode: "single",
  optional: false,
  count: 10,
};

const CODE_DEFAULTS = {
  button: {
    size: "md",
    color: "neutral",
    variant: "soft",
    shape: "default",
    fullWidth: false,
    loading: false,
    disabled: false,
  },
  accordion: { collapsible: true },
  "data-table": { stickyHeader: true },
  "time-picker": { clearButton: true },
  range: { showValueTooltip: true },
  popover: { showArrow: true },
  modal: { closeOnEscape: true, outsideClick: true, showCloseButton: true },
  drawer: { closeOnEscape: true, outsideClick: true, showCloseButton: true },
  container: { center: true },
};

const CHILDREN_EXAMPLES = {
  button: "Botón",
  badge: "Etiqueta",
  "button-group": `<Button>Uno</Button>\n<Button>Dos</Button>\n<Button>Tres</Button>`,
  link: "Texto del enlace",
  select:
    `<option value="1">Opción A</option>\n` +
    `<option value="2">Opción B</option>\n` +
    `<option value="3">Opción C</option>`,
  breadcrumb:
    `<Breadcrumb.Item href="#">Inicio</Breadcrumb.Item>\n` +
    `<Breadcrumb.Item href="#">Sección</Breadcrumb.Item>\n` +
    `<Breadcrumb.Item current>Página</Breadcrumb.Item>`,
  avatar: `<Avatar.Fallback>ER</Avatar.Fallback>`,
  tooltip: `<Button>Pasa el mouse</Button>`,
  popover: `<Button>Abrir popover</Button>`,
  accordion:
    `<Accordion.Item value="1">\n` +
    `  <Accordion.Trigger>Sección 1</Accordion.Trigger>\n` +
    `  <Accordion.Content>Contenido de la sección.</Accordion.Content>\n` +
    `</Accordion.Item>`,
  tabs:
    `<Tabs.List>\n` +
    `  <Tabs.Trigger value="tab1">Pestaña 1</Tabs.Trigger>\n` +
    `</Tabs.List>\n` +
    `<Tabs.Content value="tab1">Contenido.</Tabs.Content>`,
  dropdown:
    `<Dropdown.Trigger>\n` +
    `  <Button>Abrir menú</Button>\n` +
    `</Dropdown.Trigger>\n` +
    `<Dropdown.Content>\n` +
    `  <Dropdown.Item>Perfil</Dropdown.Item>\n` +
    `  <Dropdown.Item>Configuración</Dropdown.Item>\n` +
    `  <Dropdown.Separator />\n` +
    `  <Dropdown.Item>Cerrar sesión</Dropdown.Item>\n` +
    `</Dropdown.Content>`,
  modal:
    `<Modal.Trigger>\n` +
    `  <Button>Abrir modal</Button>\n` +
    `</Modal.Trigger>\n` +
    `<Modal.Content>\n` +
    `  <Modal.Header>\n` +
    `    <Modal.Title>Título del modal</Modal.Title>\n` +
    `  </Modal.Header>\n` +
    `  <Modal.Body>Contenido del modal.</Modal.Body>\n` +
    `  <Modal.Actions>\n` +
    `    <Modal.Action>Cerrar</Modal.Action>\n` +
    `  </Modal.Actions>\n` +
    `</Modal.Content>`,
  drawer:
    `<Drawer.Trigger>\n` +
    `  <Button>Abrir panel</Button>\n` +
    `</Drawer.Trigger>\n` +
    `<Drawer.Content>\n` +
    `  <Drawer.Header>\n` +
    `    <Drawer.Title>Título del panel</Drawer.Title>\n` +
    `  </Drawer.Header>\n` +
    `  <Drawer.Body>Contenido del panel.</Drawer.Body>\n` +
    `  <Drawer.Actions>\n` +
    `    <Drawer.Action>Cerrar</Drawer.Action>\n` +
    `  </Drawer.Actions>\n` +
    `</Drawer.Content>`,
  "form-control": `<Label>Nombre</Label>\n<Input placeholder="Ingresa tu nombre" />`,
  label: "Texto de etiqueta",
  container: "Contenido del contenedor",
  card:
    `<Card.Header>Título de tarjeta</Card.Header>\n` +
    `<Card.Body>Contenido de la tarjeta.</Card.Body>\n` +
    `<Card.Footer>Pie de tarjeta</Card.Footer>`,
  divider: "",
};

const COMPONENT_CONFIG = {
  button: {
    props: [
      "size",
      "color",
      "variant",
      "shape",
      "fullWidth",
      "loading",
      "disabled",
    ],
    sizeOptions: SIZE_OPTIONS_FULL,
    variantOptions: VARIANT_OPTIONS_SOG,
    shapeOptions: SHAPE_OPTIONS_BUTTON,
    preview: (p) => <Button {...p}>Botón</Button>,
  },
  badge: {
    props: ["size", "color", "variant"],
    sizeOptions: SIZE_OPTIONS_MD,
    variantOptions: VARIANT_OPTIONS_SOSG,
    preview: (p) => <Badge {...p}>Etiqueta</Badge>,
  },
  "button-group": {
    props: ["size", "color", "variant", "orientation", "fullWidth"],
    sizeOptions: SIZE_OPTIONS_FULL,
    variantOptions: VARIANT_OPTIONS_SOG,
    preview: (p) => (
      <ButtonGroup {...p}>
        <Button>Uno</Button>
        <Button>Dos</Button>
        <Button>Tres</Button>
      </ButtonGroup>
    ),
  },
  link: {
    props: ["color", "appearance", "underline", "disabled"],
    codeProps: { href: "#" },
    preview: (p) => (
      <Link {...p} href="#" onClick={(e) => e.preventDefault()}>
        Texto del enlace
      </Link>
    ),
  },
  input: {
    props: [
      "size",
      "color",
      "shape",
      "clearButton",
      "passwordToggle",
      "disabled",
    ],
    sizeOptions: SIZE_OPTIONS_LG,
    shapeOptions: SHAPE_OPTIONS_INPUT,
    codeProps: { placeholder: "Escribe algo..." },
    preview: (p) => <Input {...p} placeholder="Escribe algo..." />,
  },
  textarea: {
    props: ["size", "color", "shape", "disabled"],
    sizeOptions: SIZE_OPTIONS_LG,
    shapeOptions: SHAPE_OPTIONS_INPUT,
    codeProps: { placeholder: "Texto multilínea..." },
    preview: (p) => <Textarea {...p} placeholder="Texto multilínea..." />,
  },
  select: {
    props: ["size", "color", "disabled"],
    sizeOptions: SIZE_OPTIONS_LG,
    codeProps: { placeholder: "Seleccionar..." },
    preview: (p) => (
      <Select {...p} placeholder="Seleccionar...">
        <option value="1">Opción A</option>
        <option value="2">Opción B</option>
        <option value="3">Opción C</option>
      </Select>
    ),
  },
  checkbox: {
    props: ["size", "color", "indeterminate", "disabled"],
    sizeOptions: SIZE_OPTIONS_MD,
    codeProps: { label: "Casilla" },
    preview: (p) => <Checkbox {...p} label="Casilla" />,
  },
  radio: {
    props: ["size", "color", "disabled"],
    sizeOptions: SIZE_OPTIONS_MD,
    codeProps: {
      name: "pg-radio",
      value: "a",
      defaultChecked: true,
      label: "Opción A",
    },
    preview: (p) => (
      <Radio
        {...p}
        name="pg-radio"
        value="a"
        defaultChecked
        label="Opción A"
      />
    ),
  },
  switch: {
    props: ["size", "color", "disabled"],
    sizeOptions: SIZE_OPTIONS_MD,
    codeProps: { label: "Interruptor" },
    preview: (p) => <Switch {...p} label="Interruptor" />,
  },
  range: {
    props: [
      "color",
      "disabled",
      "orientation",
      "showValueTooltip",
      "aria-label",
    ],
    preview: (p) => (
      <Range
        {...p}
        aria-label={
          p["aria-label"] ??
          (p["aria-labelledby"] ? undefined : "Valor del rango")
        }
      />
    ),
  },
  avatar: {
    props: ["size", "shape"],
    sizeOptions: SIZE_OPTIONS_FULL,
    shapeOptions: SHAPE_OPTIONS_AVATAR,
    preview: (p) => (
      <Avatar {...p}>
        <Avatar.Fallback>ER</Avatar.Fallback>
      </Avatar>
    ),
  },
  progress: {
    props: ["size", "color"],
    sizeOptions: SIZE_OPTIONS_LG,
    codeProps: { value: 60 },
    preview: (p) => <Progress {...p} value={60} />,
  },
  skeleton: {
    props: [],
    codeProps: { shape: "line", className: "h-4 w-3/4" },
    preview: () => <Skeleton shape="line" className="h-4 w-3/4" />,
  },
  alert: {
    props: ["color", "variant", "dismissible"],
    variantOptions: VARIANT_OPTIONS_SO,
    colorOptions: ["neutral", "info", "success", "danger", "warning"],
    codeProps: {
      title: "Título de alerta",
      description: "Este es un mensaje de alerta.",
    },
    preview: (p) => (
      <Alert
        {...p}
        title="Título de alerta"
        description="Este es un mensaje de alerta."
      />
    ),
  },
  "empty-state": {
    props: [],
    codeProps: {
      title: "Sin resultados",
      description: "Ajusta la búsqueda o los filtros.",
    },
    preview: () => (
      <EmptyState
        title="Sin resultados"
        description="Ajusta la búsqueda o los filtros."
      />
    ),
  },
  breadcrumb: {
    props: [],
    preview: () => (
      <Breadcrumb>
        <Breadcrumb.Item href="#">Inicio</Breadcrumb.Item>
        <Breadcrumb.Item href="#">Sección</Breadcrumb.Item>
        <Breadcrumb.Item current>Página</Breadcrumb.Item>
      </Breadcrumb>
    ),
  },
  card: {
    props: ["color"],
    codeProps: { className: "max-w-sm" },
    preview: (p) => (
      <Card {...p} className="max-w-sm">
        <Card.Header>Título de tarjeta</Card.Header>
        <Card.Body>Contenido de la tarjeta.</Card.Body>
        <Card.Footer>Pie de tarjeta</Card.Footer>
      </Card>
    ),
  },
  divider: {
    props: [],
    preview: () => <Divider />,
  },
  stepper: {
    props: ["color", "orientation"],
    codeProps: {
      steps: [
        { title: "Paso 1", description: "Completado" },
        { title: "Paso 2", description: "En progreso" },
        { title: "Paso 3", description: "Pendiente" },
      ],
      activeStep: 1,
    },
    preview: (p) => (
      <Stepper
        {...p}
        steps={[
          { title: "Paso 1", description: "Completado" },
          { title: "Paso 2", description: "En progreso" },
          { title: "Paso 3", description: "Pendiente" },
        ]}
        activeStep={1}
      />
    ),
  },
  tooltip: {
    props: ["placement"],
    placementOptions: PLACEMENT_TOOLTIP,
    codeProps: { content: "Contenido del tooltip" },
    preview: (p) => (
      <Tooltip {...p} content="Contenido del tooltip">
        <Button>Pasa el mouse</Button>
      </Tooltip>
    ),
  },
  popover: {
    props: ["placement", "trigger", "interactive", "showArrow"],
    placementOptions: PLACEMENT_TOOLTIP,
    codeProps: { content: "Contenido del popover." },
    preview: (p) => (
      <Popover {...p} content="Contenido del popover.">
        <Button>Abrir popover</Button>
      </Popover>
    ),
  },
  accordion: {
    props: ["type", "collapsible"],
    codeProps: { defaultValue: "1" },
    preview: (p) => (
      <div className="w-full max-w-[400px]">
        <Accordion {...p} defaultValue="1">
          <Accordion.Item value="1">
            <Accordion.Trigger>Sección 1</Accordion.Trigger>
            <Accordion.Content>
              Contenido de la sección.
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </div>
    ),
  },
  tabs: {
    props: ["size", "color", "orientation"],
    sizeOptions: SIZE_OPTIONS_FULL,
    codeProps: { defaultValue: "tab1" },
    preview: (p) => (
      <div style={{ width: 400 }}>
        <Tabs {...p} defaultValue="tab1">
          <Tabs.List>
            <Tabs.Trigger value="tab1">Pestaña 1</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="tab1">Contenido de pestaña 1</Tabs.Content>
        </Tabs>
      </div>
    ),
  },
  pagination: {
    props: ["count", "color", "disabled"],
    codeProps: { defaultPage: 1 },
    preview: (p) => <Pagination {...p} count={p.count ?? 10} defaultPage={1} />,
  },
  dropdown: {
    props: ["color", "placement", "trigger", "closeOnScroll", "showArrow"],
    placementOptions: PLACEMENT_DROPDOWN,
    preview: (p) => (
      <Dropdown {...p}>
        <Dropdown.Trigger>
          <Button>Abrir menú</Button>
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>Perfil</Dropdown.Item>
          <Dropdown.Item>Configuración</Dropdown.Item>
          <Dropdown.Separator />
          <Dropdown.Item>Cerrar sesión</Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    ),
  },
  modal: {
    props: ["closeOnEscape", "outsideClick", "showCloseButton"],
    preview: (p) => (
      <Modal {...p}>
        <Modal.Trigger>
          <Button>Abrir modal</Button>
        </Modal.Trigger>
        <Modal.Content>
          <Modal.Header>
            <Modal.Title>Título del modal</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Contenido del modal.
            </p>
          </Modal.Body>
          <Modal.Actions>
            <Modal.Action>Cerrar</Modal.Action>
          </Modal.Actions>
        </Modal.Content>
      </Modal>
    ),
  },
  drawer: {
    props: ["placement", "showCloseButton", "closeOnEscape", "outsideClick"],
    placementOptions: PLACEMENT_DRAWER,
    preview: (p) => (
      <Drawer {...p}>
        <Drawer.Trigger>
          <Button>Abrir panel</Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Título del panel</Drawer.Title>
          </Drawer.Header>
          <Drawer.Body>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Contenido del panel.
            </p>
          </Drawer.Body>
          <Drawer.Actions>
            <Drawer.Action>Cerrar</Drawer.Action>
          </Drawer.Actions>
        </Drawer.Content>
      </Drawer>
    ),
  },
  "date-picker": {
    props: ["size", "color", "selectionMode", "disabled"],
    sizeOptions: SIZE_OPTIONS_LG,
    preview: (p) => <DatePicker {...p} />,
  },
  "time-picker": {
    props: ["size", "color", "hourCycle", "clearButton", "disabled"],
    sizeOptions: SIZE_OPTIONS_LG,
    preview: (p) => <TimePicker {...p} />,
  },
  "data-table": {
    props: ["color", "stickyHeader", "loading"],
    codeProps: {
      columns: [
        { key: "name", header: "Nombre", sortable: true },
        { key: "role", header: "Rol" },
      ],
      data: [
        { id: 1, name: "Ana", role: "Ingeniera" },
        { id: 2, name: "Roberto", role: "Diseñador" },
        { id: 3, name: "Carlos", role: "Gerente" },
      ],
    },
    preview: (p) => (
      <DataTable
        {...p}
        columns={[
          { key: "name", header: "Nombre", sortable: true },
          { key: "role", header: "Rol" },
        ]}
        data={[
          { id: 1, name: "Ana", role: "Ingeniera" },
          { id: 2, name: "Roberto", role: "Diseñador" },
          { id: 3, name: "Carlos", role: "Gerente" },
        ]}
        rowKey={(r) => r.id}
      />
    ),
  },
  "form-control": {
    props: ["disabled", "invalid", "required"],
    preview: (p) => (
      <FormControl {...p}>
        <Label>Nombre</Label>
        <Input placeholder="Ingresa tu nombre" />
      </FormControl>
    ),
  },
  label: {
    props: ["size", "optional"],
    sizeOptions: SIZE_OPTIONS_MD,
    preview: (p) => <Label {...p}>Texto de etiqueta</Label>,
  },
  container: {
    props: ["size", "center"],
    sizeOptions: SIZE_OPTIONS_FULL,
    preview: (p) => (
      <Container
        {...p}
        className="rounded-xl border border-dashed border-neutral-300 p-4 text-center text-sm text-neutral-500 dark:border-neutral-700"
      >
        Contenido del contenedor
      </Container>
    ),
  },
  toaster: {
    props: ["position"],
    preview: (p) => (
      <div className="flex flex-col items-center gap-3">
        <Toaster {...p} />
        <Button onClick={() => toast("¡Hola desde el playground!")}>
          Mostrar toast
        </Button>
        <Button
          color="success"
          variant="outline"
          onClick={() =>
            toast({
              title: "Éxito",
              description: "Operación completada.",
              kind: "success",
            })
          }
        >
          Toast de éxito
        </Button>
      </div>
    ),
  },
  "user-chip": {
    props: ["size", "shape"],
    sizeOptions: SIZE_OPTIONS_MD,
    shapeOptions: SHAPE_OPTIONS_AVATAR,
    codeProps: {
      name: "Elena Ruiz",
      src: "https://i.pravatar.cc/120?img=11",
      initials: "ER",
      details: {
        role: "Design Lead",
        email: "elena@ejemplo.com",
        username: "elena",
      },
      presence: "online",
    },
    preview: (p) => (
      <UserChip
        {...p}
        name="Elena Ruiz"
        src="https://i.pravatar.cc/120?img=11"
        initials="ER"
        details={{
          role: "Design Lead",
          email: "elena@ejemplo.com",
          username: "elena",
        }}
        presence="online"
      />
    ),
  },
};

const LOGIC_COMPONENTS = new Set([
  "show",
  "for",
  "render-switch",
  "input-group",
]);

const NO_RADIUS_SLUGS = new Set([
  "radio",
  "switch",
  "range",
  "progress",
  "stepper",
  "breadcrumb",
  "divider",
  "label",
  "skeleton",
  "container",
]);

const ALL_ITEMS = WEBSITE_COMPONENT_GROUPS.flatMap((g) =>
  g.items.map((item) => ({
    ...item,
    group: g.title,
    hasPreview: !!COMPONENT_CONFIG[item.slug],
  })),
).sort((a, b) => a.name.localeCompare(b.name));

class PlaygroundPreviewErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <Alert
          color="danger"
          title="No se pudo mostrar la vista previa"
          description="Restablece las propiedades e inténtalo de nuevo."
        />
      );
    }

    return this.props.children;
  }
}

function PlaygroundPreview({ config, props }) {
  return config.preview(props);
}

function PropControls({ config, currentProps, onChange, onReset, globalRadius, onGlobalRadiusChange, hasRadiusSupport }) {
  const groups = getPropGroups(config?.props ?? []);
  return (
    <Show when={config?.props?.length > 0 || config}>
      <div className="flex flex-col gap-6 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
        <For each={groups}>
          {([groupKey, items]) => {
            const selectItems = items.filter((n) => PROP_TYPES[n]?.type !== "boolean");
            const checkboxItems = items.filter((n) => PROP_TYPES[n]?.type === "boolean");
            return (
              <div key={groupKey} className="flex flex-col gap-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  {PROP_GROUPS[groupKey].label}
                </h2>
                <Show when={selectItems.length > 0}>
                  <div className="flex flex-wrap items-end gap-4">
                    <For each={selectItems}>
                      {(propName) => {
                        const schema = PROP_TYPES[propName];
                        const value = currentProps[propName] ?? DEFAULTS[propName];
                        const options =
                          propName === "size"
                            ? config.sizeOptions
                            : propName === "variant"
                              ? config.variantOptions
                              : propName === "color"
                                ? config.colorOptions
                                : propName === "shape"
                                  ? config.shapeOptions
                                  : propName === "placement"
                                    ? config.placementOptions
                                    : undefined;

                        if (propName === "color") {
                          const label = schema.label || propName;
                          return (
                            <div
                              key={propName}
                              className="flex flex-col gap-1 text-xs text-neutral-500"
                            >
                              <span>{label}</span>
                              <div
                                role="group"
                                aria-label={label}
                                className="flex flex-wrap items-center gap-1.5"
                              >
                                {(options ?? schema.options).map((opt) => (
                                  <Tooltip key={opt} content={opt} placement="top" showArrow={false}>
                                    <button
                                      type="button"
                                      aria-label={`Seleccionar el color ${COLOR_ACCESSIBLE_NAMES[opt] ?? opt}`}
                                      aria-pressed={value === opt}
                                      onClick={() => onChange(propName, opt)}
                                      className={cn(
                                        "size-6 rounded-full transition-all duration-150",
                                        COLOR_SWATCH_MAP[opt] || "bg-neutral-500",
                                        value === opt
                                          ? "ring-2 ring-neutral-400 ring-offset-2 dark:ring-neutral-500 dark:ring-offset-neutral-950"
                                          : "ring-1 ring-transparent hover:ring-neutral-300 dark:hover:ring-neutral-600",
                                      )}
                                    />
                                  </Tooltip>
                                ))}
                              </div>
                            </div>
                          );
                        }

                        return (
                          <label
                            key={propName}
                            className="flex flex-col gap-1 text-xs text-neutral-500"
                          >
                            {schema.label || propName}
                            {schema.type === "text" ? (
                              <input
                                type="text"
                                value={value}
                                onChange={(e) => onChange(propName, e.target.value)}
                                className="min-w-[10rem] rounded-md border border-neutral-300 bg-white px-2 py-1.5 text-sm text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
                              />
                            ) : schema.type === "number" ? (
                              <input
                                type="number"
                                min={schema.min}
                                max={schema.max}
                                value={value}
                                onChange={(e) => onChange(propName, Number(e.target.value))}
                                className="w-20 rounded-md border border-neutral-300 bg-white px-2 py-1.5 text-sm text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
                              />
                            ) : (
                              <Select
                                value={value}
                                onValueChange={(v) => onChange(propName, v)}
                                className="min-w-[8rem]"
                              >
                                {(options ?? schema.options).map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </Select>
                            )}
                          </label>
                        );
                      }}
                    </For>
                  </div>
                </Show>
                <Show when={checkboxItems.length > 0}>
                  <div className="flex flex-wrap items-center gap-4">
                    <For each={checkboxItems}>
                      {(propName) => {
                        const schema = PROP_TYPES[propName];
                        const value = currentProps[propName] ?? DEFAULTS[propName];
                        return (
                          <Checkbox
                            key={propName}
                            checked={value}
                            onCheckedChange={(checked) => onChange(propName, checked)}
                            label={schema.label || propName}
                          />
                        );
                      }}
                    </For>
                  </div>
                </Show>
              </div>
            );
          }}
        </For>
        <Show when={hasRadiusSupport}>
          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
              Global
            </h2>
            <div className="flex flex-wrap items-end gap-4">
              <label className="flex flex-col gap-1 text-xs text-neutral-500">
                Radio (border-radius)
                <Select
                  value={globalRadius}
                  onValueChange={(v) => onGlobalRadiusChange(v)}
                  className="min-w-[8rem]"
                >
                  {RADIUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
              </label>
            </div>
          </div>
        </Show>
        <Button
          size="sm"
          variant="soft"
          color="neutral"
          onClick={onReset}
          activeMotion={false}
          className="self-start"
        >
          Restablecer
        </Button>
      </div>
    </Show>
  );
}

export default function PlaygroundPage() {
  const systemTheme = useQuickitTheme();
  const themeContext = useContext(QuickitThemeContext);
  const [selected, setSelected] = useState(() => {
    if (typeof window === "undefined") return "button";
    const hash = window.location.hash.slice(1);
    return hash && COMPONENT_CONFIG[hash] ? hash : "button";
  });
  const [props, setProps] = useState({});
  const [globalRadius, setGlobalRadius] = useState("sm");
  const [previewTheme, setPreviewTheme] = useState("system");

  useEffect(() => {
    if (typeof document === "undefined") return undefined;
    const root = document.documentElement;
    const previous = root.style.getPropertyValue("--qk-radius");
    root.style.setProperty("--qk-radius", normalizeQuickitRadius(globalRadius));
    return () => {
      root.style.setProperty("--qk-radius", previous);
    };
  }, [globalRadius]);

  const resolvedPreviewTheme =
    previewTheme === "system" ? systemTheme : previewTheme;
  const isDarkPreview = resolvedPreviewTheme === "dark";
  const previewThemeLabel =
    previewTheme === "system"
      ? `Sistema, ${isDarkPreview ? "oscuro" : "claro"}`
      : isDarkPreview
        ? "Oscuro"
        : "Claro";

  const selectComponent = (slug) => {
    setSelected(slug);
    setProps({});
    if (slug) window.location.hash = slug;
  };

  const resetProps = () => {
    setProps({});
    setGlobalRadius("sm");
    setPreviewTheme("system");
  };

  const config = COMPONENT_CONFIG[selected];
  const componentInfo = WEBSITE_COMPONENT_GROUPS.flatMap((g) => g.items).find(
    (i) => i.slug === selected,
  );
  const isLogic = LOGIC_COMPONENTS.has(selected);

  const currentProps = useMemo(() => {
    const merged = { ...DEFAULTS, ...props };
    const result = {};
    if (!config) return result;
    config.props.forEach((name) => {
      const schema = PROP_TYPES[name];
      if (schema && merged[name] !== undefined) {
        result[name] = merged[name];
      }
    });
    return result;
  }, [config, props]);
  const constrainFullWidthPreview =
    currentProps.fullWidth &&
    (selected === "button" || selected === "button-group");

  const [filter, setFilter] = useState("");
  const filteredGroups = useMemo(() => {
    const withPreview = (item) => ({
      ...item,
      hasPreview: !!COMPONENT_CONFIG[item.slug],
    });
    if (!filter)
      return WEBSITE_COMPONENT_GROUPS.map((g) => ({
        ...g,
        items: g.items
          .filter((item) => COMPONENT_CONFIG[item.slug])
          .map(withPreview),
      })).filter((g) => g.items.length > 0);
    const q = filter.toLowerCase();
    return WEBSITE_COMPONENT_GROUPS.map((g) => ({
      ...g,
      items: g.items
        .filter(
          (item) =>
            item.name.toLowerCase().includes(q) || item.slug.includes(q),
        )
        .map(withPreview),
    })).filter((g) => g.items.length > 0);
  }, [filter]);

  const updateProp = (name, value) =>
    setProps((prev) => ({ ...prev, [name]: value }));

  const generatedCodeResult = useMemo(() => {
    const tagName = componentInfo?.name || selected;
    const codeProps = { ...config?.codeProps, ...currentProps };

    try {
      return {
        code: serializePlaygroundCode({
          componentName: tagName,
          props: codeProps,
          allowedProps: [
            ...(config?.props ?? []),
            ...Object.keys(config?.codeProps ?? {}),
          ],
          defaults: CODE_DEFAULTS[selected],
          children: config?.children ?? CHILDREN_EXAMPLES[selected],
        }),
        error: null,
      };
    } catch (error) {
      if (!(error instanceof Error)) throw error;
      return { code: null, error: error.message };
    }
  }, [selected, currentProps, componentInfo, config]);

  return (
    <WebsiteLayout
      sidebar={
        <WebsiteSidebar>
          <div className="mb-4">
            <Input
              type="search"
              placeholder="Filtrar componentes..."
              name="playground-component-filter"
              aria-label="Filtrar componentes"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              clearButton
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <Show when={!!filter && filteredGroups.length === 0}>
              <p className="px-3 py-2 text-sm text-neutral-600 dark:text-neutral-400">
                Sin resultados
              </p>
            </Show>
            <For each={filteredGroups}>
              {(group, gIdx) => (
                <div key={gIdx} className="flex flex-col gap-0.5">
                  <p className={SIDEBAR_GROUP_CLASSES}>
                    {group.title}
                  </p>
                  <For each={group.items}>
                    {(item, iIdx) => (
                      <Link
                        key={`${item.slug}-${iIdx}`}
                        href={`#${item.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          selectComponent(item.slug);
                        }}
                        className={cn(
                          sidebarLinkCn(selected === item.slug),
                          !item.hasPreview && "cursor-not-allowed opacity-40",
                        )}
                      >
                        <span className="flex items-center gap-2">
                          {item.name}
                        </span>
                      </Link>
                    )}
                  </For>
                </div>
              )}
            </For>
          </div>
        </WebsiteSidebar>
      }
    >
      <div className="mx-auto max-w-5xl flex flex-col gap-8">
        {componentInfo ? (
          <>
            <header className="flex flex-col gap-2">
              <h1 className="scroll-m-20 text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
                {componentInfo.name}
              </h1>
              <Show when={componentInfo.description}>
                <p className="text-base leading-7 text-neutral-500 dark:text-neutral-400">
                  {componentInfo.description}
                </p>
              </Show>
            </header>

            <Show
              when={!isLogic}
              fallback={
                <Alert
                  color="neutral"
                  variant="soft"
                  title="Componente lógico"
                  description={`${componentInfo.name} no tiene vista previa. Úsalo de forma declarativa en tu JSX.`}
                />
              }
            >
              {config ? (
                <div
                  className="relative"
                  role="region"
                  aria-label={`Vista previa de ${componentInfo.name}`}
                >
                  <div
                    className={cn(
                      "relative flex min-h-[200px] items-center justify-center overflow-hidden rounded-lg border p-8",
                      isDarkPreview
                        ? "border-neutral-700 bg-neutral-800"
                        : "border-neutral-200 bg-neutral-50",
                    )}
                    style={{ "--qk-radius": normalizeQuickitRadius(globalRadius) }}
                  >
                    <QuickitThemeContext.Provider
                      value={{ ...themeContext, theme: resolvedPreviewTheme }}
                    >
                      <div
                        className={cn(
                          "relative z-10",
                          isDarkPreview && "dark",
                          constrainFullWidthPreview && "w-full max-w-md",
                        )}
                      >
                        <PlaygroundPreviewErrorBoundary
                          key={`${selected}-${JSON.stringify(currentProps)}`}
                        >
                          <PlaygroundPreview config={config} props={currentProps} />
                        </PlaygroundPreviewErrorBoundary>
                      </div>
                    </QuickitThemeContext.Provider>
                  </div>
                  <Button
                    size="sm"
                    shape="circle"
                    color={isDarkPreview ? "dark" : "light"}
                    variant="outline"
                    activeMotion={false}
                    className="absolute right-3 top-3 z-20"
                    aria-label={`Cambiar tema de vista previa. Actual: ${previewThemeLabel}`}
                    onClick={() =>
                      setPreviewTheme((t) =>
                        t === "light" ? "dark" : t === "dark" ? "system" : "light",
                      )
                    }
                    title={`Tema de vista previa: ${previewThemeLabel}`}
                  >
                    {previewTheme === "system" ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-3.5"
                      >
                        <rect x="3" y="4" width="18" height="13" rx="2" />
                        <path d="M8 21h8M12 17v4" />
                      </svg>
                    ) : isDarkPreview ? (
                      <svg aria-hidden="true" viewBox="0 0 384 512" className="size-3.5">
                        <path fill="currentColor" d="M223.5 32C100 32 0 132.3 0 256S100 480 223.5 480c60.6 0 115.5-24.2 155.8-63.4 5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6-96.9 0-175.5-78.8-175.5-176 0-65.8 36-123.1 89.3-153.3 6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z" />
                      </svg>
                    ) : (
                      <svg aria-hidden="true" viewBox="0 0 512 512" className="size-3.5">
                        <path fill="currentColor" d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391l-19.9 107.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121l19.9-107.9c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6z" />
                      </svg>
                    )}
                  </Button>
                </div>
              ) : (
                <EmptyState
                  title="Sin vista previa"
                  description={`${componentInfo.name} tiene una API compleja o necesita contexto de ejecución. Revisa la documentación.`}
                />
              )}
            </Show>

            <PropControls
              config={config}
              currentProps={currentProps}
              onChange={updateProp}
              onReset={resetProps}
              globalRadius={globalRadius}
              onGlobalRadiusChange={setGlobalRadius}
              hasRadiusSupport={!NO_RADIUS_SLUGS.has(selected)}
            />

            <Show when={config && !isLogic}>
              {generatedCodeResult.error ? (
                <Alert
                  color="danger"
                  title="No se pudo generar el código"
                  description={generatedCodeResult.error}
                />
              ) : (
                <WebsiteCodeBlock
                  code={generatedCodeResult.code}
                  language="jsx"
                />
              )}
            </Show>

            <Show when={config?.props?.length > 0}>
              <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold text-neutral-950 dark:text-neutral-50">
                  Documentación de props
                </h2>
                <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
                        <th className="px-4 py-3 font-semibold text-neutral-700 dark:text-neutral-300">Prop</th>
                        <th className="px-4 py-3 font-semibold text-neutral-700 dark:text-neutral-300">Tipo</th>
                        <th className="px-4 py-3 font-semibold text-neutral-700 dark:text-neutral-300">Descripción</th>
                      </tr>
                    </thead>
                    <tbody>
                      <For each={config.props}>
                        {(propName) => {
                          const schema = PROP_TYPES[propName];
                          if (!schema) return null;
                          return (
                            <tr key={propName} className="border-b border-neutral-100 last:border-0 dark:border-neutral-800">
                              <td className="px-4 py-2.5 font-mono text-xs text-neutral-900 dark:text-neutral-50">
                                {propName}
                              </td>
                              <td className="px-4 py-2.5 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                                {schema.type || (schema.options ? schema.options.map(o => `"${o}"`).join(" | ") : schema.label)}
                              </td>
                              <td className="px-4 py-2.5 text-xs text-neutral-600 dark:text-neutral-400">
                                {schema.label || propName}
                              </td>
                            </tr>
                          );
                        }}
                      </For>
                    </tbody>
                  </table>
                </div>
              </div>
            </Show>
          </>
        ) : (
          <EmptyState
            title="Selecciona un componente"
            description="Elige un componente del buscador de arriba para ver su vista previa, configurar sus propiedades y copiar el código generado."
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-neutral-400"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            }
          />
        )}
      </div>
    </WebsiteLayout>
  );
}
