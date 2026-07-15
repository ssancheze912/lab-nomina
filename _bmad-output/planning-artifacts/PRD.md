---
title: "PRD: Payroll Concepts Master (Maestro de Conceptos de Nómina)"
project_name: Siesa-Agents
type: prd
status: draft
created: "2026-07-13"
updated: "2026-07-15"
document_language: English
mode: "Documentación base (autonomous)"
runs:
  - "2026-07-13 — initial autonomous generation from product-brief + conceptos-input-specs"
  - "2026-07-15 — re-run (create-prd, Documentación base) to integrate siesa-ui-kit PanelCompany on the per-company surface (FR28)"
sources:
  - "product-brief-maestro-conceptos.md"
  - "conceptos-input-specs.md"
  - "ux-design-specification.md"
stepsCompleted:
  - step-02c-executive-summary
  - step-03-success
  - step-04-journeys
  - step-08-scoping
  - step-09-functional
  - step-10-nonfunctional
  - step-11-polish
  - step-12-complete
---

# PRD: Payroll Concepts Master (Maestro de Conceptos de Nómina)

> **Nature of this document:** This is a **general master PRD (skeleton)**. It defines the feature at the level of scope, goals, and general requirements. Deep implementation detail is developed after sharding, inside each feature shard. Run `/shard-doc` on this file to split it by feature.

## Executive Summary

The Payroll Concepts Master (`Maestro de Conceptos de Nómina`) is the foundational catalog of the ERP Nómina payroll-settlement engine. Every payroll settlement — salaries, overtime, legal bonuses, health and pension contributions, loans, severance, vacations, and flexible compensation — resolves against a `Concepts` entry that defines the item's nature (earning or deduction), its settlement mode (`mode_code`), and the full set of behavioral rules the liquidation process applies.

This feature delivers `Concepts` as a **Global master with per-company overrides**, built on `Siesa.MaterPattern` (`MasterType.GLOBAL`). A single global administrator authors and maintains the ~90-field concept definition once, for the whole tenant, while each company independently activates or deactivates concepts through the single overridable field, `IsActive`. The master was promoted from `Universal` to `Global` specifically to support this per-company `IsActive` override without duplicating the shared definition.

The result is one authoritative, versioned source of truth for payroll concepts: consistent calculation semantics across every company in the tenant, company-level control over which concepts are in play, and a mode-aware dynamic form that enforces the ~20 enumerations, uniqueness rules, and 18 acceptance criteria that keep the payroll engine correct and compliant.

## Problem Statement

Payroll concepts encode dense, high-consequence business logic. A single concept carries up to ~90 configuration fields and is discriminated by ~28 settlement modes (`ConceptsModeCodeEnum`), each activating a different calculation algorithm and a distinct subset of fields. Any error produces incorrect pay, non-compliant contributions, and downstream reconciliation failures.

Key pain points:

- **No single source of truth.** When concept definitions are duplicated or configured per company, calculation semantics drift between companies and become impossible to reconcile.
- **All-or-nothing activation.** Companies within the same tenant need different subsets of concepts active, but a shared definition must not be forked just to turn one concept off for one company.
- **Unguarded structural edits.** Concepts are referenced by active payroll movements (e.g. `E77542_ParametrosNomina`, field `RowidCptoRgoNoct`). Editing a critical field like `mode_code` on a referenced concept silently corrupts in-flight payroll.
- **Mode-specific complexity.** Each mode has its own required fields, uniqueness constraints, and nature restrictions; a generic form invites invalid combinations (wrong nature for a mode, missing mandatory grouping, duplicate unique-mode concepts).

## Goals

- **G1 — One governed global catalog.** Establish `Concepts` as the single authoritative, versioned definition for payroll concepts across the tenant.
- **G2 — Per-company activation without drift.** Let each company control its own active/inactive set through the `IsActive` override, with zero impact on other companies or the global definition.
- **G3 — Correct-by-construction configuration.** Enforce all business rules (uniqueness, nature/mode restrictions, mode-specific mandatory fields, calculated fields, non-negative decimals) in the command handlers so invalid concepts cannot be persisted.
- **G4 — Safe evolution.** Prevent structural edits that would corrupt active payroll while allowing non-critical edits freely.
- **G5 — Guided authoring.** Provide a mode-aware dynamic form that surfaces only the fields relevant to the selected mode and nature.
- **G6 — Reliable downstream integration.** Keep the `concepts_prj` projection in `payment-payroll` synchronized via published events.

