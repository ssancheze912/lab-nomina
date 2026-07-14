<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-4.01: ConceptsOverrides entity & schema

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-4: Per-Company IsActive Overrides
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a payroll platform engineer,
I want the `concepts_overrides` table with composite key and nullable `is_active`,
So that per-company activation is stored without duplicating the shared definition.

**Acceptance Criteria:**

**Given** the migration,
**When** applied,
**Then** `concepts_overrides` exists with composite PK `(concepts_id, company_id)`, nullable `is_active` (`bool?`), and audit columns (`assigned_at`, `assigned_by_user_id`, `modified_at?`, `modified_by_user_id?`).
**And** `company_id` references `companies_prj` and audit user FKs reference `users_prj`, validated at the application layer (no DB-level FK on projected references).

**Technical notes:** `ConceptsOverridesEntity`, `ConceptsOverridesConfiguration`, `ix_concepts_overrides_company_id`. Supports NFR2, NFR5.
