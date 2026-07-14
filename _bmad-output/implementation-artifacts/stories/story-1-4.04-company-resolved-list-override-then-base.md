<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-4.04: Company-resolved list (override-then-base)

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-4: Per-Company IsActive Overrides
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a company-context payroll user,
I want the concept list resolved for my company,
So that I see the correct active/inactive status per concept.

**Acceptance Criteria:**

**Given** a user of company C querying the list in company C context,
**When** the query resolves each concept's status,
**Then** the system uses the override for C if it exists, otherwise the global base, and returns the list accordingly. [Spec AC-015]
**And** rows whose status comes from an override are distinguishable from inherited ones (override indicator surfaced to the UI). [FR20, FR22]

**Technical notes:** `BaseMasterService<ConceptsEntity>` override resolution (`override ?? base`); read query may use `linq2db` / `AsNoTracking()`. Supports FR22, FR20.
