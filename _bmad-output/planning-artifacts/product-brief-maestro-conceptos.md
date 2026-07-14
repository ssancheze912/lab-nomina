---
title: "Product Brief: Payroll Concepts Master (Maestro de Conceptos de Nómina)"
project_name: Siesa-Agents
feature: maestro-conceptos
type: product-brief
status: complete
created: "2026-07-13"
updated: "2026-07-13"
document_language: English
source: "conceptos-input-specs.md"
---

# Product Brief: Payroll Concepts Master (Maestro de Conceptos de Nómina)

## Executive Summary

The Payroll Concepts Master is the foundational catalog of the ERP Nómina payroll-settlement engine. Every payroll settlement — salaries, overtime, legal bonuses, health and pension contributions, loans, severance, vacations, and flexible compensation — resolves against a `Concepts` entry that defines the item's nature (earning or deduction), its settlement mode (`mode_code`), and the full set of behavioral rules the liquidation process applies. Without an accurate, well-governed concept catalog, payroll cannot be calculated correctly or compliantly.

This feature delivers `Concepts` as a **Global master with per-company overrides**, built on `Siesa.MaterPattern` (`MasterType.GLOBAL`). A single global administrator authors and maintains the ~90-field concept definitions once, for the whole tenant, while each company independently activates or deactivates concepts through the single overridable field, `IsActive`. The master previously behaved as `Universal`; it was promoted to `Global` specifically to support this per-company `IsActive` override without duplicating the shared definition.

The result is one authoritative, versioned source of truth for payroll concepts: consistent calculation semantics across every company in the tenant, company-level control over which concepts are in play, and a form experience that adapts dynamically to the selected mode and nature — enforcing the ~20 enumerations, uniqueness rules, and 18 acceptance criteria that keep the payroll engine correct.

## The Problem

Payroll concepts encode dense, high-consequence business logic. A single concept carries up to ~90 configuration fields and is discriminated by ~28 settlement modes (`ConceptsModeCodeEnum`), each activating a different calculation algorithm and a distinct subset of fields. Getting any of this wrong produces incorrect pay, non-compliant contributions, and downstream reconciliation failures.

Pain points the current situation creates:
- **No single source of truth.** When concept definitions are duplicated or configured per company, calculation semantics drift between companies and become impossible to reconcile.
- **All-or-nothing activation.** Companies within the same tenant need different subsets of concepts active, but a shared definition must not be forked just to turn one concept off for one company.
- **Unguarded structural edits.** Concepts are referenced by active payroll movements (e.g. `E77542_ParametrosNomina`, field `RowidCptoRgoNoct`). Editing a critical field like `mode_code` on a referenced concept silently corrupts in-flight payroll.
- **Mode-specific complexity.** Each mode has its own required fields, uniqueness constraints, and nature restrictions; a generic form invites invalid combinations (wrong nature for a mode, missing mandatory grouping, duplicate unique-mode concepts).

## The Solution

A dedicated **Payroll Concepts Master** that treats `Concepts` as a Global master with company overrides:

- **Author once, globally.** The global payroll administrator creates and edits the canonical concept definition (all Standard fields), guarded by the `payroll.concepts.update_global` permission for structural changes.
- **Activate per company.** `IsActive` is the only `IsOverridable` field. Each company sets its own value in `concepts_overrides` (composite key `(concepts_id, company_id)`); `NULL` inherits the global base, `true/false` is a company override — without affecting any other company.
- **Dynamic, mode-aware form.** The create/edit form always shows the "Datos Generales" section, then dynamically shows the "Configuración por Modo" fields for the selected `mode_code` / `nature_type`, and exposes a separate "Equivalencias Contables" panel for accounting-account mapping and accrual equivalences.
- **Rules enforced by construction.** Unique business `code`, single-concept-per-mode uniqueness, nature/mode restrictions, mode-specific mandatory fields, non-negative decimals, and the calculated `is_base_mode_0` field are all validated in the Create/Update command handlers, matching the 18 acceptance criteria.
- **Safe edits.** When a concept is referenced by active payroll movements, edits to the watched critical fields are blocked with a specific reference error, while non-critical edits (e.g. `name`) proceed freely.

## Technical Approach

