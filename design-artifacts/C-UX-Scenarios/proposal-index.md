# Propuestas Visuales WDS — Índice de Escenarios

Maestro de Conceptos de Nómina · Epics 1-1 (Concept CRUD), 1-4 (overrides por empresa) y 1-5 (form/list/lookups siesa-ui-kit, incl. FR28 PanelCompany).
Prototipo navegable en `_kit-playground/` · entregable estático `propuesta-app.html`.

| # | Escenario | Pantallas | Ruta (hash) | AC cubiertas |
|---|---|---|---|---|
| 01 | [Catálogo de conceptos](01-catalogo-de-conceptos/README.md) | Lista de conceptos | `#/conceptos` | AC-E1-1.1 (visibilidad), AC-E1-5.1 |
| 02 | [Autoría de concepto](02-autoria-de-concepto/README.md) | Nuevo · Editar (encabezados por **PanelCompany**) | `#/conceptos/nuevo`, `#/conceptos/$id` | AC-E1-1.1, .2, .3, AC-E1-5.2, **AC-E1-5.5** |
| 03 | [Vínculo por compañía](03-vinculo-por-compania/README.md) | Estado por empresa (superficie propia) | `#/conceptos/empresa` | AC-E1-1.3, **AC-E1-5.5** (PanelCompany), override `IsActive` (Epic 1-4) |

## Verificación de fidelidad

Cada pantalla se verificó lado a lado contra el diseño de referencia (`_design-ref/`):
- Lista: `_screenshots/build-lista.png` / `single-lista.png` vs `_design-ref/mockup-lista.png` ✅
- Editor: `_screenshots/build-editor.png` / `single-editor.png` vs `_design-ref/mockup-editor.png` ✅
- Interactividad: `_screenshots/build-editor-filled.png` (obligatorios 4/4 → Guardar habilitado) ✅

## Cómo ejecutar

- **App completa:** `cd _kit-playground && npm run dev` (puerto 3010, datos mock en memoria).
- **Entregable estático:** abrir `propuesta-app.html` en el navegador (autocontenido, hash routing).
