import {
  Alert,
  Badge,
  Button,
  Checkbox,
  FormControl,
  Input,
  Label,
  Link,
} from "@/lib";
import { useState } from "react";

export function OnboardingAuthFlow() {
  const [action, setAction] = useState("");

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col gap-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Acceso al workspace</h3>
          <Badge color="primary" variant="soft">
            Demo
          </Badge>
        </div>
        <FormControl controlId="login-email" required>
          <Label>Correo</Label>
          <Input type="email" placeholder="team@quickit.dev" />
        </FormControl>
        <FormControl controlId="login-password" required invalid>
          <Label>Contraseña</Label>
          <Input type="password" passwordToggle placeholder="••••••••" />
          <FormControl.Message>Credenciales no coinciden</FormControl.Message>
        </FormControl>
        <div className="flex items-center justify-between">
          <Checkbox label="Recordarme por 30 días" />
          <Link href="/docs/components/input" className="text-xs">
            Consultar Input
          </Link>
        </div>
        <Button
          color="primary"
          fullWidth
          onClick={() => setAction("El formulario de acceso es una demostración local.")}
        >
          Entrar
        </Button>
      </div>

      <div className="flex flex-col gap-4 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <h3 className="font-semibold">Crear un workspace</h3>
        <FormControl controlId="workspace-name" required>
          <Label>Nombre del equipo</Label>
          <Input placeholder="Equipo de producto" />
        </FormControl>
        <FormControl controlId="workspace-subdomain" required>
          <Label>Subdominio</Label>
          <Input placeholder="equipo" />
        </FormControl>
        <FormControl controlId="workspace-email" required>
          <Label>Correo principal</Label>
          <Input type="email" placeholder="equipo@quickit.dev" />
        </FormControl>
        <Button
          color="neutral"
          variant="outline"
          fullWidth
          onClick={() => setAction("La creación del workspace no se envía ni se guarda.")}
        >
          Crear cuenta
        </Button>
      </div>

      {action && (
        <Alert
          className="lg:col-span-2"
          color="info"
          title="Vista de demostración"
          description={action}
        />
      )}
    </div>
  );
}
