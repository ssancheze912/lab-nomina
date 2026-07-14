---
type: wds-persona
status: bridged-from-planning
source: siesa-planning-bridge
persona_name: "Camila con Contexto de Compañía"
archetype: "Company-context payroll user"
awareness_stage: "Product Aware"
rbac: ["payroll.concepts.read", "payroll.concepts.assign"]
source_files:
  - _bmad-output/planning-artifacts/PRD.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
---

# Camila con Contexto de Compañía

**Archetype:** Company-context payroll user (primary) · **Awareness stage:** Product Aware ⚠️ [Assumption — confirm]

## Context

Camila operates inside one company. She does not author the global definition; her write surface is the single per-company `IsActive` toggle. She sees the concept list resolved by her company's override (`concepts_overrides.is_active`), falling back to the global base when no override exists. She holds `payroll.concepts.read` and `payroll.concepts.assign`.

## Goals (positive driving forces)

- Precisely control which concepts are active for *her* company, independently of every other company.
- See a list that already reflects her company's resolved status (override-then-base) — no manual reconciliation.
- Distinguish at a glance which rows are her company's override vs the inherited global base.

## Frustrations & fears (negative driving forces)

- Accidentally editing the shared global definition when she only meant to flip her company's switch.
- Her activation/deactivation affecting another company.
- Not knowing whether a concept's shown status is her override or the inherited base.

## What the design must do for her

- Make the distinction between "global structural edit" and "company activation toggle" unmistakable (she never edits Standard fields).
- Per-row "Activar para mi empresa" / "Desactivar para mi empresa" actions writing only `concepts_overrides(concepts_id, company_id, is_active)`.
- Override indicator on rows sourced from a company override ("Override de empresa" on hover); no marker when inherited (`NULL` override).
- Confirmation on deactivate — "¿Desactivar este concepto para tu empresa?" with consequence text.

## Success

Precise control over her company's active set — activate/deactivate (AC-013/AC-014) with zero impact on other companies, and a list correctly resolved for her company (AC-015).

[Source: ux-design-specification.md §1.2, §3.1, §4.7; PRD.md FR18–FR22]
