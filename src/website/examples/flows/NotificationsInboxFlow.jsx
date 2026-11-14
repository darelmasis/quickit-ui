import { Alert, Badge, Button, EmptyState } from "@/lib";
import { useState } from "react";

export function NotificationsInboxFlow() {
  const [notice, setNotice] = useState("");

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <h3 className="font-semibold">Actividad reciente</h3>
        <Alert
          color="warning"
          variant="outline"
          title="Evento pendiente"
          description="Hay una actualización de facturación por revisar."
        />
        <div className="flex flex-col gap-2">
          {[
            { id: 1, title: "Nuevo registro", kind: "success" },
            { id: 2, title: "Pago rechazado", kind: "danger" },
            { id: 3, title: "Cambio de plan", kind: "info" },
          ].map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-md border border-neutral-200 px-3 py-2 dark:border-neutral-800"
            >
              <span className="text-sm">{item.title}</span>
              <Badge size="sm" variant="soft" color={item.kind}>
                nuevo
              </Badge>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <h3 className="font-semibold">Estado vacío</h3>
        <EmptyState align="center">
          <EmptyState.Title>No hay notificaciones pendientes</EmptyState.Title>
          <EmptyState.Description>
            La acción actualiza el mensaje de demostración, sin consultar un servicio.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Button
              size="sm"
              variant="outline"
              color="neutral"
              onClick={() => setNotice("La bandeja de ejemplo está actualizada.")}
            >
              Actualizar vista
            </Button>
            <Button
              size="sm"
              color="primary"
              onClick={() => setNotice("La configuración de reglas no está conectada.")}
            >
              Ver reglas
            </Button>
          </EmptyState.Actions>
        </EmptyState>
      </div>
      {notice && (
        <Alert
          className="lg:col-span-2"
          color="info"
          title="Demostración local"
          description={notice}
        />
      )}
    </div>
  );
}
