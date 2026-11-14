import { Alert, Button, Modal, Radio, Select, Switch } from "@/lib";
import { useState } from "react";

export function SettingsThemeFlow() {
  const [density, setDensity] = useState("comfortable");
  const [themeMode, setThemeMode] = useState("system");
  const [emailUpdates, setEmailUpdates] = useState(true);
  const [notice, setNotice] = useState("Cambia una opción para probar el estado local.");

  const resetSettings = () => {
    setDensity("comfortable");
    setThemeMode("system");
    setEmailUpdates(true);
    setNotice("Las opciones volvieron a sus valores iniciales.");
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col gap-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <h3 className="font-semibold">Preferencias de interfaz</h3>
        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm text-neutral-600 dark:text-neutral-400">
            Preferencia de tema
          </legend>
          <div className="flex flex-wrap gap-4">
            <Radio
              name="theme"
              value="light"
              label="Claro"
              checked={themeMode === "light"}
              onChange={() => setThemeMode("light")}
            />
            <Radio
              name="theme"
              value="dark"
              label="Oscuro"
              checked={themeMode === "dark"}
              onChange={() => setThemeMode("dark")}
            />
            <Radio
              name="theme"
              value="system"
              label="Sistema"
              checked={themeMode === "system"}
              onChange={() => setThemeMode("system")}
            />
          </div>
        </fieldset>
        <div className="flex flex-col gap-3">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Densidad</p>
          <Select
            aria-label="Densidad de la interfaz"
            value={density}
            onValueChange={setDensity}
          >
            <option value="compact">Compacta</option>
            <option value="comfortable">Cómoda</option>
            <option value="relaxed">Amplia</option>
          </Select>
        </div>
        <Switch
          checked={emailUpdates}
          onCheckedChange={setEmailUpdates}
          label="Notificaciones por email"
        />
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <h3 className="font-semibold">Acciones</h3>
        <Alert
          color="info"
          title="Preferencias locales"
          description={`${notice} Tema: ${themeMode}, densidad: ${density}, correos: ${emailUpdates ? "activados" : "desactivados"}.`}
        />
        <Modal>
          <Modal.Trigger asChild>
            <Button color="neutral" variant="outline" fullWidth>
              Reiniciar ajustes
            </Button>
          </Modal.Trigger>
          <Modal.Content>
            <Modal.Header>
              <Modal.Title>Restaurar configuración</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              Se resetearán tema, densidad y notificaciones a valores por defecto.
            </Modal.Body>
            <Modal.Actions>
              <Modal.Action variant="outline">Cancelar</Modal.Action>
              <Modal.Action color="danger" onClick={resetSettings}>
                Confirmar reset
              </Modal.Action>
            </Modal.Actions>
          </Modal.Content>
        </Modal>
        <Button
          color="primary"
          fullWidth
          onClick={() => setNotice("Los cambios se mantienen solo durante esta sesión.")}
        >
          Guardar cambios
        </Button>
      </div>
    </div>
  );
}
