---
title: "Implementation Readiness Assessment: Payroll Concepts Master (Maestro de Conceptos de Nómina)"
project_name: Siesa-Agents
feature: maestro-conceptos
type: implementation-readiness
status: complete
created: "2026-07-13"
document_language: English
verdict: "READY WITH GAPS"
artifacts_reviewed:
  - "product-brief-maestro-conceptos.md"
  - "PRD.md"
  - "ux-design-specification.md"
  - "architecture.md"
  - "epics.md"
  - "conceptos-input-specs.md (functional reference)"
---

# Implementation Readiness Assessment — Payroll Concepts Master

**Feature:** `1` — Maestro de Conceptos de Nómina (Jira marker `PENDING:maestro-conceptos`)
**Assessment date:** 2026-07-13
**Overall verdict:** **READY WITH GAPS** — planning is complete, internally consistent, and fully traceable. Implementation of the foundation (Epic 1-1) can begin immediately. A short list of minor ambiguities/discrepancies (below) should be reconciled before the affected epics (1-2 mode 60, 1-5 routing) are picked up. None are blocking.

---

## 1. Document Completeness

| Document | Status | Notes |
|---|---|---|
| Product Brief | Complete | Executive summary, problem, solution, technical approach, personas, success criteria, scope, vision all present. |
| PRD | Complete | Goals G1–G6, success metrics, personas, journeys, scope in/out, FR1–FR27, NFR1–NFR9, single feature with 6 candidate epics, assumptions. Frontmatter `stepsCompleted` shows full run. |
| UX Design Specification | Complete | Vision, IA/navigation, list/search/filter flow, create-vs-edit flow, dynamic mode mapping (§4.6, all 17 in-scope modes), per-company override UX, visual foundations, component strategy (P1/P2/P3), interaction, WCAG 2.1 AA, responsive. |
| Architecture | Complete (STRICT mode) | AD-1–AD-11, data architecture (entities, FKs, indexes, ~20 enums with exact values), backend layering + rule table, reference-guard + override flows (diagrams), frontend stack + component map, project structure, validation results. |
| Epics & Stories | Complete | 6 epics, 28 stories, FR/NFR coverage map, per-story Given/When/Then ACs, Epic-AC → story map, Spec-AC (AC-001…AC-018) → story map, assumptions. |
| Input Specs (reference) | Complete | ~90-field entity table, overrides entity, ~20 enums, ConceptsDefinition field list, LookupField map, indexes, RBAC, 18 ACs. Authoritative source; single-sourced (not duplicated) by architecture. |

All five planning artifacts are structurally complete per their respective checklists.

---

## 2. Cross-Document Coherence

### 2.1 FR → Epic/Story traceability — PASS
All 27 FRs and 9 NFRs are present in the epics FR-Coverage map and each maps to at least one story. Spot-checked against PRD: FR1–FR27 and NFR1–NFR9 accounted for; no orphan FR, no story lacking an FR/NFR anchor.

### 2.2 18 Acceptance Criteria coverage — PASS
Every spec AC (AC-001 … AC-018) maps to a concrete story with a matching Given/When/Then, confirmed against `conceptos-input-specs.md`:
- Creation/uniqueness/nature/grouping: AC-001→1-1.03, AC-002→1-2.01, AC-003→1-2.02, AC-004/005→1-2.03, AC-006→1-2.04, AC-007/008/009→1-2.05.
- Reference safety: AC-010→1-3.03, AC-011→1-3.02, AC-012→1-3.01.
- Overrides: AC-013→1-4.02, AC-014→1-4.03, AC-015→1-4.04.
- Calculated / proportional / non-negative: AC-016→1-1.03+1-1.04, AC-017→1-2.06, AC-018→1-2.07.

