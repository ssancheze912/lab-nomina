<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-1.02: Register Global MasterPattern Definition & ConceptsService

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-1: Concept CRUD & Global Master Foundation
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a payroll platform engineer,
I want `ConceptsDefinition` registered as `MasterType.GLOBAL` and `ConceptsService : BaseMasterService<ConceptsEntity>`,
So that the master inherits override resolution and the auto-exposed `Search` endpoint.

**Acceptance Criteria:**

**Given** the MasterPattern registration,
**When** `ConceptsDefinition.DEFINITION` is loaded,
**Then** `Type = MasterType.GLOBAL`, `OverridesTableName = "concepts_overrides"`, `IsActive` has `IsOverridable = true`, and every other field is Standard (`IsOverridable = false`).
**And** `ConceptsService` extends `BaseMasterService<ConceptsEntity>` and the `Search` endpoint is auto-exposed via `Siesa.BusinessUtilities.LookupFieldQueryBuilder` with no hand-written implementation.

**Technical notes:** `Payroll.Infrastructure/MasterPattern/ConceptsDefinition.cs`, `Services/ConceptsService.cs`. Supports NFR1, AD-1, AD-10.
