export const WEBSITE_DOC_OVERVIEW_SECTIONS = [
  { id: "introduccion", label: "Introducción", group: "Primeros pasos" },
  { id: "instalacion", label: "Instalación", group: "Primeros pasos" },
  { id: "accesibilidad", label: "Accesibilidad", group: "Primeros pasos" },
  { id: "migracion", label: "Migración 1.2.0 → 1.9.1", group: "Primeros pasos" },
  { id: "changelog", label: "Changelog", group: "Primeros pasos" },
  { id: "tema", label: "Tema", group: "Personalización" },
  { id: "contraste", label: "Contraste y estados", group: "Personalización" },
  { id: "comportamiento", label: "Comportamiento", group: "Personalización" },
  { id: "radio", label: "Radio (border-radius)", group: "Personalización" },
  { id: "tokens", label: "Tokens", group: "Personalización" },
  { id: "utilidades", label: "Utilidades", group: "Referencia" },
  {
    id: "hooks",
    label: "Hooks",
    group: "Referencia",
    children: [
      { id: "hook-use-quickit-theme", label: "useQuickitTheme" },
      { id: "hook-use-quickit-theme-controller", label: "useQuickitThemeController" },
      { id: "hook-use-form-control", label: "useFormControl" },
      { id: "hook-use-breakpoint", label: "useBreakpoint" },
      { id: "hook-use-media-query", label: "useMediaQuery" },
      { id: "hook-use-tabs", label: "useTabs" },
      { id: "hook-use-dropdown", label: "useDropdown" },
      { id: "hook-use-modal", label: "useModal" },
      { id: "hook-use-floating-layer", label: "useFloatingLayer" },
      { id: "hook-use-quickit-focus-ring", label: "useQuickitFocusRing" },
      { id: "hook-use-quickit-focus-ring-config", label: "useQuickitFocusRingConfig" },
      { id: "hook-use-quickit-press-effect", label: "useQuickitPressEffect" },
      { id: "hook-use-quickit-radius", label: "useQuickitRadius" },
      { id: "hook-use-quickit-custom-scrollbar", label: "useQuickitCustomScrollbar" },
      { id: "hook-use-quickit-ripple", label: "useQuickitRipple" },
      { id: "hook-use-quickit-ripple-config", label: "useQuickitRippleConfig" },
    ],
  },
  { id: "componentes", label: "Componentes", group: "Referencia" },
];

export const WEBSITE_COMPONENT_DOC_SECTIONS = [
  { id: "ejemplo-visual", label: "Ejemplo visual y código" },
  { id: "instalacion", label: "Instalación" },
  { id: "tokens-y-variantes", label: "Variantes" },
  { id: "api", label: "API y props" },
  { id: "consideraciones-tecnicas", label: "Consideraciones técnicas" },
  { id: "uso-y-accesibilidad", label: "Uso y accesibilidad" },
  { id: "ejemplos", label: "Ejemplos" },
];

