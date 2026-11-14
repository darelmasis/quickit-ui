import { describe, expect, it } from "vitest";
import { WEBSITE_COMPONENT_GROUPS } from "@/website/docs-metadata";
import { loadComponentDoc } from "@/website/component-docs";

describe("documentación de componentes del website", () => {
  it("carga una ficha válida por slug y mantiene preview con su código", async () => {
    const components = WEBSITE_COMPONENT_GROUPS.flatMap((group) => group.items);
    const docs = await Promise.all(
      components.map(({ slug }) => loadComponentDoc(slug)),
    );

    expect(docs).toHaveLength(components.length);
    const componentsWithoutExamples = docs.flatMap((doc, index) =>
      Array.isArray(doc?.examples) ? [] : [components[index].slug],
    );
    expect(componentsWithoutExamples).toEqual([]);

    docs.forEach((doc, index) => {
      expect(doc, `Ficha faltante: ${components[index].slug}`).toBeTruthy();
      expect(doc.name).toBe(components[index].name);
      expect(doc.description).toEqual(expect.any(String));
      expect(doc.preview).toBeTruthy();
      expect(doc.previewCode).toEqual(expect.any(String));
      expect(doc.installCode).toEqual(expect.any(String));
      doc.examples.forEach((example) => {
        if (example.preview) {
          expect(
            example.code,
            `Falta código para "${example.title}" en ${components[index].slug}`,
          ).toEqual(expect.any(String));
        }
      });
    });

    expect(await loadComponentDoc("not-a-component")).toBeNull();
  });
});
