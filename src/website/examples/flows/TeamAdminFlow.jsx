import { Alert, Avatar, Badge, Button, Drawer, Dropdown } from "@/lib";
import { useState } from "react";

export function TeamAdminFlow() {
  const [users, setUsers] = useState([
    { id: 1, name: "Ada Lovelace", role: "Propietaria", initials: "AL" },
    { id: 2, name: "Grace Hopper", role: "Editora", initials: "GH" },
    { id: 3, name: "Margaret Hamilton", role: "Consulta", initials: "MH" },
  ]);
  const [notice, setNotice] = useState("");

  const changeRole = (userId, role) => {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === userId ? { ...user, role } : user,
      ),
    );
    setNotice("Los cambios de roles se conservan solo en esta vista.");
  };

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Administración de equipo</h3>
        <Button
          size="sm"
          color="primary"
          onClick={() => setNotice("La invitación no se envía a ningún servicio.")}
        >
          Invitar persona
        </Button>
      </div>
      <div className="flex flex-col gap-2">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between gap-2 rounded-md border border-neutral-200 px-3 py-2 dark:border-neutral-800"
          >
            <div className="flex items-center gap-3">
              <Avatar>
                <Avatar.Fallback>{user.initials}</Avatar.Fallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">{user.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge size="sm" variant="soft" color="neutral">
                {user.role}
              </Badge>
              <Dropdown>
                <Dropdown.Trigger asChild>
                  <Button
                    size="sm"
                    color="neutral"
                    variant="outline"
                    aria-label={`Acciones para ${user.name}`}
                  >
                    Acciones
                  </Button>
                </Dropdown.Trigger>
                <Dropdown.Content>
                  <Dropdown.Item onClick={() => changeRole(user.id, "Editora")}>
                    Asignar rol de edición
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => changeRole(user.id, "Consulta")}>
                    Asignar rol de consulta
                  </Dropdown.Item>
                </Dropdown.Content>
              </Dropdown>
            </div>
          </div>
        ))}
      </div>
      <Drawer placement="right">
        <Drawer.Trigger asChild>
          <Button variant="outline" color="neutral">
            Ver permisos avanzados
          </Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Permisos por módulo</Drawer.Title>
          </Drawer.Header>
          <Drawer.Body>
            Propietario: acceso completo. Editor: edición parcial. Consulta:
            solo lectura. Los cambios de este ejemplo no modifican permisos reales.
          </Drawer.Body>
        </Drawer.Content>
      </Drawer>
      {notice && (
        <Alert color="info" title="Demostración local" description={notice} />
      )}
    </div>
  );
}
