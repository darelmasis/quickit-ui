export type PlaygroundJsonValue =
  | string
  | number
  | boolean
  | null
  | PlaygroundJsonValue[]
  | { [key: string]: PlaygroundJsonValue };

export type PlaygroundPropValue = PlaygroundJsonValue | undefined;

export interface SerializePlaygroundPropsOptions {
  props: Readonly<Record<string, unknown>>;
  allowedProps: readonly string[];
  defaults?: Readonly<Record<string, unknown>>;
}

export interface SerializePlaygroundCodeOptions
  extends SerializePlaygroundPropsOptions {
  componentName: string;
  children?: string | null;
  additionalImports?: readonly string[];
}

function assertSerializable(
  value: unknown,
  path: string,
  ancestors: WeakSet<object>,
): asserts value is PlaygroundJsonValue {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "boolean"
  ) {
    return;
  }

  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      throw new TypeError(`El valor de "${path}" debe ser un número finito.`);
    }
    return;
  }

  if (Array.isArray(value)) {
    if (ancestors.has(value)) {
      throw new TypeError(`El valor de "${path}" no puede tener referencias cíclicas.`);
    }
    ancestors.add(value);
    value.forEach((item, index) =>
      assertSerializable(item, `${path}[${index}]`, ancestors),
    );
    ancestors.delete(value);
    return;
  }

  if (typeof value === "object") {
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== Object.prototype && prototype !== null) {
      throw new TypeError(`El valor de "${path}" debe ser un objeto simple.`);
    }
    if (ancestors.has(value)) {
      throw new TypeError(`El valor de "${path}" no puede tener referencias cíclicas.`);
    }
    ancestors.add(value);
    Object.entries(value).forEach(([key, item]) =>
      assertSerializable(item, `${path}.${key}`, ancestors),
    );
    ancestors.delete(value);
    return;
  }

  throw new TypeError(`El valor de "${path}" no se puede representar en JSX.`);
}

function serializeProp(
  name: string,
  value: unknown,
  defaultValue: unknown,
): string | null {
  if (value === undefined || value === null || Object.is(value, defaultValue)) {
    return null;
  }

  if (typeof value === "boolean") {
    return value ? name : `${name}={false}`;
  }

  if (typeof value === "string") {
    return `${name}={${JSON.stringify(value)}}`;
  }

  assertSerializable(value, name, new WeakSet());
  return `${name}={${JSON.stringify(value)}}`;
}

export function serializePlaygroundProps({
  props,
  allowedProps,
  defaults = {},
}: SerializePlaygroundPropsOptions): string {
  const allowed = new Set(allowedProps);

  return Object.entries(props)
    .filter(([name]) => allowed.has(name))
    .map(([name, value]) => {
      if (!/^[A-Za-z_:][A-Za-z0-9_.:-]*$/.test(name)) {
        throw new TypeError(`El nombre de propiedad "${name}" no es válido en JSX.`);
      }

      const defaultValue = Object.hasOwn(defaults, name)
        ? defaults[name]
        : typeof value === "boolean"
          ? false
          : undefined;
      return serializeProp(name, value, defaultValue);
    })
    .filter((prop): prop is string => prop !== null)
    .join(" ");
}

export function serializePlaygroundCode({
  componentName,
  props,
  allowedProps,
  defaults = {},
  children,
  additionalImports = [],
}: SerializePlaygroundCodeOptions): string {
  if (!/^[A-Z][A-Za-z0-9]*$/.test(componentName)) {
    throw new TypeError(`El componente "${componentName}" no es un nombre público válido.`);
  }

  const childComponentNames = Array.from(
    children?.matchAll(/<\/?([A-Z][A-Za-z0-9.]*)\b/g) ?? [],
    (match) => match[1].split(".")[0],
  );
  const imports = Array.from(
    new Set([componentName, ...childComponentNames, ...additionalImports]),
  ).sort();
  const serializedProps = serializePlaygroundProps({
    props,
    allowedProps,
    defaults,
  });
  const openingTag = `<${componentName}${serializedProps ? ` ${serializedProps}` : ""}`;
  const content = children?.trim();

  if (!content) {
    return `import { ${imports.join(", ")} } from "quickit-ui";\n\n${openingTag} />`;
  }

  const indentedChildren = content
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n");

  return `import { ${imports.join(", ")} } from "quickit-ui";\n\n${openingTag}>\n${indentedChildren}\n</${componentName}>`;
}
