<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-4.03: Deactivate concept for a company (NULL inherits base)

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-4: Per-Company IsActive Overrides
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a company-context payroll user,
I want to deactivate a concept for my company without affecting others,
So that my company's active set is independent.

**Acceptance Criteria:**

**Given** an active global concept,
**When** a user with `payroll.concepts.assign` deactivates it for company B,
**Then** the system creates/updates the `concepts_overrides` row with `is_active = false` for company B, without affecting other companies. [Spec AC-014]
**And** a `NULL` override value inherits the global base `IsActive`; a non-null value is the company-specific override. [FR20]

**Technical notes:** `AssignConceptCommandHandler` never mutates the base definition. Supports FR19, FR20.