## Success Metrics

- **Correctness:** 100% of the 18 acceptance criteria (AC-001 … AC-018) pass.
- **Override isolation:** Activating/deactivating a concept for one company (AC-013/AC-014) never alters another company's state; the company-filtered list (AC-015) correctly resolves override-then-base.
- **Reference safety:** Zero critical-field edits succeed on concepts with active movement references; the ~35 configured reference entities are checked before any watched-field change (AC-011/AC-012).
- **Governance:** 100% of structural edits are gated by `payroll.concepts.update_global`; the RBAC prefix is `payroll.concepts.*`.
- **Projection health:** `concepts_prj` stays in sync — no unprocessed `payroll.concept.created` / `payroll.concept.updated` events.

## Target Users / Personas

- **Global Payroll Administrator (primary).** Authors and maintains the canonical concept catalog for the entire tenant. Holds `payroll.concepts.update_global`, needs full control over structural fields, confidence that changes are safe against active references, and a form that guides mode-specific configuration. Success = a correct, complete, consistent catalog authored once.
- **Company-context payroll user (primary).** Operates within a specific company. Sees the list resolved by their company's `IsActive` override and manages which concepts are active for their company via `payroll.concepts.assign`. Success = precise control over their company's active concepts without touching global definitions or other companies.
- **Downstream consumers (secondary).** The payroll-liquidation engine and the `payment-payroll` service, which rely on the projected `concepts_prj` staying synchronized through published events.

## User Journeys (high level)

- **Author a new concept.** Global admin opens the create form (defaults `mode_code = TimeNotWorked (0)`, `nature_type = Earning (1)`, `is_active = true`), completes "Datos Generales", the mode-specific "Configuración por Modo", and optionally "Equivalencias Contables"; system validates all rules and returns HTTP 201.
- **Edit a referenced concept.** Global admin edits `name` (non-critical) → applies freely; attempts to change `mode_code` on a concept referenced by active movements → blocked with a specific reference error.
- **Activate/deactivate per company.** Company user toggles `IsActive` for their company; the override is written to `concepts_overrides` without affecting other companies.
- **Browse the catalog.** Company user views the list filtered by their company's resolved `IsActive`; searches by `code`/`name`/`abbreviation` and filters by `nature_type`, `mode_code`, `is_active`.

## Scope

### In scope (first version)

- Create and edit concepts (all Standard global fields) under `payroll.concepts.create` / `update` / `update_global`.
- Per-company `IsActive` overrides (assign/unassign) via `payroll.concepts.assign`, backed by `concepts_overrides` (composite key `(concepts_id, company_id)`).
- Dynamic, mode-driven configuration form: always-visible "Datos Generales" + mode-specific "Configuración por Modo" (covering modes 0, 3, 5, 6, 7, 8, 9, 10, 13, 14, 16, 19, 20, 51, 55, 60, 99).
- Accounting equivalences panel ("Equivalencias Contables") via the `ConceptosPrincipal` component.
- List view with company-resolved status + override indicator; search/filters on `code`/`name`/`abbreviation`, `nature_type`, `mode_code`, `is_active`.
- Company-context header on the per-company surface via the siesa-ui-kit `PanelCompany` component (FR28).
- Calculated `is_base_mode_0` (hidden in UI); all business-rule validations in Create/Update handlers.
- RBAC: `read`, `create`, `update`, `update_global`, `change_status`, `assign` under `payroll.concepts.*`.
- `Search` endpoint (auto-exposed by MasterPattern) + `LookupField` integration for FK fields; attachments via the specialized attachments component.
- Event publication (`payroll.concept.created` / `payroll.concept.updated`) for `concepts_prj` synchronization.

### Out of scope

