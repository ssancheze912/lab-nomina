---
type: wds-proposal-index
project: "Maestro de Conceptos de Nómina"
generated_date: "2026-07-13"
siesa_uikit_package: "siesa-ui-kit@1.0.109"
---

# Propuestas Visuales — Maestro de Conceptos de Nómina

> Punto de entrada para el equipo de diseño. Cada página enlaza su especificación WDS, su ruta en la app y su screenshot real, con trazabilidad al planning de origen (épicas/historias).

**App interactiva (clon BaseFrontend):** `cd design-artifacts/_kit-playground && npm run dev` (:3010)  ·  **App autocontenida (un HTML, doble clic, sin server):** [`propuesta-app.html`](propuesta-app.html)  ·  **Paquete siesa-ui-kit:** `siesa-ui-kit@1.0.109`

---

## Resumen

| Escenario | Páginas | Origen (Épica) |
|---|---|---|
| 01 Catálogo de Conceptos | 01 Lista de conceptos | Épica 1-5 / 1-4 |
| 02 Autoría de Concepto | 01 Nuevo concepto · 02 Editar concepto | Épica 1-1 / 1-2 / 1-3 / 1-5 |
| 03 Vínculo por Compañía | 01 Estado por empresa | Épica 1-4 |

> **Épicas de soporte (backend-only, sin página):** 1-2 (Business-Rule Validation Engine), 1-3 (Reference-Safe Editing) y 1-6 (Projection Sync & Events). Su lógica se refleja en la UI (validaciones inline, bloqueo de campos por referencia) pero no genera pantallas propias.

---

## Detalle por escenario

### 01 Catálogo de Conceptos

[Source: Épica 1-5 (Dynamic Form, List & Lookups) · Épica 1-4 (Per-Company IsActive Overrides)]

| # | Página | Ruta app | Spec | Prototipo | Screenshot | Componentes siesa-ui-kit | Origen |
|---|---|---|---|---|---|---|---|
| 01 | 01 Lista de conceptos | `/conceptos` | [spec](C-UX-Scenarios/01-catalogo-de-conceptos/01-lista-de-conceptos/01-lista-de-conceptos.md) | [ver](propuesta-app.html) | ![](C-UX-Scenarios/01-catalogo-de-conceptos/01-lista-de-conceptos/sketches/01-lista-de-conceptos-real.png) | `MasterCrud`, `Input`, `Select`, `Button`, `Badge`, `Info`, `Table`, `Pagination` (kit) + control segmentado (custom) | Historias 1-5.01, 1-5.02, 1-4.04 |

### 02 Autoría de Concepto

[Source: Épica 1-1 (Concept CRUD & Global Master Foundation) · Épica 1-2 (Business-Rule Validation) · Épica 1-3 (Reference-Safe Editing) · Épica 1-5]

| # | Página | Ruta app | Spec | Prototipo | Screenshot | Componentes siesa-ui-kit | Origen |
|---|---|---|---|---|---|---|---|
| 01 | 01 Nuevo concepto | `/conceptos/nuevo` | [spec](C-UX-Scenarios/02-autoria-de-concepto/01-nuevo-concepto/01-nuevo-concepto.md) | [ver](propuesta-app.html) | ![](C-UX-Scenarios/02-autoria-de-concepto/01-nuevo-concepto/sketches/01-nuevo-concepto-real.png) | `Tabs`, `Input`, `Textarea`, `Select`, `Switch`, `LookupField`, `Button` (kit) + `Card`, `NaturalezaSegmented`, `DynamicModeSection` (custom) | Historias 1-1.03, 1-5.03, 1-5.04 (reflejo UI de 1-2) |
| 02 | 02 Editar concepto | `/conceptos/$id` | [spec](C-UX-Scenarios/02-autoria-de-concepto/02-editar-concepto/02-editar-concepto.md) | [ver](propuesta-app.html) | ![](C-UX-Scenarios/02-autoria-de-concepto/02-editar-concepto/sketches/02-editar-concepto-real.png) | `Tabs`, `Input`, `Select`, `Switch`, `LookupField`, `Button` (kit) + `Card`, `NaturalezaSegmented`, `DynamicModeSection`, `ReferenceLockBanner` (custom) | Historias 1-1.04, 1-1.05, 1-3.01, 1-3.02, 1-3.03 |

### 03 Vínculo por Compañía

[Source: Épica 1-4 (Per-Company IsActive Overrides)]

| # | Página | Ruta app | Spec | Prototipo | Screenshot | Componentes siesa-ui-kit | Origen |
|---|---|---|---|---|---|---|---|
| 01 | 01 Estado por empresa | `/conceptos/$id` (panel) | [spec](C-UX-Scenarios/03-vinculo-por-compania/01-estado-por-empresa/01-estado-por-empresa.md) | [ver](propuesta-app.html) | ![](C-UX-Scenarios/03-vinculo-por-compania/01-estado-por-empresa/sketches/01-estado-por-empresa-real.png) | `Switch`, `Badge`, `Info`, `Button` (kit) + `CompanyLinkPanel` (custom) | Historias 1-4.02, 1-4.03, 1-4.04 |

---

## Componentes custom (gaps de siesa-ui-kit)

| Componente | Rol | Base kit |
|---|---|---|
| `Card` | Tarjeta de sección del formulario (tokens del mockup) | — (no existe en el kit) |
| `NaturalezaSegmented` | Control segmentado Devengo/Deducción con auto-set + auto-disable por modo | compone `Button`/tokens (no hay `ButtonGroup` en el kit) |
| `DynamicModeSection` | Renderizador config-driven que intercambia el set de campos por `mode_code`/`nature_type` | compone `Select`/`Input`/`Switch`/`LookupField` |
| `ReferenceLockBanner` | Banner + decorador de campos bloqueados por referencias activas | compone `Info`/`Badge` + set `lockedFields` |
| `CompanyLinkPanel` | Panel de activación/desactivación por empresa (override `IsActive`) | compone `Switch`/`Badge` + acciones masivas |

---

## Preguntas de diseño abiertas

- **Lista:** ¿el filtro Estado tri-estado persiste por usuario (`FormCacheSelector`) o solo en URL params? ¿El indicador de override es dot con tooltip o tag textual permanente?
- **Nuevo:** ¿"Equivalencias Contables" (`ConceptosPrincipal`) se reusa del legacy o se construye como MR de siesa-ui-kit? ¿El rail "Resumen del concepto" es sticky?
- **Editar:** ¿el backend expone `lockedFields` al cargar (bloqueo preventivo) o solo al guardar (reactivo)? ¿El banner lista todas las referencias activas o solo la primera?
- **Estado por empresa:** ¿"Vincular/Desvincular todas" aplica a todo el tenant o solo a empresas visibles? ¿El panel se muestra siempre o solo con `payroll.concepts.assign`?
- **Marca:** el mockup usa primary `#2563eb`; la base corporativa declara `#0e79fd`. Confirmar con brand antes de implementar.

---

## Cómo revisar

1. Corre `cd design-artifacts/_kit-playground && npm run dev` (:3010) y navega por el rail entre `/conceptos`, `/conceptos/nuevo`, `/conceptos/$id`, o abre `propuesta-app.html` (doble clic) — la app real en un solo HTML autocontenido.
2. Compara contra la page-spec (texto en español, componentes siesa-ui-kit, trazabilidad a épicas/historias).
3. Deja feedback cualitativo; el workflow puede iterar página por página (`/sa-wds-visual-proposals` → reanudar → iterar).
