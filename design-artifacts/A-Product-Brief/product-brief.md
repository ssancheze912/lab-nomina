---
type: wds-product-brief
status: bridged-from-planning
source: siesa-planning-bridge
generated_date: "2026-07-14"
source_files:
  - _bmad-output/planning-artifacts/product-brief-maestro-conceptos.md
  - _bmad-output/planning-artifacts/PRD.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
  - _bmad-output/planning-artifacts/architecture.md
  - _bmad-output/planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md
stepsCompleted:
  - step-02-bridge
---

# Product Brief — Maestro de Conceptos de Nómina

> Documento generado por el workflow `wds-visual-proposals` a partir de los artefactos de planning existentes. Es el prerequisito de Fase 1 que Freya (WDS) valida antes de diseñar. Cada sección referencia su fuente con `[Source: ...]`.

## 1. Vision (WHY)

El Maestro de Conceptos de Nómina es el catálogo fundacional del motor de liquidación de ERP Nómina: toda liquidación (salarios, horas extra, primas legales, aportes de salud y pensión, préstamos, cesantías, vacaciones y compensación flexible) se resuelve contra una entrada de `Concepts` que define su naturaleza (devengo/deducción), su modo de liquidación (`mode_code`) y todas las reglas de comportamiento que aplica el proceso de liquidación. La visión es convertirlo en la columna vertebral confiable y versionada de una plataforma de nómina multi-compañía: un catálogo global gobernado cuya semántica de cálculo es demostrablemente consistente, combinado con activación granular por compañía que escala sin duplicar la definición compartida.

[Source: product-brief-maestro-conceptos.md §Vision; PRD.md §Executive Summary]

## 2. Golden Circle

- **WHY** — Sin un catálogo de conceptos preciso y bien gobernado, la nómina no se puede calcular de forma correcta ni conforme a la ley. Existe para garantizar una única fuente de verdad de la que dependen los pagos correctos y los aportes conformes.
- **HOW** — Tratando `Concepts` como un **maestro Global con overrides por compañía** (`Siesa.MaterPattern`, `MasterType.GLOBAL`): se autora una vez para todo el tenant y cada compañía activa/desactiva mediante el único campo overridable `IsActive`; un formulario dinámico consciente del modo que hace correcta-por-construcción una superficie de ~90 campos y ~28 modos.
- **WHAT** — Un Maestro de Conceptos de Nómina dedicado: lista con estado resuelto por compañía, formulario mode-aware (Datos Generales + Configuración por Modo + Equivalencias Contables), edición segura frente a referencias activas y activación por compañía sin deriva de definición.

[Source: PRD.md §Goals, §Solution; ux-design-specification.md §1.1]

## 3. Target Users

- **Administrador Global de Nómina (primario).** Opera a nivel de tenant sin filtro de compañía única. Autora y mantiene el catálogo canónico; requiere control total de los campos estructurales (posee `payroll.concepts.update_global`), confianza en que los cambios son seguros frente a referencias activas, y un formulario que guía la configuración específica del modo. Éxito = un catálogo correcto, completo y consistente, autorado una vez.
- **Usuario de nómina con contexto de compañía (primario).** Opera dentro de una compañía específica. Ve la lista resuelta por el override `IsActive` de su compañía y gestiona qué conceptos están activos para su compañía vía `payroll.concepts.assign`. Éxito = control preciso de los conceptos activos de su compañía sin tocar la definición global ni otras compañías.
- **Consumidores downstream (secundario).** El motor de liquidación y el servicio `payment-payroll`, que dependen de la proyección `concepts_prj` sincronizada por eventos publicados. Sin UI.

[Source: PRD.md §Target Users / Personas; ux-design-specification.md §1.2]

## 4. Business Goals & KPIs

| Objetivo | Métrica / KPI |
|---|---|
| G1 — Un catálogo global gobernado (fuente única de verdad) | 100% de conceptos definidos una vez a nivel global; cero definiciones duplicadas por compañía |
| G3 — Configuración correcta-por-construcción | 100% de los 18 criterios de aceptación (AC-001…AC-018) pasan |
| G2 — Activación por compañía sin deriva | Activar/desactivar en una compañía (AC-013/AC-014) nunca altera otra; lista filtrada (AC-015) resuelve override-luego-base |
| G4 — Evolución segura | Cero ediciones de campo crítico exitosas sobre conceptos con referencias de movimiento activas (AC-011/AC-012, ~35 entidades de referencia) |
| G4 — Gobernanza RBAC | 100% de ediciones estructurales gated por `payroll.concepts.update_global`; prefijo exacto `payroll.concepts.*` |
| G6 — Salud de la proyección | `concepts_prj` sincronizada — cero eventos `payroll.concept.created/updated` sin procesar |

