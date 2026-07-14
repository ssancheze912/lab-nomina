<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-4.02: Activate concept for a company

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-4: Per-Company IsActive Overrides
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a company-context payroll user,
I want to activate a concept for my company,
So that my company can use a concept that was inactive for it.

**Acceptance Criteria:**

**Given** a global concept with base `is_active = true` that has an override `is_active = false` for company A,
**When** a user with `payroll.concepts.assign` activates the concept for company A,
**Then** the system updates the `concepts_overrides` row to `is_active = true` for company A, without touching the global definition. [Spec AC-013]

**Technical notes:** `AssignConceptCommandHandler`. Supports FR18.