- Hard delete of concepts — `payroll.concepts.delete` is reserved; lifecycle is Activo/Inactivo only.
- Overriding any field other than `IsActive` per company.
- The payroll-liquidation calculation algorithms themselves (this master only defines the concepts they consume).
- Managing referenced entities (`concept_groupings`, companies, users) — consumed via lookups/projections, not authored here.

## Functional Requirements

### Concept Authoring & Lifecycle

- FR1: A user with `payroll.concepts.create` can create a concept with a unique business `code`, `name`, `mode_code`, and `nature_type`. (AC-001)
- FR2: A user with `payroll.concepts.update` / `update_global` can edit an existing concept's fields; structural (Standard) fields require `update_global`. (AC-010)
- FR3: A user with `payroll.concepts.change_status` can activate or inactivate a concept; the lifecycle is Activo/Inactivo only (no hard delete).
- FR4: The system computes the non-editable calculated field `is_base_mode_0 = (mode_code == TimeNotWorked (0))` on create and update, and never exposes it in the form. (AC-016)

### Business-Rule Validation

- FR5: The system rejects creation of a concept whose `code` already exists (uniqueness on `uk_concepts_code`). (AC-002)
- FR6: The system enforces single-concept-per-mode uniqueness for modes 3, 4, 10, 13, 14, 15, 19, 20, 35, 50, 51, 55, 70, 71, 72, 73, 74, 75 (`uk_concepts_unique_mode`). (AC-003)
- FR7: The system enforces earning-only modes (`nature_type = Earning (1)` required for modes 3, 10, 13, 14, 15, 19, 20, 51, 55, 70, 71, 72, 73, 74, 75). (AC-004)
- FR8: The system enforces deduction-only modes (`nature_type = Deduction (2)` required for modes 6, 16). (AC-005)
- FR9: The system requires `mode_3_concept_grouping_id` for concepts with mode `TransportSubsidy (3)`. (AC-006)
- FR10: The system enforces intra-mode uniqueness for mode `FlexComp (60)` by `flex_comp_product_type`. (AC-007)
- FR11: The system enforces intra-mode uniqueness for mode `HealthInsurer (6)` by `health_modality`. (AC-008)
- FR12: The system enforces intra-mode uniqueness for mode `PensionFund (16)` by `pension_modality`. (AC-009)
- FR13: For mode `Installments (7)`, the system enforces proportional-grouping consistency: `is_proportional_grouping = true` requires a non-null `proportional_concept_grouping_id`, and `is_proportional_grouping = false` requires it to be null. (AC-017)
- FR14: The system rejects negative values for the decimal fields `base_mode_0_percentage`, `base_mode_1_percentage`, `unit_piecework_amount`, `interest_percentage`, `employer_paid_disability_percentage`, `company_complement_liquidation_percentage`, `generic_installment_percentage`, `exclude_installment_amount`, `fixed_installment_amount`. (AC-018)

### Reference Safety

- FR15: When a concept is referenced by active payroll movements, the system blocks edits to the watched critical fields and returns a specific reference error (e.g. reference in `E77542_ParametrosNomina`, field `RowidCptoRgoNoct`). (AC-011)
- FR16: Before permitting a change to any watched field (`mode_code`, `nature_type`, `time_not_worked_class`, `is_base_mode_0`, `is_activity`, `is_base_mode_5`, `health_modality`, `fixed_installment`, `period_installment`, `max_cap`, `mode_7_concept_grouping_id`, `installment_type`, `proportional_installment`, `pension_modality`, `flex_comp_product_type`, `flex_comp_payment_method`, `is_flex_comp_affects_installment`, `is_housing_savings`), the system validates active references across the ~35 configured reference entities. (AC-012)
- FR17: The system allows edits to non-critical fields (e.g. `name`) on referenced concepts without running reference validation. (AC-010)

### Per-Company Overrides

- FR18: A user with `payroll.concepts.assign` can activate a concept for a specific company, writing/updating `is_active` in `concepts_overrides`. (AC-013)
- FR19: A user with `payroll.concepts.assign` can deactivate a concept for a specific company, creating/updating the `concepts_overrides` row with `is_active = false`, without affecting other companies. (AC-014)
- FR20: A `NULL` override value inherits the global base `IsActive`; a non-null value is the company-specific override.

