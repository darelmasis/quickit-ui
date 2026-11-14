import { lazy } from "react";

export const EXAMPLE_FLOWS = [
  {
    id: "onboarding-auth",
    label: "Onboarding + Auth",
    title: "Onboarding y autenticación",
    description: "Registro, login y validaciones del inicio de producto.",
    Component: lazy(() =>
      import("./OnboardingAuthFlow").then(({ OnboardingAuthFlow }) => ({
        default: OnboardingAuthFlow,
      })),
    ),
  },
  {
    id: "dashboard-table",
    label: "Dashboard + Tabla",
    title: "Dashboard operativo con tabla",
    description: "Filtros, tabla, estados y paginación en un panel real.",
    Component: lazy(() =>
      import("./DashboardTableFlow").then(({ DashboardTableFlow }) => ({
        default: DashboardTableFlow,
      })),
    ),
  },
  {
    id: "settings-theme",
    label: "Settings + Theme",
    title: "Pantalla de ajustes y tema",
    description: "Preferencias reales de UI con confirmaciones y guardado.",
    Component: lazy(() =>
      import("./SettingsThemeFlow").then(({ SettingsThemeFlow }) => ({
        default: SettingsThemeFlow,
      })),
    ),
  },
  {
    id: "notifications-inbox",
    label: "Notificaciones",
    title: "Inbox de notificaciones de producto",
    description: "Alertas reales, estado vacío y acciones de seguimiento.",
    Component: lazy(() =>
      import("./NotificationsInboxFlow").then(
        ({ NotificationsInboxFlow }) => ({
          default: NotificationsInboxFlow,
        }),
      ),
    ),
  },
  {
    id: "checkout-payment",
    label: "Checkout",
    title: "Checkout y pago",
    description: "Flujo de pago con pasos, validación y confirmación.",
    Component: lazy(() =>
      import("./CheckoutFlow").then(({ CheckoutFlow }) => ({
        default: CheckoutFlow,
      })),
    ),
  },
  {
    id: "scheduling",
    label: "Scheduling",
    title: "Agendado y disponibilidad",
    description: "Date/Time picker + duración + estado sin disponibilidad.",
    Component: lazy(() =>
      import("./SchedulingFlow").then(({ SchedulingFlow }) => ({
        default: SchedulingFlow,
      })),
    ),
  },
  {
    id: "team-admin",
    label: "Team Admin",
    title: "Administración de equipo",
    description: "Miembros, roles, acciones y panel lateral de permisos.",
    Component: lazy(() =>
      import("./TeamAdminFlow").then(({ TeamAdminFlow }) => ({
        default: TeamAdminFlow,
      })),
    ),
  },
];
