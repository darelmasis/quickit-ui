import { Badge, Button, DatePicker, EmptyState, Range, TimePicker } from "@/lib";
import { useId, useState } from "react";

export function SchedulingFlow() {
  const [duration, setDuration] = useState(45);
  const [notice, setNotice] = useState("");
  const durationLabelId = useId();

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
      <div className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <h3 className="font-semibold">Programación de lanzamiento</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <DatePicker placeholder="Fecha de ejecución" />
          <TimePicker placeholder="Hora de inicio" minuteStep={15} />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p id={durationLabelId} className="text-sm text-neutral-500 dark:text-neutral-400">
              Duración (minutos)
            </p>
            <Badge variant="soft" color="primary">
              {duration} min
            </Badge>
          </div>
          <Range
            aria-labelledby={durationLabelId}
            value={duration}
            min={15}
            max={120}
            step={15}
            onValueChange={setDuration}
          />
        </div>
        <Button
          color="primary"
          onClick={() =>
            setNotice("La selección es local y no crea una reserva.")
          }
        >
          Revisar ventana
        </Button>
      </div>

      <div className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <h3 className="font-semibold">Disponibilidad</h3>
        <EmptyState align="center">
          <EmptyState.Title>Sin horarios de muestra</EmptyState.Title>
          <EmptyState.Description>
            No hay datos de disponibilidad conectados en este ejemplo.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Button
              size="sm"
              variant="outline"
              color="neutral"
              onClick={() =>
                setNotice("La disponibilidad semanal tampoco está conectada.")
              }
            >
              Consultar semana
            </Button>
          </EmptyState.Actions>
        </EmptyState>
      </div>
      {notice && (
        <p
          role="status"
          className="text-sm text-neutral-600 dark:text-neutral-400 lg:col-span-2"
        >
          {notice}
        </p>
      )}
    </div>
  );
}
