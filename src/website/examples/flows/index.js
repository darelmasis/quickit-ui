import { lazy } from "react";

export const EXAMPLE_FLOWS = [
  {
    id: "onboarding-auth",
    category: "Acceso y colaboración",
    label: "Registro y acceso",
    title: "Registro y acceso",
    description:
      "Composición de pantallas de acceso con campos etiquetados y estados locales. Los datos no se envían a un servicio.",
    source: "OnboardingAuthFlow.jsx",
    components: ["alert", "badge", "button", "checkbox", "form-control", "input", "label", "link"],
    Component: lazy(() =>
      import("./OnboardingAuthFlow").then(({ OnboardingAuthFlow }) => ({
        default: OnboardingAuthFlow,
      })),
    ),
  },
  {
    id: "team-admin",
    category: "Acceso y colaboración",
    label: "Administración de equipo",
    title: "Administración de equipo",
    description:
      "Lista de miembros con menú de acciones y panel de permisos; los cambios son solo de presentación.",
    source: "TeamAdminFlow.jsx",
    components: ["avatar", "badge", "button", "drawer", "dropdown"],
    Component: lazy(() =>
      import("./TeamAdminFlow").then(({ TeamAdminFlow }) => ({
        default: TeamAdminFlow,
      })),
    ),
  },
  {
    id: "dashboard-table",
    category: "Operación",
    label: "Panel y tabla",
    title: "Panel de operaciones",
    description:
      "Búsqueda, filtros y paginación local sobre un conjunto pequeño de datos, con un estado de carga que puedes alternar.",
    source: "DashboardTableFlow.jsx",
    components: ["badge", "button", "data-table", "input", "input-group", "pagination", "select", "skeleton"],
    Component: lazy(() =>
      import("./DashboardTableFlow").then(({ DashboardTableFlow }) => ({
        default: DashboardTableFlow,
      })),
    ),
  },
  {
    id: "notifications-inbox",
    category: "Operación",
    label: "Notificaciones",
    title: "Centro de notificaciones",
    description:
      "Estados de alerta y vacío con acciones locales para actualizar la vista de ejemplo.",
    source: "NotificationsInboxFlow.jsx",
    components: ["alert", "badge", "button", "empty-state"],
    Component: lazy(() =>
      import("./NotificationsInboxFlow").then(
        ({ NotificationsInboxFlow }) => ({
          default: NotificationsInboxFlow,
        }),
      ),
    ),
  },
  {
    id: "scheduling",
    category: "Operación",
    label: "Programación",
    title: "Programación y disponibilidad",
    description:
      "Selección de fecha, hora y duración junto a un estado vacío. No crea una reserva real.",
    source: "SchedulingFlow.jsx",
    components: ["badge", "button", "date-picker", "empty-state", "range", "time-picker"],
    Component: lazy(() =>
      import("./SchedulingFlow").then(({ SchedulingFlow }) => ({
        default: SchedulingFlow,
      })),
    ),
  },
  {
    id: "settings-theme",
    category: "Preferencias",
    label: "Preferencias",
    title: "Preferencias de interfaz",
    description:
      "Controles locales de preferencia de tema, densidad y notificaciones, sin persistencia.",
    source: "SettingsThemeFlow.jsx",
    components: ["alert", "button", "modal", "radio", "select", "switch"],
    Component: lazy(() =>
      import("./SettingsThemeFlow").then(({ SettingsThemeFlow }) => ({
        default: SettingsThemeFlow,
      })),
    ),
  },
  {
    id: "checkout-payment",
    category: "Facturación",
    label: "Checkout",
    title: "Checkout de suscripción",
    description:
      "Composición de un formulario de suscripción con pasos y confirmación. No procesa pagos.",
    source: "CheckoutFlow.jsx",
    components: ["button", "form-control", "input", "label", "modal", "select", "stepper"],
    Component: lazy(() =>
      import("./CheckoutFlow").then(({ CheckoutFlow }) => ({
        default: CheckoutFlow,
      })),
    ),
  },
];

export const EXAMPLE_GROUPS = EXAMPLE_FLOWS.reduce((groups, flow) => {
  const group = groups.find((item) => item.category === flow.category);

  if (group) {
    group.flows.push(flow);
  } else {
    groups.push({ category: flow.category, flows: [flow] });
  }

  return groups;
}, []);