- **Master type:** Global with per-company overrides, implemented on `Siesa.MaterPattern`; the service extends `BaseMasterService<ConceptsEntity>` to inherit override resolution. Configuration lives in `ConceptsDefinition.DEFINITION` (`MasterType.GLOBAL`, `OverridesTableName = "concepts_overrides"`).
- **Entities:** `ConceptsEntity` → table `concepts` (~90 fields, PK `id` as `uuid v7`); `ConceptsOverridesEntity` → table `concepts_overrides` (composite PK `(concepts_id, company_id)`, single overridable field `is_active`). Projected entities from AccessManager (`UserPrj`, `companies_prj`) supply audit/cross-service FKs.
- **Overridability:** Only `IsActive` is `IsOverridable = true`; `Code`, `Name`, and all other fields are Standard (global; structural edits require `update_global`).
- **Calculated field:** `is_base_mode_0` is not user-editable and is computed in the command handler as `is_base_mode_0 = (mode_code == 0)` (`TimeNotWorked`); it never appears in the form.
- **Uniqueness & integrity:** `uk_concepts_code` on `code`; partial `uk_concepts_unique_mode` on `mode_code` for the single-instance modes (3, 4, 10, 13, 14, 15, 19, 20, 35, 50, 51, 55, 70, 71, 72, 73, 74, 75); intra-mode uniqueness for `HealthModality` (mode 6), `PensionModality` (mode 16), and `FlexCompProductType` (mode 60). Optimistic concurrency via `version` (`xmin`).
- **Enum fidelity:** ~20 enums preserved with exact numeric values in PostgreSQL — notably `ConceptsTimeNotWorkedClassEnum` where `HealthInsurerDisability = 2` (value 1 does not exist).
- **Search & lookups:** MasterPattern auto-exposes the `Search` endpoint (via `Siesa.BusinessUtilities.LookupFieldQueryBuilder`); FK fields use the `LookupField` component; `AttachmentID` uses a specialized attachments component, not `LookupField`.
- **Integration:** The `payroll` service publishes `payroll.concept.created` / `payroll.concept.updated` events to keep the `concepts_prj` projection synchronized in `payment-payroll`.

## Who This Serves

- **Global Payroll Administrator (primary).** Authors and maintains the canonical concept catalog for the entire tenant. Needs full control over structural fields (holds `payroll.concepts.update_global`), confidence that changes are safe against active references, and a form that guides mode-specific configuration. Success = a correct, complete, consistent catalog authored once.
- **Company-context payroll users (primary).** Operate within a specific company. See the list resolved by their company's `IsActive` override and manage which concepts are active for their company via `payroll.concepts.assign`. Success = precise control over their company's active concepts without touching global definitions or other companies.
- **Downstream consumers (secondary).** The payroll-liquidation engine and `payment-payroll` service, which rely on the projected `concepts_prj` staying synchronized through published events.

## Success Criteria

- **Correctness:** 100% of the 18 acceptance criteria (AC-001 … AC-018) pass — unique `code`, single-concept-per-mode, nature/mode restrictions, mode-6/16/60 intra-mode uniqueness, mode-3 mandatory grouping, mode-7 proportional-grouping consistency (AC-017), non-negative decimals (AC-018), and correct `is_base_mode_0` calculation (AC-016).
- **Isolation of overrides:** Activating/deactivating a concept for one company (AC-013/AC-014) never alters another company's state; the filtered list (AC-015) correctly resolves override-then-base.
- **Reference safety:** Zero critical-field edits succeed on concepts with active movement references; the ~35 configured reference entities are checked before any watched-field change (AC-011/AC-012).
- **Governance:** Structural edits are gated by `payroll.concepts.update_global`; the RBAC prefix is `payroll.concepts.*`.
- **Projection health:** `concepts_prj` stays in sync — no unprocessed `payroll.concept.created/updated` events.

## Scope

**In scope (first version):**
- Create and edit concepts (all Standard global fields) under `payroll.concepts.create` / `update` / `update_global`.
- Per-company `IsActive` overrides (assign/unassign) via `payroll.concepts.assign`, backed by `concepts_overrides`.
- Dynamic, mode-driven configuration form (Datos Generales + Configuración por Modo) covering the mode-specific field groups (modes 0, 3, 5, 6, 7, 8, 9, 10, 13, 14, 16, 19, 20, 51, 55, 60, 99).
- Accounting equivalences panel ("Equivalencias Contables") via the `ConceptosPrincipal` component.
- List view with company-resolved status + override indicator; search/filters on `code`/`name`/`abbreviation`, `nature_type`, `mode_code`, `is_active`.
- Calculated `is_base_mode_0` (hidden in UI); all business-rule validations in Create/Update handlers.
- RBAC: `read`, `create`, `update`, `update_global`, `change_status`, `assign` under `payroll.concepts.*`.
- `Search` endpoint + `LookupField` integration; attachments via the specialized component.
- Event publication for `concepts_prj` synchronization.

**Out of scope:**
- Hard delete of concepts — `payroll.concepts.delete` is reserved; lifecycle is Activo/Inactivo only.
- Overriding any field other than `IsActive` per company.
- The payroll-liquidation calculation algorithms themselves (this master only defines the concepts they consume).
- Managing referenced entities (`concept_groupings`, companies, users) — consumed via lookups/projections, not authored here.

## Vision

The Payroll Concepts Master becomes the trusted, versioned backbone of a multi-company payroll platform: one governed global catalog whose calculation semantics are provably consistent, combined with granular per-company activation that scales to any number of companies without definition drift. As the payroll engine and adjacent services evolve, the master's clean Global + override pattern, event-driven projection, and reference-safety guarantees make it the reliable foundation on which new settlement modes, compliance rules, and accounting integrations can be added — confidently and without regressions.
