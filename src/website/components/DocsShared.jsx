import { DataTable, For } from "@/lib";

const DOCS_PROPS_TABLE_COLUMNS = [
  {
    key: "name",
    header: "Prop",
    headerClassName: "normal-case tracking-normal text-sm",
    cellClassName: "align-top",
    render: (row) => (
      <p className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
        {row.name}
      </p>
    ),
  },
  {
    key: "type",
    header: "Tipo",
    headerClassName: "normal-case tracking-normal text-sm",
    cellClassName: "whitespace-normal align-top",
    render: (row) => (
      <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
        {row.type ?? "—"}
      </p>
    ),
  },
  {
    key: "defaultValue",
    header: "Default",
    headerClassName: "normal-case tracking-normal text-sm",
    cellClassName: "whitespace-normal align-top",
    render: (row) => (
      <p className="text-xs text-neutral-500 dark:text-neutral-400">
        {row.defaultValue ?? "—"}
      </p>
    ),
  },
  {
    key: "description",
    header: "Descripción",
    headerClassName: "normal-case tracking-normal text-sm",
    cellClassName: "min-w-[16rem] whitespace-normal align-top",
    render: (row) => (
      <p className="text-sm text-neutral-600 dark:text-neutral-400">
        {row.description ?? "—"}
      </p>
    ),
  },
];

export function PropsTable({ props, caption = "Tabla de props" }) {
  return (
    <DataTable
      caption={caption}
      columns={DOCS_PROPS_TABLE_COLUMNS}
      data={props}
      rowKey={(row, index) => row.name ?? index}
      stickyHeader={false}
    />
  );
}

export function NotesList({ notes }) {
  return (
    <ul className="flex list-none flex-col gap-3 p-0">
      <For each={notes}>
        {(note, index) => (
          <li
            key={`${note}-${index}`}
            className="border-l-2 border-neutral-300 pl-4 text-sm leading-7 text-neutral-600 dark:border-neutral-700 dark:text-neutral-400"
          >
            {note}
          </li>
        )}
      </For>
    </ul>
  );
}