- FR28: When a company-context user (`payroll.concepts.assign`) operates in a company scope, the concept list and per-company assign surface present a **company-context header** using the siesa-ui-kit **`PanelCompany`** component — a horizontal 5-section panel showing the *compañía en curso* (`companyName`, `companyId`/NIT, and context `fields` such as centro de operación / documento). This makes the active company unmistakable so a user never confuses a company activation toggle with a global structural edit. The component is used **as-is** (no custom company banner). (Supports FR22, Goal G2)

> **Component note (FR28):** `PanelCompany` is catalog-documented (`https://siesa-ui-kit.pages.dev/llms/siesa-ui-kit-panelcompany.txt`) but was **not** exported by the pinned `siesa-ui-kit@1.0.109`; the kit warm-up (WDS / implementation) must verify or upgrade to a version that exports it before wiring — grounding wins. See UX spec §4.7 / §6.1 and epic Story 1-5.07.

### Discovery & Presentation

- FR21: A user with `payroll.concepts.read` can view the concept list showing `code`, `name`, `nature_type`, `mode_code`, `abbreviation`, and `is_active` (with an override indicator), ordered by `code` ascending.
- FR22: A company-context user sees the list resolved by their company's `IsActive` (override if present, otherwise global base). (AC-015)
- FR23: A user can free-text search by `code`, `name`, `abbreviation`, and filter by `nature_type`, `mode_code`, and `is_active`.
- FR24: The create/edit form always shows the "Datos Generales" section and dynamically shows the "Configuración por Modo" fields for the selected `mode_code` / `nature_type`, updating visibility when either changes.
- FR25: A user can configure accounting accounts and accrual equivalences through the separate "Equivalencias Contables" panel (`ConceptosPrincipal` component).
- FR26: FK fields (`concept_groupings` and self-referencing `concepts`) are selected via the `LookupField` component fed by the auto-exposed `Search` endpoint; `attachment_id` is managed by the specialized attachments component, not `LookupField`.

### Integration

- FR27: The `payroll` service publishes `payroll.concept.created` / `payroll.concept.updated` events on create/update to keep the `concepts_prj` projection synchronized in `payment-payroll`.

## Non-Functional Requirements

### Architecture & Master Pattern

- NFR1: The master is implemented on `Siesa.MaterPattern` as `MasterType.GLOBAL` with `OverridesTableName = "concepts_overrides"`; the service extends `BaseMasterService<ConceptsEntity>` to inherit override resolution. Only `IsActive` is `IsOverridable = true`; `Code`, `Name`, and all other fields are Standard.
- NFR2: The primary entity `ConceptsEntity` maps to table `concepts` (~90 fields, PK `id` as `uuid v7` via `Guid.CreateVersion7()`); `ConceptsOverridesEntity` maps to `concepts_overrides` with composite PK `(concepts_id, company_id)` and a single nullable overridable field `is_active`.

### Data Integrity & Concurrency

- NFR3: Optimistic concurrency is enforced via the `version` column (`xmin`), never assigned manually.
- NFR4: Uniqueness is enforced at the database layer: `uk_concepts_code` on `code`, and the partial index `uk_concepts_unique_mode` on `mode_code` for the single-instance modes.
- NFR5: Referential integrity is preserved for all FK relationships: FKs to `concept_groupings`, self-references to `concepts` (8 FKs), and projected FKs to `companies_prj` / `users_prj`.

### Enum Fidelity

- NFR6: All ~20 enumerations must preserve their exact numeric values in PostgreSQL. Notably, `ConceptsTimeNotWorkedClassEnum` has values `Others = 0` and `HealthInsurerDisability = 2` — value 1 does not exist and must not be introduced.

### Security & Governance

- NFR7: RBAC follows the Access Manager standard with the exact prefix `payroll.concepts.*` (not `nomina.concepts.*`); the permission set is `read`, `create`, `update`, `update_global`, `change_status`, `assign`, and reserved `delete`.
- NFR8: Structural (Standard) field edits are gated behind `payroll.concepts.update_global`; per-company activation is gated behind `payroll.concepts.assign`.