### 2.3 UX component strategy ↔ Architecture frontend — PASS
Both name the same mandatory stack (Vite + TanStack Router + React + TypeScript + siesa-ui-kit; Next.js prohibited) and the same component reuse map (`MasterCrud` multi-company, `LookupField` for FKs fed by auto-exposed `Search`, `FileUploader` for `attachment_id`, `ConceptosPrincipal` for Equivalencias Contables, mode-aware dynamic form, `is_base_mode_0` never rendered). MasterCrud config (`navigationType: 'page'`, `activeByCompany: true`, `companyRequired: false`, `formColumns: 2`, `allowDelete: false`) is identical across UX and epics.

### 2.4 Entities / enums / indexes of spec present in architecture — PASS
- Entities: `ConceptsEntity`→`concepts` (~90 fields, `uuid v7` PK, `xmin`), `ConceptsOverridesEntity`→`concepts_overrides` (composite PK `(concepts_id, company_id)`, single nullable `is_active`). Present and faithful.
- Indexes: `uk_concepts_code`, partial `uk_concepts_unique_mode` (identical mode set 3,4,10,13,14,15,19,20,35,50,51,55,70–75), FK indexes, composite PK — reproduced verbatim in architecture.
- Enums: all ~20 enums with exact numeric values reproduced. Critical `ConceptsTimeNotWorkedClassEnum = {Others=0, HealthInsurerDisability=2}` (no value 1) preserved in architecture, PRD (NFR6), epics (NFR6), UX (§4.6 warning). Consistent.
- FK relationships: 7 `concept_groupings` FKs + 8 self-references + projected FKs to `users_prj`/`companies_prj` — counts match between spec and architecture.

### 2.5 ID traceability — PASS
Feature `1`; epics `1-1`…`1-6`; stories `1-{E}.{HH}`. Convention referenced (`epic-story-naming-convention.md`) and applied consistently. Epic→FR mapping in the epic list matches the PRD candidate-epic list one-to-one.

---

## 3. Gaps, Ambiguities & Discrepancies

All findings below are **minor / non-blocking**. Ordered by relevance.

