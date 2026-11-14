import {
  Alert,
  Button,
  FormControl,
  Input,
  Label,
  Modal,
  Select,
  Stepper,
} from "@/lib";
import { useState } from "react";

export function CheckoutFlow() {
  const [activeStep, setActiveStep] = useState(1);
  const [notice, setNotice] = useState("");

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <h3 className="font-semibold">Checkout de suscripción</h3>
      <Stepper
        activeStep={activeStep}
        onStepChange={setActiveStep}
        steps={[
          { title: "Plan", description: "Seleccionar plan" },
          { title: "Pago", description: "Datos de demostración" },
          { title: "Confirmar", description: "Revisar selección" },
        ]}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormControl controlId="checkout-name" required>
          <Label>Nombre</Label>
          <Input placeholder="Ada Lovelace" />
        </FormControl>
        <FormControl controlId="checkout-email" required>
          <Label>Correo electrónico</Label>
          <Input type="email" placeholder="ada@quickit.dev" />
        </FormControl>
        <FormControl controlId="checkout-plan" required>
          <Label>Plan</Label>
          <Select defaultValue="growth">
            <option value="starter">Starter</option>
            <option value="growth">Growth</option>
            <option value="enterprise">Enterprise</option>
          </Select>
        </FormControl>
        <FormControl controlId="checkout-card">
          <Label>Referencia de pago (no funcional)</Label>
          <Input placeholder="No ingreses datos reales" />
        </FormControl>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          color="neutral"
          onClick={() => setNotice("La selección permanece solo en esta vista.")}
        >
          Guardar selección local
        </Button>
        <Modal>
          <Modal.Trigger asChild>
            <Button color="primary">Pagar y activar</Button>
          </Modal.Trigger>
          <Modal.Content>
            <Modal.Header>
              <Modal.Title>Confirmar compra</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              Este diálogo solo demuestra la composición del checkout. No se
              envía información ni se procesa un pago.
            </Modal.Body>
            <Modal.Actions>
              <Modal.Action variant="outline">Cancelar</Modal.Action>
              <Modal.Action
                color="primary"
                onClick={() =>
                  setNotice("Confirmación de demostración; no se realizó ningún pago.")
                }
              >
                Confirmar demo
              </Modal.Action>
            </Modal.Actions>
          </Modal.Content>
        </Modal>
      </div>
      {notice && (
        <Alert color="info" title="Estado de ejemplo" description={notice} />
      )}
    </div>
  );
}
