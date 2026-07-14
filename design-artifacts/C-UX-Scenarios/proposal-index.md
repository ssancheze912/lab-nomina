# Propuesta Visual WDS — Maestro de Conceptos de Nómina

Índice de las propuestas visuales generadas desde los artefactos de planning y
replicando el diseño de referencia entregado (`Maestro de conceptos - Siesa v5.html`).

## Entregable principal (app navegable)

- **`../propuesta-app.html`** — la aplicación compilada en **un único HTML autocontenido**
  (Vite + React 19 + siesa-ui-kit `1.0.109`, `vite-plugin-singlefile` + hash routing).
  Se abre por doble clic (file://), sin servidor. Rutas: `#/conceptos` (lista) y
  `#/conceptos/nuevo` (editor); clic en una fila → editar.
- **Código fuente:** `../_kit-playground/` (clon de BaseFrontend con el módulo `conceptos`).
  Ejecutar en vivo: `npm run dev:standalone` → http://localhost:3010.
- **Grounding del kit:** `../_kit-playground/kit-grounding.md`.

## Escenarios y page-specs (formato WDS)

| # | Escenario | Page-spec | Pantalla en el prototipo |
|---|-----------|-----------|--------------------------|
| 01 | [Catálogo de Conceptos](01-catalogo-de-conceptos/README.md) | [Lista de conceptos](01-catalogo-de-conceptos/01-lista-de-conceptos/01-lista-de-conceptos.md) | `#/conceptos` |
| 02 | [Autoría de Concepto](02-autoria-de-concepto/README.md) | [Nuevo concepto](02-autoria-de-concepto/01-nuevo-concepto/01-nuevo-concepto.md) | `#/conceptos/nuevo` |
| 02 | [Autoría de Concepto](02-autoria-de-concepto/README.md) | [Editar concepto](02-autoria-de-concepto/02-editar-concepto/02-editar-concepto.md) | `#/conceptos/$id` (clic en fila) |
| 03 | [Vínculo por Compañía](03-vinculo-por-compania/README.md) | [Estado por empresa](03-vinculo-por-compania/01-estado-por-empresa/01-estado-por-empresa.md) | Sección "Estado por empresa" del editor |

## Fidelidad al diseño de referencia

Verificación lado a lado contra los renders del mockup (`../_design-ref/`):

| Pantalla | Referencia | Build |
|---|---|---|
| Lista | `_design-ref/mockup-lista.png` | `_screenshots/build-lista.png` |
| Editor | `_design-ref/mockup-editor.png` | `_screenshots/build-editor.png` |

Coinciden en layout, colores, espaciado, tipografía y componentes. Los tokens del mockup se
copiaron verbatim a `_kit-playground/src/styles/tokens.css`.