| # | Type | Finding | Impact | Recommended action |
|---|---|---|---|---|
| G1 | Discrepancy (business rule scope) | **Mode 60 (FlexComp) intra-mode uniqueness scope.** Input spec (enum note, line ~258) restricts the "one concept per type" rule to **only** `EmployeePension`, `Overtime`, `EmployerPension`. PRD FR10, architecture rule table, and story 1-2.05 generalize it to "unique by `flex_comp_product_type`" (i.e. all product types). | Could over-constrain the catalog (blocking legitimate second concepts for `Bonuses`/`Others`/`AdditionalVoluntaryPension`). | Clarify before implementing 1-2.05: is uniqueness per-product-type for **all** types, or only the three named? Align story AC with the resolved answer. |
| G2 | Missing validation (outside 18-AC scope) | **FlexComp payment-method ↔ product-type consistency.** The spec documents mandatory pairings (`Overtime`→`Cash`; `EmployeePension`/`EmployerPension`/`AdditionalVoluntaryPension`→`Crossing`) in enum descriptions, but no FR/AC/story enforces them. | A guided form could still persist inconsistent mode-60 combinations. Not part of the contractual 18 ACs. | Decide whether to add a validation story to Epic 1-2 (and a nature-lock-style UX rule) or explicitly defer it out of scope. |
| G3 | Discrepancy (routing) | **Route/module naming: `nomina` vs `payroll`.** UX §2.1 uses `/nomina/conceptos` under NavigationRail module "Nómina"; architecture project structure uses `/payroll/concepts` (`routes/_app/payroll/concepts.tsx`). RBAC prefix is firmly `payroll.concepts.*`. | Cosmetic but will surface as a real decision when scaffolding Epic 1-5 routes. UX notes URLs are "illustrative". | Reconcile the URL segment (recommend `/nomina/conceptos` for the Spanish UI while keeping RBAC/API `payroll.*`) and record the decision in the 1-5 story. |
| G4 | Typo (architecture prose) | Architecture "Data Architecture → Mode-specific config" parenthetical lists field groups for modes `(0, 3, 4, 5, 6, 7, 9, 10, 13, 14, 16, 19, 20, 51, 55, 60, 99)` — includes mode **4** and drops mode **8**, whereas the authoritative in-scope form set (PRD, UX §4.6, architecture Frontend Design) is `(0, 3, 5, 6, 7, 8, 9, 10, 13, 14, 16, 19, 20, 51, 55, 60, 99)`. | None functionally (the frontend design section is correct); prose inconsistency only. | Fix the parenthetical to match the 17-mode in-scope set. |
| G5 | Ambiguity (component) | UX §6.1 lists **both** `MasterCrud` and `MasterPatternView` (Full Page) as P1; architecture references only `MasterCrud`. | Slight ambiguity over which component hosts the sectioned form. | Confirm in 1-5.03 whether the form is hosted by MasterCrud's own form container or a nested MasterPatternView. |
| G6 | Latent spec quirk (faithfully carried) | `is_base_mode_0` appears in the AC-012 watched-critical-field list, yet it is a server-calculated, never-edited field derived from `mode_code` (also watched). All docs reproduce it faithfully from the spec. | Redundant but harmless (the guard already triggers on `mode_code`). | No action required; optionally note it in 1-3.01 so implementers don't expect a user-editable path. |
| G7 | Assumption (external dependency) | The exact enumeration of the **~35 reference entities** and the `concepts_prj` contract live in `entidades-proyectadas.md` v1.5 (outside this repo). Guard config and event consumer must be wired to that list at implementation time. | Epic 1-3 (guard) and Epic 1-6 (projection) cannot be fully realized without that authoritative list. | Confirm `entidades-proyectadas.md` v1.5 is accessible to the dev team before starting 1-3.01/1-3.02 and 1-6.02. |
| G8 | Assumption (component availability) | `ConceptosPrincipal` (Equivalencias Contables) reuse is assumed available; fallback is "build as siesa-ui-kit MR". | If not reusable, story 1-5.05 grows in scope. | Verify legacy `ConceptosPrincipal` reusability before starting 1-5.05. |

No contradictions were found in: enum numeric values, uniqueness index mode sets, earning-only / deduction-only mode lists, the 9 non-negative decimal fields (AC-018), the 18 watched fields (AC-012), RBAC permission set, override resolution semantics, or event names.

---

## 4. Verdict

**READY WITH GAPS.**

The planning set is coherent, complete, and fully traceable: every FR/NFR and all 18 acceptance criteria map to concrete stories; entities, enums, and indexes are single-sourced and reproduced without drift; the UX and architecture agree on the mandatory stack and component strategy. Epic 1-1 (domain model, schema, MasterPattern registration, CRUD, RBAC) has zero blocking ambiguity and is safe to start now.

The eight findings are minor. Resolve G1 and G2 before Epic 1-2 (mode 60), G3/G5 before Epic 1-5 (routes/form host), and confirm the external dependencies G7/G8 before Epics 1-3 and 1-6. Fixing G4 is a one-line prose edit. G6 needs no action.

---

## 5. Assumptions Made During This Assessment

- The git/phase-branch ceremony from `workflow_ext.md` was intentionally skipped (this is not a git repository, per task instructions); it does not affect the readiness verdict.
- `conceptos-input-specs.md` v1.0 is treated as the authoritative functional source; where planning docs diverge from it, the divergence is reported as a finding (G1, G2).
- `entidades-proyectadas.md` v1.5, the ~35 reference-entity list, and legacy `ConceptosPrincipal` were not inspected (outside repo scope); their existence/reusability is carried as documented assumptions (G7, G8).
- The single-feature epic list (6 epics) was accepted as confirmed, consistent with the PRD candidate epics and endorsed by the architecture.