### Integration & Projection

- NFR9: The `concepts_prj` projection must remain eventually consistent with the source `concepts` — no unprocessed `payroll.concept.created` / `payroll.concept.updated` events; the projection contract is defined in `entidades-proyectadas.md` v1.5.

---

## Features

### feature — Maestro de Conceptos de Nómina

FEATURE_CODE_JIRA=PENDING:maestro-conceptos

**Summary:** Global payroll concepts master with per-company `IsActive` overrides, a mode-aware dynamic authoring form, full business-rule enforcement, reference-safe editing, RBAC under `payroll.concepts.*`, and event-driven synchronization of the `concepts_prj` projection.

**Scope covered by this feature:** All in-scope items above (FR1–FR27, NFR1–NFR9, AC-001 … AC-018). This is the single feature of the PRD; shards derive from it.

**Candidate Epics (high level):**

- **Epic 1 — Concept CRUD & Global Master Foundation.** `ConceptsEntity` / `concepts` table, `ConceptsDefinition.DEFINITION` (`MasterType.GLOBAL`), `BaseMasterService<ConceptsEntity>`, create/update/change-status handlers, `is_base_mode_0` calculation, optimistic concurrency (`version`/`xmin`), enum fidelity. (FR1–FR4, NFR1–NFR3, NFR6)
- **Epic 2 — Business-Rule Validation Engine.** Uniqueness (`uk_concepts_code`, `uk_concepts_unique_mode`), nature↔mode restrictions, mode-3 mandatory grouping, intra-mode uniqueness (modes 6/16/60), mode-7 proportional consistency, non-negative decimals. (FR5–FR14, AC-002 … AC-009, AC-016, AC-017, AC-018)
- **Epic 3 — Reference-Safe Editing.** Watched-field guard, validation across the ~35 configured reference entities, specific reference errors, free non-critical edits. (FR15–FR17, AC-010, AC-011, AC-012)
- **Epic 4 — Per-Company Overrides.** `ConceptsOverridesEntity` / `concepts_overrides`, assign/unassign flows, override-then-base resolution, company-filtered list. (FR18–FR20, FR22, AC-013, AC-014, AC-015)
- **Epic 5 — Dynamic Form, List & Lookups.** "Datos Generales" + mode-aware "Configuración por Modo" + "Equivalencias Contables" (`ConceptosPrincipal`), list/search/filters, `PanelCompany` company-context header on the per-company surface, `LookupField` FK selection, specialized attachments component. (FR21–FR26, FR28)
- **Epic 6 — Projection Sync & Events.** Publish `payroll.concept.created` / `payroll.concept.updated`, keep `concepts_prj` synchronized in `payment-payroll`. (FR27, NFR9)

---

## Assumptions

- The `concepts_prj` projection and the projected entities (`companies_prj`, `users_prj` / `UserPrj`) already exist per `entidades-proyectadas.md` v1.5; this feature consumes them and publishes sync events but does not author them.
- The ~35 reference entities checked for reference safety are already configured/enumerated elsewhere; this PRD references them by count and by the representative example `E77542_ParametrosNomina` (`RowidCptoRgoNoct`).
- The `ConceptosPrincipal` accounting-equivalences component is available (legacy-equivalent) for reuse.
- The siesa-ui-kit `PanelCompany` component (FR28) is catalog-documented but not present in `siesa-ui-kit@1.0.109`; a version that exports it is assumed available at implementation/WDS warm-up (otherwise the harness upgrades the kit or, as a last resort, composes an equivalent — grounding decision).
- MasterPattern auto-exposes the `Search` endpoint via `Siesa.BusinessUtilities.LookupFieldQueryBuilder`; no manual `Search` implementation is required.
- Colombian payroll domain semantics apply to enum descriptions; numeric enum values are authoritative over labels.

## Next Step

Run `/shard-doc` on this file to split it into per-feature shards (`prd/f{N}-*.md`). Each shard preserves the `FEATURE_CODE_JIRA=PENDING:maestro-conceptos` marker and can then be enriched with deeper implementation detail independently.
