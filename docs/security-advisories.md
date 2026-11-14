# Excepciones de seguridad de dependencias

## GHSA-g3hv-75wg-m249 — `minimatch` transitivo

**Revisado:** 2026-11-14  
**Severidad:** moderada  
**Estado:** pendiente de corrección upstream; solo afecta al entorno de desarrollo

`npm audit` reporta siete rutas para el mismo advisory. El árbol actual contiene
`minimatch@10.2.6`, dependiente de
`@typescript-eslint/typescript-estree@8.72.2` (`typescript-eslint@8.72.2`).
El paquete declara `minimatch: ^10.2.2`; el arreglo publicado,
`minimatch@11.0.1`, queda fuera de ese rango. El registro consultado no ofrece
una versión posterior de `typescript-eslint` que acepte la versión corregida.
La salida sugerida por `npm audit fix --force` requiere un downgrade incompatible
de `typescript-eslint`, por lo que no se aplicó ni se añadió un override fuera
del rango.

El advisory describe una posible denegación de servicio por amplificación de
partes de patrones glob. La dependencia está en herramientas de desarrollo y no
se incluye en el tarball publicado. En la revisión del 2026-11-14,
`npm audit --omit=dev` reportó cero vulnerabilidades; el audit completo sigue
reportando siete entradas moderadas del mismo advisory.

Mientras no haya una actualización compatible:

- No procesar patrones glob controlados por terceros mediante estas herramientas.
- Mantener las dependencias de lint/build limitadas a configuración confiable.
- Volver a evaluar el advisory cuando `typescript-eslint` amplíe su rango a una
  versión corregida de `minimatch`.
- Antes de actualizar, repetir `npm audit`, `npm audit --omit=dev`, lint, tests,
  builds y `npm run pack:check`; no usar `npm audit fix --force`.
