const componentDocModules = import.meta.glob("./*.doc.jsx");

export async function loadComponentDoc(slug) {
  const loadModule = componentDocModules[`./${slug}.doc.jsx`];

  if (!loadModule) {
    return null;
  }

  const module = await loadModule();
  return (
    Object.values(module).find(
      (value) =>
        value &&
        typeof value === "object" &&
        typeof value.name === "string" &&
        typeof value.previewCode === "string",
    ) ?? null
  );
}
