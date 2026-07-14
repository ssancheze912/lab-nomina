---
type: wds-trigger-map
status: bridged-from-planning
source: siesa-planning-bridge
generated_date: "2026-07-13"
source_files:
  - _bmad-output/planning-artifacts/PRD.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
  - _bmad-output/planning-artifacts/product-brief-maestro-conceptos.md
  - _bmad-output/planning-artifacts/epics.md
stepsCompleted:
  - personas
  - driving-forces
  - business-goals-triggers
  - feature-impact
---

# Trigger Map — Maestro de Conceptos de Nómina

> Phase 2 prerequisite (WDS) generated from the PRD + epics. Maps user psychology to business goals. This is what Freya uses to create UX scenarios. Prose in English; persona names and example UI text in Spanish.

## Personas

> One persona per file: `B-Trigger-Map/NN-persona-<nombre>-<arquetipo>.md`. Alliterative names. Summary below.

| Persona | Arquetipo | Awareness stage | Archivo |
|---|---|---|---|
| Andrés el Administrador de Nómina | Global Payroll Administrator (tenant scope) | Most Aware (power user, ready to author) | `01-persona-andres-el-administrador-de-nomina.md` |
| Camila con Contexto de Compañía | Company-context payroll user (single company) | Product Aware (knows the product, needs low friction) | `02-persona-camila-con-contexto-de-compania.md` |

Secondary, non-UI consumers (payroll-liquidation engine, `payment-payroll`) are not personas: they consume the projected `concepts_prj` via events and have no interface.

## Driving Forces (per persona)

### Andrés el Administrador de Nómina

**Positive forces** (desires, aspirations):
- Author one correct, complete, consistent catalog once for the whole tenant — feel in command of a complex domain.
- Be guided through ~28 modes and ~90 fields so only the relevant fields for the selected `mode_code` / `nature_type` are ever shown.
- Trust that structural edits are safe against active payroll (reference safety), and that governance (`update_global`) protects the shared definition.

**Negative forces** (fears, frustrations):
- Fear of silently corrupting in-flight payroll by editing a critical field (e.g. `mode_code`) on a referenced concept.
- Frustration with all-at-once forms that invite invalid combinations (wrong nature for a mode, missing mandatory grouping, duplicate single-instance mode).
- Anxiety that a duplicate `code` or a negative decimal slips through and breaks liquidation downstream.

[Source: product-brief-maestro-conceptos.md §Who This Serves; ux-design-specification.md §1.2]

### Camila con Contexto de Compañía

**Positive forces:**
- Control precisely which concepts are active for *her* company, independently of every other company.
- See a list that already reflects her company's resolved status (override-then-base) without hunting.
- Understand at a glance which rows are her company's override vs inherited global base.

**Negative forces:**
- Fear of accidentally editing the shared global definition when she only meant to flip her company's switch.
- Frustration if activating/deactivating a concept for her company were to affect another company.
- Anxiety about not knowing whether a concept's status is her override or the inherited base.

[Source: ux-design-specification.md §1.2, §4.7; PRD.md FR18–FR22]

## Business Goals ↔ Triggers

| Business goal | User trigger | Persona |
|---|---|---|
| Guided authoring of a complex master (PRD G5) | "I selected a mode and only its relevant fields appeared — I'm not overwhelmed." | Andrés |
| Correct-by-construction (PRD G3) | "The form auto-locked Naturaleza for this mode, so I can't pick an invalid nature." | Andrés |
| Safe evolution (PRD G4) | "A banner warns me this concept is referenced; critical fields are locked before I break payroll." | Andrés |
| Per-company activation without drift (PRD G2) | "I activated this concept for my company only, and other companies are untouched." | Camila |
| Governance & clarity | "It's unmistakable that I'm toggling my company's switch, not editing the global definition." | Camila |

[Source: product-brief-maestro-conceptos.md §Success Criteria; ux-design-specification.md §1.3]

## Feature Impact

> Full detail in `B-Trigger-Map/feature-impact.md` (epic/feature × persona × driving force). Highlights:

| Épica / Feature | Persona | Driving force | Impacto |
|---|---|---|---|
| 1-1 Concept CRUD & Global Master Foundation | Andrés | Author once, in command | Enables canonical authoring with `update_global` governance |
| 1-2 Business-Rule Validation Engine | Andrés | Fear of invalid config | Blocks duplicate code / wrong nature / missing grouping with field-scoped Spanish messages |
| 1-3 Reference-Safe Editing | Andrés | Fear of corrupting live payroll | Locks watched critical fields + explains why before save |
| 1-4 Per-Company IsActive Overrides | Camila | Control her company only | Activate/deactivate scoped to her company, no cross-company impact |
| 1-5 Dynamic Form, List & Lookups | Andrés + Camila | Guided, low-friction | Progressive disclosure form + list with override indicator |
| 1-6 Projection Sync & Events | (downstream, non-UI) | Trustworthy downstream data | `concepts_prj` stays consistent — no user-facing surface |

[Source: epics.md §Epic List]

---

_Provenance: derived from the files in `source_files`. Items the planning did not specify are marked `⚠️ [Assumption — confirm]` in the persona files (awareness stage, motivational framing)._
