import {
  Badge,
  Button,
  DataTable,
  Input,
  InputGroup,
  Pagination,
  Select,
  Skeleton,
  Alert,
} from "@/lib";
import { useMemo, useState } from "react";

const ROWS_PER_PAGE = 3;

const ROWS = [
  { id: 1, flow: "Onboarding B2B", owner: "Ada", status: "Activo" },
  { id: 2, flow: "Billing portal", owner: "Grace", status: "Pendiente" },
  { id: 3, flow: "Support hub", owner: "Margaret", status: "Bloqueado" },
  { id: 4, flow: "Account recovery", owner: "Ada", status: "Activo" },
  { id: 5, flow: "Usage reports", owner: "Grace", status: "Pendiente" },
  { id: 6, flow: "Team invitations", owner: "Margaret", status: "Activo" },
];

function escapeCsvValue(value) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

export function DashboardTableFlow() {
  const [page, setPage] = useState(1);
  const [owner, setOwner] = useState("all");
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredRows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return ROWS.filter((row) => {
      const matchesQuery =
        !normalizedQuery ||
        `${row.flow} ${row.owner} ${row.status}`
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesOwner = owner === "all" || row.owner === owner;
      const matchesStatus = status === "all" || row.status === status;
      return matchesQuery && matchesOwner && matchesStatus;
    });
  }, [owner, query, status]);
  const pageCount = Math.max(1, Math.ceil(filteredRows.length / ROWS_PER_PAGE));
  const visibleRows = filteredRows.slice(
    (page - 1) * ROWS_PER_PAGE,
    page * ROWS_PER_PAGE,
  );
  const columns = [
    { key: "flow", header: "Flujo" },
    { key: "owner", header: "Responsable" },
    {
      key: "status",
      header: "Estado",
      render: (row) => (
        <Badge
          size="sm"
          variant="soft"
          color={
            row.status === "Activo"
              ? "success"
              : row.status === "Pendiente"
                ? "warning"
                : "danger"
          }
        >
          {row.status}
        </Badge>
      ),
    },
  ];

  const resetPage = () => setPage(1);

  const exportCsv = () => {
    const csvRows = [
      ["Flujo", "Responsable", "Estado"],
      ...filteredRows.map(({ flow, owner: rowOwner, status: rowStatus }) => [
        flow,
        rowOwner,
        rowStatus,
      ]),
    ];
    const csv = csvRows.map((row) => row.map(escapeCsvValue).join(",")).join("\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = "quickit-flujos.csv";
    downloadLink.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
        <div className="grid gap-3 lg:grid-cols-[1.2fr_0.9fr_0.7fr_auto]">
          <InputGroup attached>
            <InputGroup.Addon align="inline-start">Buscar</InputGroup.Addon>
            <Input
              aria-label="Buscar flujos"
              placeholder="Onboarding, billing..."
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                resetPage();
              }}
            />
          </InputGroup>
          <Select
            aria-label="Filtrar por responsable"
            value={owner}
            onValueChange={(value) => {
              setOwner(value);
              resetPage();
            }}
            placeholder="Responsable"
          >
            <option value="all">Todos los responsables</option>
            <option value="Ada">Ada</option>
            <option value="Grace">Grace</option>
            <option value="Margaret">Margaret</option>
          </Select>
          <Select
            aria-label="Filtrar por estado"
            value={status}
            onValueChange={(value) => {
              setStatus(value);
              resetPage();
            }}
          >
            <option value="all">Todos los estados</option>
            <option value="Activo">Activos</option>
            <option value="Pendiente">Pendientes</option>
            <option value="Bloqueado">Bloqueados</option>
          </Select>
          <Button
            color="primary"
            onClick={() =>
              setNotice("La creación no está conectada a un servicio en este ejemplo.")
            }
          >
            Nuevo flujo
          </Button>
        </div>
      </div>

      {notice && (
        <Alert
          color="info"
          title="Ejemplo local"
          description={notice}
        />
      )}

      <div aria-busy={isLoading}>
        {isLoading ? (
          <div
            role="status"
            aria-label="Cargando flujos"
            className="flex flex-col gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800"
          >
            <Skeleton shape="line" className="h-4 w-full" />
            <Skeleton shape="line" className="h-4 w-4/5" />
            <Skeleton shape="line" className="h-4 w-2/3" />
            <span className="sr-only">Cargando flujos...</span>
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={visibleRows}
            rowKey={(row) => row.id}
          />
        )}
      </div>

      <div className="flex flex-col items-center gap-3 rounded-lg border border-neutral-200 p-4 dark:border-neutral-800 sm:flex-row sm:justify-between">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          {filteredRows.length} resultados
        </p>
        <Pagination page={page} count={pageCount} onPageChange={setPage} />
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            size="sm"
            variant="outline"
            color="neutral"
            onClick={exportCsv}
          >
            Exportar CSV
          </Button>
          <Button
            size="sm"
            variant="outline"
            color="neutral"
            onClick={() => setIsLoading((current) => !current)}
            aria-pressed={isLoading}
          >
            {isLoading ? "Mostrar datos" : "Simular carga"}
          </Button>
        </div>
      </div>
    </div>
  );
}
