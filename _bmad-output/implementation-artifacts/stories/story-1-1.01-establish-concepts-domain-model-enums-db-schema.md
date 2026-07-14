<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-1.01: Establish Concepts Domain Model, Enums & DB Schema

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-1: Concept CRUD & Global Master Foundation
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a payroll platform engineer,
I want the `ConceptsEntity` domain model, its ~20 enums, and the `concepts` table created with correct types and constraints,
So that every downstream capability builds on one authoritative, correctly-typed schema.

**Acceptance Criteria:**

**Given** the `payroll` microservice database,
**When** the initial EF Core 10 migration is applied,
**Then** table `concepts` exists with all ~90 columns (per `conceptos-input-specs.md`), PK `id` as `uuid v7` (`Guid.CreateVersion7()`), `version` mapped to `xmin`, `DateTimeOffset` audit columns, and `snake_case` naming.
**And** all ~20 enums are stored as `smallint` preserving exact numeric values — `ConceptsTimeNotWorkedClassEnum` maps to `{Others = 0, HealthInsurerDisability = 2}` with no value 1.
**And** `uk_concepts_code`, the partial `uk_concepts_unique_mode`, and the declared FK indexes are created.

**Technical notes:** `Payroll.Domain/Concepts` (entities + enums), `PayrollDbContext`, `ConceptsConfiguration`; `SnakeCaseNamingConvention.ApplySnakeCaseNaming()` applied last in `OnModelCreating`; no manual `[Column]`/`[Table]` attributes. Supports NFR2, NFR3, NFR5, NFR6.
