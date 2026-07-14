---
type: wds-feature-impact
status: bridged-from-planning
source: siesa-planning-bridge
generated_date: "2026-07-13"
source_files:
  - _bmad-output/planning-artifacts/epics.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
  - _bmad-output/planning-artifacts/PRD.md
---

# Feature Impact — Maestro de Conceptos de Nómina

> Scope epics (1-1 … 1-6) × persona × driving force. Shows which force each epic triggers (positive) or addresses (negative), and the resulting UX impact. Derived from `epics.md` §Epic List and the UX spec.

| Épica / Feature | Persona | Driving force (± type) | UX impact |
|---|---|---|---|
| **1-1** Concept CRUD & Global Master Foundation | Andrés | + Author once, in command of the domain | Canonical create/edit/change-status lifecycle; `update_global`-gated structural edits; `is_base_mode_0` computed and never rendered |
| **1-2** Business-Rule Validation Engine | Andrés | − Fear of invalid config slipping through | Field-scoped Spanish rejections: unique `code`, single-concept-per-mode, nature/mode lock, mode-3 grouping, intra-mode uniqueness (6/16/60), mode-7 proportional consistency, non-negative decimals |
| **1-3** Reference-Safe Editing | Andrés | − Fear of corrupting live payroll | `Info` reference-lock banner + disabled watched critical fields with explanation; non-critical edits (e.g. `name`) save freely |
| **1-4** Per-Company IsActive Overrides | Camila | + Control her company only | "Activar/Desactivar para mi empresa" writes `concepts_overrides` scoped to her company; NULL inherits base; zero cross-company impact |
| **1-4** Per-Company IsActive Overrides | Camila | − Fear of editing the shared definition | Toggle surface is unmistakably a company switch, not a structural edit |
| **1-5** Dynamic Form, List & Lookups (siesa-ui-kit) | Andrés | + Guided authoring, not overwhelmed | Progressive-disclosure form (Datos Generales + dynamic Configuración por Modo); nature-lock; `LookupField` FK selectors; Equivalencias Contables panel; attachments |
| **1-5** Dynamic Form, List & Lookups (siesa-ui-kit) | Camila | + See resolved status at a glance | Six-column `MasterCrud` list sorted by `code`, override indicator, search/filters (URL state) |
| **1-6** Projection Sync & Events | Downstream (non-UI) | + Trustworthy downstream data | `payroll.concept.created/updated` events keep `concepts_prj` consistent; no user-facing surface |

## Awareness-stage design implications

- **Andrés — Most Aware:** minimal explanation, maximum action; guidance is structural (mode-driven fields, locks) rather than educational. Remove friction from a complex authoring path.
- **Camila — Product Aware:** low-friction activation with clear signposting (override indicator, confirm dialog) so she is confident about scope and reversibility.

[Source: epics.md; ux-design-specification.md §1.3, §3–§4; freya/strategic-design.md §Customer Awareness]

---

_Provenance: crossing of scope epics against the two primary personas, derived from `source_files`. No content invented._
