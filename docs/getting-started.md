# Primeros pasos

## Requisitos del proyecto consumidor

- Node.js `>=18`
- React y React DOM `^18.2.0` o `^19.0.0`
- Tailwind CSS 4 si el proyecto también usa Tailwind

## Instalación

```bash
npm install quickit-ui
```

Importa los estilos de Quickit una sola vez. Si usas Tailwind CSS 4, declara primero Quickit y después Tailwind para que las utilidades de la aplicación queden al final de la cascada:

```css
/* src/index.css */
@import "quickit-ui/styles.css";
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

En un proyecto que no usa Tailwind CSS, importa la hoja de estilos desde el entry de la aplicación:

```ts
import "quickit-ui/styles.css";
```

## Provider y tema

Usa `QuickitProvider` para configurar el tema visual, el idioma y las políticas de interacción:

```jsx
import { QuickitProvider } from "quickit-ui";

export function AppProviders({ children }) {
  return (
    <QuickitProvider theme="light" lang="es">
      {children}
    </QuickitProvider>
  );
}
```

Si necesitas persistir la preferencia del usuario y admitir `system`, usa `QuickitThemeProvider`:

```jsx
import { QuickitThemeProvider } from "quickit-ui";

export function AppProviders({ children }) {
  return (
    <QuickitThemeProvider defaultTheme="system" lang="es">
      {children}
    </QuickitThemeProvider>
  );
}
```

Ambos providers aceptan `lang="es"` o `lang="en"`. Para leer o cambiar el tema persistente están disponibles `useQuickitTheme` y `useQuickitThemeController`.

## Uso básico

```jsx
import { Button, Input, QuickitThemeProvider } from "quickit-ui";

export default function App() {
  return (
    <QuickitThemeProvider defaultTheme="system">
      <main>
        <label htmlFor="email">Correo</label>
        <Input id="email" type="email" placeholder="equipo@quickit.dev" />
        <Button color="primary">Empezar</Button>
      </main>
    </QuickitThemeProvider>
  );
}
```

## Estructura del repositorio

- `src/lib/index.ts`: entry de la librería y reexports públicos.
- `src/lib/components/index.ts`: barrel de componentes.
- `src/lib/tokens`, `src/lib/theme`, `src/lib/hooks`, `src/lib/utils` y `src/lib/i18n`: tokens y módulos compartidos.
- `src/lib/styles.css`: estilos fuente de la librería.
- `src/lib/quickit-ui.d.ts`: declaraciones TypeScript copiadas a `dist/` durante el build.
- `src/website`: website, documentación, demos y ejemplos.
- `tests`: pruebas runtime y de tipos.

## Desarrollo y validación

```bash
npm run dev
npm run lint
npm test
npm run test:types
npm run build
npm run build:docs
```