export const WEBSITE_HOOKS = [
  {
    name: "useQuickitTheme",
    description: "Lee el modo efectivo (light o dark) que consume la librería tras resolver el caso 'system'.",
    returns: "Modo de tema efectivo resuelto por el provider.",
  },
  {
    name: "useQuickitThemeController",
    description: "Permite leer la preferencia del usuario, el tema del sistema y cambiar entre ellos con persistencia.",
    returns: [
      { name: "theme", type: "\"system\" | \"light\" | \"dark\"", description: "Preferencia de tema actual." },
      { name: "resolvedTheme", type: "\"light\" | \"dark\"", description: "Tema efectivo aplicado a la UI." },
      { name: "systemTheme", type: "\"light\" | \"dark\"", description: "Tema detectado en el sistema operativo." },
      { name: "setTheme", type: "(theme: string) => void", description: "Cambia el tema a un valor específico." },
      { name: "toggleTheme", type: "() => void", description: "Alterna entre light y dark." },
    ],
  },
  {
    name: "useFormControl",
    description: "Accede al contexto compartido de un formulario para enlazar labels, inputs y mensajes de error.",
    returns: [
      { name: "controlId", type: "string", description: "ID único para el control del campo." },
      { name: "descriptionId", type: "string | null", description: "ID para el texto de descripción/ayuda cuando existe un FormControl.Description montado." },
      { name: "messageId", type: "string | null", description: "ID para el mensaje de validación cuando existe un FormControl.Message montado." },
      { name: "invalid", type: "boolean", description: "Indica si el campo tiene errores." },
      { name: "disabled", type: "boolean", description: "Indica si el campo está inactivo." },
      { name: "required", type: "boolean", description: "Indica si el campo es obligatorio." },
    ],
  },
  {
    name: "useBreakpoint",
    description: "Informa sobre el tamaño del viewport y provee banderas convenientes para layouts adaptables.",
    returns: [
      { name: "breakpoint", type: "\"xs\" | \"sm\" | \"md\" | \"lg\" | \"xl\" | \"2xl\"", description: "Corte detectado." },
      { name: "width", type: "number | null", description: "Ancho actual del viewport." },
      { name: "isMobile", type: "boolean", description: "Cierto si width < md." },
      { name: "isTablet", type: "boolean", description: "Cierto si width entre md y lg." },
      { name: "isDesktop", type: "boolean", description: "Cierto si width >= lg." },
      { name: "ready", type: "boolean", description: "Falso durante el render inicial en servidor (SSR)." },
    ],
  },
  {
    name: "useMediaQuery",
    description: "Evalúa una consulta de medios y se suscribe a sus cambios de forma eficiente.",
    parameters: [
      { name: "query", type: "string", description: "Media query a evaluar (ej: '(min-width: 768px)')." },
      { name: "options.defaultValue", type: "boolean", description: "Valor devuelto antes de la hidratación (default: false)." },
    ],
  },
  {
    name: "useTabs",
    description: "Expone el estado sincronizado de una región de pestañas (Tabs).",
    returns: [
      { name: "value", type: "string | string[]", description: "Valor(es) de la pestaña activa." },
      { name: "size", type: "string", description: "Tamaño (xs, sm, md, lg)." },
      { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Eje de disposición." },
      { name: "setValue", type: "(value: string) => void", description: "Cambia la pestaña activa." },
    ],
  },
  {
    name: "useDropdown",
    description: "Hook interno expuesto para crear disparadores o paneles personalizados dentro de un Dropdown.",
  },
  {
    name: "useModal",
    description: "Permite gestionar el cierre de un diálogo modal desde componentes internos profundos.",
    returns: [
      { name: "open", type: "boolean", description: "Estado de apertura." },
      { name: "close", type: "() => void", description: "Función para cerrar el modal." },
    ],
  },
  {
    name: "useFloatingLayer",
    description: "Utilidad avanzada basada en Floating UI para gestionar el posicionamiento de capas flotantes.",
    parameters: [
      { name: "options", type: "object", description: "Configuración de posicionamiento (placement, offset, middleware)." }
    ],
    returns: "Objeto con refs (setReference, setFloating) y floatingStyles."
  },
  {
    name: "useQuickitFocusRing",
    description: "Determina si un componente debe mostrar el anillo de enfoque según la política global del provider.",
    parameters: [
      { name: "component", type: "string", description: "Opcional. Nombre del componente para revisar excepciones en disabledComponents." }
    ],
    returns: "Boolean que indica si el foco debe ser visible."
  },
  {
    name: "useQuickitFocusRingConfig",
    description: "Expone la política global de focus ring ya normalizada por el provider.",
    returns: [
      { name: "enabled", type: "boolean", description: "Indica si el focus ring está activo globalmente." },
      { name: "disabledComponents", type: "QuickitFocusRingComponent[]", description: "Listado de componentes que ignoran el focus ring aunque esté activo." },
    ],
  },
  {
    name: "useQuickitPressEffect",
    description: "Consulta el efecto visual preferido (none, transform o ripple) para interacciones táctiles o click.",
    returns: "El valor 'none', 'transform' o 'ripple' configurado globalmente."
  },
  {
    name: "useQuickitRadius",
    description: "Devuelve el valor CSS del radio base (--qk-radius) configurado en QuickitProvider.",
    returns: "String con el valor CSS del radio (ej: '0.75rem', '1rem')."
  },
  {
    name: "useQuickitCustomScrollbar",
    description: "Indica si el scrollbar custom global está activo según la prop customScrollbar de QuickitProvider.",
    returns: "Boolean que indica si el scrollbar theming está habilitado."
  },
  {
    name: "useQuickitRipple",
    description: "Verifica si el efecto de ondas (ripple) está activo para un componente dado, respetando la política de pressEffect y el listado de componentes integrados.",
    parameters: [
      { name: "component", type: "string", description: "Opcional. Nombre del componente para revisar excepciones." }
    ],
    returns: "Boolean que indica si se debe renderizar el ripple."
  },
  {
    name: "useQuickitRippleConfig",
    description: "Expone la política global de ripple ya normalizada por el provider.",
    returns: [
      { name: "enabled", type: "boolean", description: "Indica si el ripple está activo globalmente." },
      { name: "disabledComponents", type: "QuickitRippleComponent[]", description: "Listado de componentes que no deben mostrar ripple aunque el provider lo tenga activo." },
    ],
  },
];

export const WEBSITE_COMPONENT_GROUPS = [
  {
    title: "Acciones",
    items: [
      {
        slug: "button",
        name: "Button",
        description: "Acción base para triggers, CTA e icon buttons.",
      },
      {
        slug: "link",
        name: "Link",
        description: "Enlace de texto o enlace con apariencia de botón.",
      },
      {
        slug: "badge",
        name: "Badge",
        description: "Etiqueta compacta para estado, categoría o recuento.",
      },
      {
        slug: "button-group",
        name: "ButtonGroup",
        isNew: true,
        description: "Agrupa botones en un contenedor visual conectado.",
      },
    ],
  },
  {
    title: "Campos",
    items: [
      {
        slug: "form-control",
        name: "FormControl",
        description: "Contexto compartido para label, descripción y mensajes.",
      },
      {
        slug: "label",
        name: "Label",
        description: "Etiqueta accesible para campos y controles.",
      },
      {
        slug: "input",
        name: "Input",
        description: "Campo base con support para search, password y addons.",
      },
      {
        slug: "textarea",
        name: "Textarea",
        description: "Área de texto multi línea alineada con Input.",
      },
      {
        slug: "select",
        name: "Select",
        description: "Selector composable con trigger y panel flotante.",
      },
      {
        slug: "checkbox",
        name: "Checkbox",
        description: "Control binario con label y handlers explícitos.",
      },
      {
        slug: "radio",
        name: "Radio",
        description: "Selección exclusiva con API coherente con Checkbox.",
      },
      {
        slug: "switch",
        name: "Switch",
        description: "Toggle visual para estados activado/desactivado.",
      },
      {
        slug: "range",
        name: "Range",
        description: "Slider nativo con tokens de color y tamaño.",
      },
    ],
  },
  {
    title: "Visuales",
    items: [
      {
        slug: "avatar",
        name: "Avatar",
        description: "Avatar base con grupo, presencia, initials y chip.",
      },
      {
        slug: "progress",
        name: "Progress",
        description: "Indicador de progreso lineal con color y tamaño.",
      },
      {
        slug: "skeleton",
        name: "Skeleton",
        description: "Marcador de carga para line, rect y circle.",
      },
      {
        slug: "user-chip",
        name: "UserChip",
        description: "Chip de usuario con avatar, nombre y presencia.",
      },
      {
        slug: "divider",
        name: "Divider",
        isNew: true,
        description: "Línea separadora horizontal o vertical con label opcional.",
      },
    ],
  },
  {
    title: "Lógicas",
    items: [
      {
        slug: "show",
        name: "Show",
        description: "Render condicional simple con fallback.",
      },
      {
        slug: "render-switch",
        name: "RenderSwitch",
        description: "Control declarativo para varios estados posibles.",
      },
      {
        slug: "for",
        name: "For",
        description: "Iteración declarativa con fallback vacío.",
      },

    ],
  },
  {
    title: "Selectores compuestos",
    items: [
      {
        slug: "input-group",
        name: "InputGroup",
        description: "Contenedor para inputs, addons y acciones acopladas.",
      },
      {
        slug: "date-picker",
        name: "DatePicker",
        description: "Selector de fecha con calendario en popover.",
      },
      {
        slug: "time-picker",
        name: "TimePicker",
        description: "Selector de hora con listas de horas y minutos.",
      },
    ],
  },
  {
    title: "Navegación",
    items: [
      {
        slug: "accordion",
        name: "Accordion",
        description: "Secciones colapsables con soporte single o multiple.",
      },
      {
        slug: "breadcrumb",
        name: "Breadcrumb",
        description: "Ruta jerárquica con links y current item.",
      },
      {
        slug: "pagination",
        name: "Pagination",
        description: "Paginación controlada o no controlada.",
      },
      {
        slug: "tabs",
        name: "Tabs",
        description: "Navegación por paneles con teclado y modo manual.",
      },
      {
        slug: "stepper",
        name: "Stepper",
        description: "Pasos numerados para flujos guiados.",
      },
    ],
  },
  {
    title: "Overlays",
    items: [
      {
        slug: "dropdown",
        name: "Dropdown",
        description: "Menú flotante composable con items y separadores.",
      },
      {
        slug: "drawer",
        name: "Drawer",
        description: "Panel lateral o inferior con overlay y acciones.",
      },
      {
        slug: "popover",
        name: "Popover",
        description: "Capa contextual flotante con trigger click u hover.",
      },
      {
        slug: "tooltip",
        name: "Tooltip",
        description: "Ayuda contextual breve sobre hover o focus.",
      },
      {
        slug: "modal",
        name: "Modal",
        description: "Overlay con trigger, contenido y acciones compuestas.",
      },


    ],
  },
  {
    title: "Estado",
    items: [
      {
        slug: "alert",
        name: "Alert",
        description: "Mensaje inline con dismiss manual y auto-dismiss opcional.",
      },
      {
        slug: "toaster",
        name: "Toaster",
        description: "Toasts con portal; monta `<Toaster />` y usa `toast()`.",
      },
      {
        slug: "empty-state",
        name: "EmptyState",
        description: "Estado vacío con título, descripción y acciones.",
      },
    ],
  },
  {
    title: "Tablas",
    items: [
      {
        slug: "data-table",
        name: "DataTable",
        description: "Tabla con ordenación por columnas y cabecera sticky.",
      },
    ],
  },
  {
    title: "Layout",
    items: [
      {
        slug: "container",
        name: "Container",
        isNew: true,
        description: "Contenedor centrado con max-width responsivo y padding.",
      },
      {
        slug: "card",
        name: "Card",
        isNew: true,
        description: "Contenedor versátil con header, body y footer.",
      },
    ],
  },
];

export const WEBSITE_COMPONENT_LOOKUP = Object.fromEntries(
  WEBSITE_COMPONENT_GROUPS.flatMap((group) =>
    group.items.map((item) => [item.slug, { ...item, group: group.title }]),
  ),
);