[Source: PRD.md §Goals, §Success Metrics]

## 5. Scope & Constraints

- **En alcance:** Crear/editar conceptos (campos Standard globales); overrides `IsActive` por compañía (assign/unassign); formulario dinámico mode-aware (modos 0, 3, 5, 6, 7, 8, 9, 10, 13, 14, 16, 19, 20, 51, 55, 60, 99); panel "Equivalencias Contables" (`ConceptosPrincipal`); lista con estado resuelto por compañía + indicador de override; búsqueda/filtros por `code`/`name`/`abbreviation`, `nature_type`, `mode_code`, `is_active`; RBAC `payroll.concepts.*`; `LookupField` sobre el endpoint `Search`; adjuntos; publicación de eventos para `concepts_prj`.
- **Fuera de alcance:** Hard delete (lifecycle Activo/Inactivo; `payroll.concepts.delete` reservado); override de cualquier campo distinto de `IsActive`; los algoritmos de liquidación; gestión de entidades referenciadas (`concept_groupings`, compañías, usuarios).
- **Restricciones técnicas:** Stack corporativo obligatorio **Vite + TanStack Router + siesa-ui-kit** (Next.js prohibido). Backend `Siesa.MaterPattern` `MasterType.GLOBAL`, `BaseMasterService<ConceptsEntity>`, PostgreSQL con enums como `smallint` preservando valores numéricos exactos (`ConceptsTimeNotWorkedClassEnum` = {Others=0, HealthInsurerDisability=2}, sin valor 1), concurrencia optimista vía `version`/`xmin`, `uuid v7`. UI siempre en español; identificadores C#/DB/enum/RBAC verbatim.

[Source: PRD.md §Scope; architecture.md; epic-feat-1 §Epic 1-5]

## 6. Content Language & Tone

- **Idioma de UI:** Español (obligatorio).
- **Tono:** Corporativo Siesa — profesional, claro, orientado a la tarea; mensajería que previene el error y explica las restricciones (bloqueo por referencia, unicidad, naturaleza forzada) en lenguaje directo.

[Source: ux-design-specification.md §6.4]

## 7. Visual Direction (resumen)

- **Color primario:** `#0e79fd` (`--color-primary-600`, siesa-ui-kit) — CTAs, links, focus, nav activo. Terciario `#154ca9`.
- **Tipografía:** Inter (`Inter_18pt`).
- **Sistema de componentes:** siesa-ui-kit primero (`MasterCrud`, `LookupField`, `LayoutBase`/`LayoutContent`, `Input`/`InputNumber`/`Select`/`Switch`/`ButtonGroup`/`Badge`/`Card`/`Table`).
- **Modo oscuro:** disponible (estrategia Tailwind `class`; el prototipo debe renderizar en claro y oscuro).
- Detalle completo en `A-Product-Brief/visual-direction.md`.

[Source: ux-design-specification.md §5]

## 8. Asunciones a confirmar

- ⚠️ [Asunción — confirmar] El grounding real del kit (`_kit-playground/kit-grounding.md`) aún no existe en el momento de este bridge (lo produce step-02b, propiedad del loop principal); los nombres de componente provienen de `ux-design-specification.md §6` + `component-mapping.csv`. Nota conocida: el nombre real del contenedor es `ContentLayout` (la UX spec lo llama `LayoutContent`) — el grounding manda cuando exista.
- ⚠️ [Asunción — confirmar] `ConceptosPrincipal` (Equivalencias Contables) es reutilizable (legacy-equivalent); si no, se crea como MR de siesa-ui-kit.
- ⚠️ [Asunción — confirmar] El chequeo de referencias que determina `lockedFields` se expone antes/al cargar el formulario para bloquear campos preventivamente; si solo está disponible al guardar, el bloqueo se aplica de forma reactiva.
- ⚠️ [Asunción — confirmar] El mockup de referencia (`_design-ref/mockup-editor.png`) organiza el formulario como Identificación / Clasificación y liquidación / Personalización del concepto / Estado por empresa, con un stepper de modo y un panel-resumen a la derecha — un refinamiento sobre el naming de la UX spec (Datos Generales / Configuración por Modo / Equivalencias Contables). El prototipo replica el mockup.

---

_Provenance: este brief NO contiene contenido inventado; deriva de los archivos listados en `source_files`._
