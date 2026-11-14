


import { QUICKIT_PROVIDER_SNIPPET, THEME_PROVIDER_SNIPPET, THEME_TOGGLE_SNIPPET, THEME_READ_SNIPPET, THEME_FOUC_VITE_SNIPPET, THEME_FOUC_NEXT_SNIPPET, THEME_CLASSES_PATTERN_SNIPPET, THEME_CLASSES_USAGE_SNIPPET, THEME_CLASSES_INDEX_SNIPPET } from "@/website/docs-content";

import { PropsTable } from "@/website/components/DocsShared";
import WebsiteCodeBlock from "@/website/components/WebsiteCodeBlock";
import WebsiteSection from "@/website/components/WebsiteSection";

export default function ThemeDocsPage() {
  return (
    <>
      <WebsiteSection
                id="tema"
                title="Tema"
                description="Usa QuickitProvider cuando tu app ya resuelve el tema por su cuenta. Usa QuickitThemeProvider cuando quieres persistencia, soporte system y helpers de lectura. radius controla el border-radius global."
              >
                <div className="flex flex-col gap-8">
                  <p className="text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                    QuickitThemeProvider es un wrapper con estado que controla el tema
                    y luego renderiza QuickitProvider por debajo. QuickitProvider solo
                    aplica la política visual; no persiste ni muta el tema.
                  </p>
                  <div>
                    <h3
                      id="tema-proveedor"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Proveedor base
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Usa QuickitProvider si tu app ya controla el tema (por ejemplo,
                      con un state propio o un contexto externo).
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={QUICKIT_PROVIDER_SNIPPET}
                        language="jsx"
                      />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="tema-controlador"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Controlador de tema
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      QuickitThemeProvider añade persistencia, soporte system y un
                      hook para leer o cambiar el tema.
                    </p>
                    <div className="mt-4 flex flex-col gap-6">
                      <WebsiteCodeBlock
                        code={THEME_PROVIDER_SNIPPET}
                        language="jsx"
                      />
                      <WebsiteCodeBlock code={THEME_TOGGLE_SNIPPET} language="jsx" />
                    </div>
                    <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
                      useQuickitThemeController debe usarse dentro de
                      QuickitThemeProvider.
                    </p>
                  </div>
      
                  <div>
                    <h3
                      id="tema-lectura"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Lectura rápida del tema
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      useQuickitTheme devuelve el modo efectivo (light o dark) para
                      ajustar pequeños detalles de UI.
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock code={THEME_READ_SNIPPET} language="jsx" />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="tema-fouc"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Evitar parpadeo (FOUC)
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      El "Flash of Unstyled Content" ocurre porque React hidrata el
                      tema después del primer pintado. Para evitarlo, es necesario un
                      script síncrono en el{" "}
                      <code className="text-primary-500">&lt;head&gt;</code> que
                      bloquee el renderizado hasta que se aplique la clase correcta.
                    </p>
      
                    <div className="mt-6 flex flex-col gap-6">
                      <div>
                        <h4 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                          Vite / SPA (index.html)
                        </h4>
                        <div className="mt-2">
                          <WebsiteCodeBlock
                            code={THEME_FOUC_VITE_SNIPPET}
                            language="html"
                          />
                        </div>
                      </div>
      
                      <div>
                        <h4 className="text-sm font-semibold text-neutral-950 dark:text-neutral-50">
                          Next.js (Root Layout)
                        </h4>
                        <div className="mt-2">
                          <WebsiteCodeBlock
                            code={THEME_FOUC_NEXT_SNIPPET}
                            language="jsx"
                          />
                        </div>
                      </div>
                    </div>
      
                    <div className="mt-8">
                      <h4
                        id="tema-fouc-resumen"
                        className="text-sm font-semibold text-neutral-950 dark:text-neutral-50"
                      >
                        Resumen de implementación
                      </h4>
                      <ul className="mt-3 flex flex-col gap-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                        <li className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                          <span>
                            <strong className="text-neutral-950 dark:text-neutral-50">
                              ¿Por qué?
                            </strong>{" "}
                            Porque React se ejecuta después de que el navegador pinta
                            el HTML.
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                          <span>
                            <strong className="text-neutral-950 dark:text-neutral-50">
                              ¿Cómo?
                            </strong>{" "}
                            Con un script síncrono que modifique{" "}
                            <code className="font-mono text-xs">documentElement</code>.
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                          <span>
                            <strong className="text-neutral-950 dark:text-neutral-50">
                              ¿Cuándo?
                            </strong>{" "}
                            Inmediatamente, antes de que el navegador renderice el{" "}
                            <code className="font-mono text-xs">&lt;body&gt;</code>.
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
                          <span>
                            <strong className="text-neutral-950 dark:text-neutral-50">
                              ¿Dónde?
                            </strong>{" "}
                            En lo más alto de tu{" "}
                            <code className="font-mono text-xs">&lt;head&gt;</code>.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="tema-arquitectura-colores"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Arquitectura de colores
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Todos los componentes consumen colores semánticos que se mapean
                      directamente a colores nativos de Tailwind v4. Esto permite
                      sobrescribir cualquier tono desde{" "}
                      <code className="text-primary-500">@theme</code> sin variables
                      CSS intermedias ni capas de indirección.
                    </p>
                    <div className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-neutral-200 dark:border-neutral-800">
                            <th className="px-4 py-3 font-semibold text-neutral-950 dark:text-neutral-50">
                              Semántico
                            </th>
                            <th className="px-4 py-3 font-semibold text-neutral-950 dark:text-neutral-50">
                              Color Tailwind
                            </th>
                            <th className="px-4 py-3 font-semibold text-neutral-950 dark:text-neutral-50">
                              Ejemplo de uso
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                          {[
                            ["neutral", "neutral", "color=&quot;neutral&quot;"],
                            ["primary", "blue", "color=&quot;primary&quot;"],
                            ["secondary", "purple", "color=&quot;secondary&quot;"],
                            ["success", "green", "color=&quot;success&quot;"],
                            ["danger", "red", "color=&quot;danger&quot;"],
                            ["warning", "amber", "color=&quot;warning&quot;"],
                            ["info", "cyan", "color=&quot;info&quot;"],
                            ["light", "neutral", "color=&quot;light&quot;"],
                            ["dark", "neutral", "color=&quot;dark&quot;"],
                          ].map(([semantic, twColor, example]) => (
                            <tr
                              key={semantic}
                              className="text-neutral-600 dark:text-neutral-400"
                            >
                              <td className="px-4 py-2.5 font-mono text-xs">
                                {semantic}
                              </td>
                              <td className="px-4 py-2.5 font-mono text-xs">
                                {twColor}
                              </td>
                              <td className="px-4 py-2.5 font-mono text-xs">
                                {example}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400">
                      <strong className="text-neutral-950 dark:text-neutral-50">
                        Nota:
                      </strong>{" "}
                      <code className="text-primary-500">light</code> y{" "}
                      <code className="text-primary-500">dark</code> son neutros
                      porque representan fondos extremos, no acentos de estado.
                    </p>
                  </div>
      
                  <div>
                    <h3
                      id="tema-personalizar"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Personalizar colores
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Como no hay variables CSS intermedias (
                      <code className="text-primary-500">--color-primary</code>),
                      cambiar el tono de un color semántico es tan simple como
                      sobrescribir el color Tailwind subyacente en{" "}
                      <code className="text-primary-500">@theme</code>:
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={QUICKIT_PROVIDER_SNIPPET}
                        language="jsx"
                      />
                    </div>
      
                    <div className="mt-6">
                      <PropsTable
                        caption="Props de QuickitProvider"
                        props={[
                          {
                            name: "theme",
                            type: '"light" | "dark"',
                            defaultValue: '"light"',
                            description: "Modo de tema forzado.",
                          },
                          {
                            name: "radius",
                            type: '"sharp" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | string',
                            defaultValue: '"sm"',
                            description: "Radio base del que se derivan todos los border-radius de la librería. Acepta también un valor CSS directo (ej: \"1rem\").",
                          },
                          {
                            name: "focusRing",
                            type: "boolean | { enabled: boolean; disabledComponents: string[] }",
                            defaultValue: "true",
                            description: "Activa/desactiva el anillo de foco global, o por listado de componentes.",
                          },
                          {
                            name: "ripple",
                            type: "boolean | { enabled: boolean; disabledComponents: string[] }",
                            defaultValue: "true",
                            description: "Activa/desactiva el efecto ripple global. Solo aplica cuando pressEffect=\"ripple\".",
                          },
                          {
                            name: "pressEffect",
                            type: '"none" | "transform" | "ripple"',
                            defaultValue: '"transform"',
                            description: "Efecto visual al presionar: \"none\" desactiva todo, \"transform\" aplica escala, \"ripple\" activa ondas.",
                          },
                          {
                            name: "customScrollbar",
                            type: "boolean",
                            defaultValue: "true",
                            description: "Aplica un scrollbar personalizado con los colores del tema.",
                          },
                        ]}
                      />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Al cambiar{" "}
                      <code className="text-primary-500">--color-blue-600</code>,
                      se actualizan las utilidades que usan ese tono. Para cambiar
                      una escala completa, redefine también los tonos de esa familia
                      utilizados por los componentes. Los componentes con{" "}
                      <code className="text-primary-500">
                        color=&quot;primary&quot;
                      </code>{" "}
                      toman sus clases de la paleta azul configurada en Tailwind.
                    </p>
                  </div>
      
                  <div>
                    <h3
                      id="tema-theme-classes"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Sistema theme-classes
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Internamente, cada componente de quickit resuelve sus clases CSS
                      desde archivos dedicados en{" "}
                      <code className="text-primary-500">
                        src/lib/theme/theme-classes/
                      </code>
                      . Ningún componente JSX contiene literales como{" "}
                      <code className="text-primary-500">blue-600</code> o{" "}
                      <code className="text-primary-500">hover:bg-red-500</code>.
                    </p>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Los mapas separan los modos{" "}
                      <code className="text-primary-500">light</code> y{" "}
                      <code className="text-primary-500">dark</code>. La organización
                      depende del componente; algunos incluyen también variantes y
                      colores, y otros agrupan roles de estilo:
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={THEME_CLASSES_PATTERN_SNIPPET}
                        language="js"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      <code className="text-primary-500">useQuickitTheme</code>
                      devuelve directamente el modo efectivo. El componente lo usa
                      para seleccionar el mapa correspondiente:
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={THEME_CLASSES_USAGE_SNIPPET}
                        language="jsx"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Ejemplos de módulos actuales:
                    </p>
                    <div className="mt-4">
                      <WebsiteCodeBlock
                        code={THEME_CLASSES_INDEX_SNIPPET}
                        language=""
                      />
                    </div>
                  </div>
      
                  <div>
                    <h3
                      id="tema-modo-oscuro"
                      className="scroll-mt-28 text-base font-semibold text-neutral-950 dark:text-neutral-50"
                    >
                      Modo oscuro
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      En modo <code className="text-primary-500">system</code>, el
                      controlador consulta <code className="text-primary-500">prefers-color-scheme</code>.
                      Después aplica o retira la clase{" "}
                      <code className="text-primary-500">.dark</code> del elemento
                      raíz. Los mapas de <code className="text-primary-500">theme-classes</code>{" "}
                      también contienen valores diferenciados para{" "}
                      <code className="text-primary-500">light</code> y{" "}
                      <code className="text-primary-500">dark</code>.
                    </p>
                    <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                      Si la aplicación usa utilidades Tailwind{" "}
                      <code className="text-primary-500">dark:</code>, declara la
                      variante basada en clase en su CSS global; el ejemplo de
                      instalación incluye esa configuración.
                    </p>
                  </div>
                </div>
              </WebsiteSection>
    </>
  );
}
