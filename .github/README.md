# Quickit UI — VS Code Custom Agents

Este paquete contiene agentes especializados para evolucionar Quickit UI como una librería React que ya está publicada en npm y cuenta con website/documentación.

## Instalación

1. Descarga y descomprime este ZIP en la raíz del repositorio de Quickit.
2. Copia la carpeta `.github/agents/` incluida aquí a la raíz de tu repositorio. Si ya existe, integra los archivos sin sobrescribir agentes personalizados.
3. Abre VS Code en ese repositorio.
4. Abre el selector de agentes en Chat/Agents y selecciona el agente por su nombre. Si no aparecen inmediatamente, recarga la ventana de VS Code.
5. Entrega tareas acotadas y proporciona contexto, restricciones y resultado esperado.

Estructura:

```text
.github/
  agents/
    quickit-lead.agent.md
    quickit-component-engineer.agent.md
    quickit-design-system.agent.md
    quickit-accessibility.agent.md
    quickit-testing.agent.md
    quickit-api-compat.agent.md
    quickit-docs-dx.agent.md
    quickit-website.agent.md
    quickit-performance.agent.md
    quickit-security.agent.md
    quickit-release.agent.md
```

## Agentes incluidos

| Agente | Responsabilidad principal |
|---|---|
| Quickit Lead Architect | Arquitectura, auditoría integral y coordinación |
| Quickit Component Engineer | Componentes y hooks React |
| Quickit Design System Specialist | Tokens y consistencia visual |
| Quickit Accessibility & Interaction Specialist | Accesibilidad y comportamiento de interacción |
| Quickit Testing & Reliability Engineer | Tests y prevención de regresiones |
| Quickit API & Compatibility Engineer | Exports, tipos, contratos y compatibilidad |
| Quickit Documentation & DX Engineer | Documentación técnica y experiencia del desarrollador |
| Quickit Website & Showcase Designer | UX del website, demos y playground |
| Quickit Performance Engineer | Rendimiento y tamaño de bundles |
| Quickit Security & Supply Chain Reviewer | Seguridad y dependencias |
| Quickit Release & Maintenance Manager | Versionado y releases |

## Cómo trabajar con ellos

### 1. Empieza con una auditoría

Usa **Quickit Lead Architect** y solicita una auditoría del repositorio. Pide que primero entregue un diagnóstico priorizado, sin modificar archivos.

### 2. Ejecuta por frentes

Después de aprobar el plan, asigna tareas acotadas a los agentes especializados. Por ejemplo:

- consistencia de componentes → Component Engineer + Design System Specialist;
- overlays y formularios → Component Engineer + Accessibility Specialist + Testing Engineer;
- website y demos → Website Designer + Documentation & DX Engineer;
- cambios de API → API & Compatibility Engineer + Testing Engineer;
- preparación de publicación → Release Manager + Security Reviewer.

### 3. Evita conflictos de edición

No ejecutes varios agentes sobre los mismos archivos al mismo tiempo. Pide al Lead Architect que defina responsables, límites de archivos y orden de integración. Los agentes de auditoría pueden revisar en paralelo si no modifican archivos.

### 4. Mantén una regla central

El código real del repositorio define el comportamiento. El manual de Quickit documenta la versión 1.8.1 y aporta contexto, pero cada agente debe verificar el checkout actual antes de cambiar código, tipos, exports o ejemplos.

## Recomendación de primer trabajo

Solicita al Lead Architect:

> Realiza una auditoría integral de Quickit UI sin modificar archivos. Evalúa arquitectura, consistencia de componentes, API pública, tipos, accesibilidad, pruebas, estilos/tokens, rendimiento, seguridad, website, demos y documentación. Inspecciona el repositorio y ejecuta únicamente verificaciones no destructivas. Devuelve hallazgos priorizados por severidad e impacto en consumidores, evidencia concreta, archivos implicados, quick wins, riesgos de breaking changes y un roadmap por fases. No inventes problemas ni propongas reescrituras sin evidencia.

## Validaciones de referencia

El manual de Quickit documenta estos comandos; confirma que existan en `package.json` del checkout antes de ejecutarlos:

```bash
npm run lint
npm run build
npm run test
npm run test:types
npm run pack:check
```

Para el website, valida también el script de build de documentación disponible en el proyecto.
