# Arquitectura

## Separación de responsabilidades

- `src/lib`: código fuente de la librería publicado desde el entry `src/lib/index.ts`.
- `src/website`: aplicación del sitio, documentación, navegación, demos y ejemplos.
- `src/lib/styles.css`: hoja de estilos fuente que Vite compila para el paquete.
- `tests`: pruebas runtime y una fixture de consumidor para las declaraciones TypeScript.

## Entradas públicas y empaquetado

`src/lib/index.ts` reexporta los módulos de `components`, `hooks`, `tokens`, `theme`, `utils` e `i18n`. Los componentes se agregan al barrel `src/lib/components/index.ts`; los módulos de los otros grupos se publican desde sus respectivos `index.ts`.

Vite produce los archivos del paquete en `dist/`: ESM, CJS y una sola hoja `styles.css`. El tipo público se mantiene manualmente en `src/lib/quickit-ui.d.ts` y `scripts/copy-types.mjs` copia las declaraciones al directorio de distribución. `package.json` define los entrypoints y el subpath `quickit-ui/styles.css`; el allowlist de `files` excluye source maps y artefactos internos.

`npm run pack:check` reconstruye el directorio de distribución, crea un tarball, verifica su contenido e instala ese tarball en un consumidor temporal. El procedimiento valida imports ESM/CJS, tipos, el subpath CSS y que el CSS compile desde el paquete instalado.

Las páginas de documentación del sitio se encuentran bajo `src/website/sections`, los ejemplos bajo `src/website/examples` y el contenido de guías compartidas en `src/website/docs-content.js`.

## Componentes

Los componentes viven bajo `src/lib/components/<componente>/`. Sus exports públicos se centralizan en `src/lib/components/index.ts`; no se requiere un `index.js` por componente. Las implementaciones actuales combinan TypeScript y TSX, por lo que las extensiones y firmas deben seguir el módulo concreto en vez de una plantilla `.jsx` genérica.

Las APIs compuestas se exponen mediante propiedades estáticas cuando el componente las ofrece, por ejemplo `Tabs.List` y `FormControl.Description`. Los subcomponentes que también tengan export nombrado se deben verificar en el barrel antes de usarlos como tales.

## Tokens y temas

`src/lib/tokens/index.ts` define las colecciones y tipos de tokens. `src/lib/theme/index.ts` reúne providers, hooks de políticas visuales, el controlador de tema, utilidades de radio y mapas de clases en `src/lib/theme/theme-classes/`.

La taxonomía de colores usa `QuickitSemanticColor` para los colores de props. `QUICKIT_ACCENT_COLORS` contiene los colores utilizables como acentos —incluye `neutral` y colores de estado— y excluye `light` y `dark`; las colecciones de acentos, estados y neutros se solapan deliberadamente.

Los archivos de `theme-classes` son módulos `.ts`, exportados por `src/lib/theme/theme-classes/index.ts`. La forma de sus mapas varía por componente; por ejemplo, `ACTION_CONTROL_THEME_CLASSES` organiza los valores por modo, variante y color. No todos los mapas tienen la forma `modo → color`.

`useQuickitTheme()` devuelve directamente el modo efectivo (`"light"` o `"dark"`). `QuickitThemeProvider` mantiene la preferencia (`"system"`, `"light"` o `"dark"`), persiste la selección y aplica la clase `.dark` al elemento raíz cuando el modo efectivo es oscuro. `QuickitProvider` configura las políticas visuales sin ofrecer el controlador persistente.

## Estilos y Tailwind CSS 4

Los consumidores importan la hoja publicada, no la hoja fuente:

```css
@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

Mantener Quickit antes de Tailwind permite que las utilidades de la aplicación queden después en la cascada. El tema de Quickit mapea los colores semánticos a familias nativas de Tailwind: `primary` a `blue`, `secondary` a `purple`, `success` a `green`, `danger` a `red`, `warning` a `amber`, `info` a `cyan`, y los neutros a `neutral`.

La personalización se hace sobrescribiendo los tokens Tailwind que se usan en las clases, por ejemplo:

```css
@theme {
  --color-blue-600: oklch(0.5 0.2 240);
  --color-purple-500: oklch(0.6 0.25 280);
}
```

Cada variable modifica ese tono concreto. Si se busca sustituir una escala completa, hay que definir también los demás tonos de esa familia que utilizan las clases de los componentes.

## Desarrollo

El manifiesto conserva `engines.node >=18` para consumidores. El desarrollo y build del repositorio requieren `^20.19.0 || >=22.12.0`, según el mínimo de Vite 8.

```bash
npm run dev
npm run lint
npm test
npm run test:types
npm run build
npm run build:docs
```
