<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-2.04: Mode-3 mandatory grouping

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-2: Business-Rule Validation Engine
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want mode `TransportSubsidy (3)` to require its grouping,
So that transport-subsidy concepts are always correctly grouped.

**Acceptance Criteria:**

**Given** a user creating a concept with mode `TransportSubsidy (3)`,
**When** `mode_3_concept_grouping_id` is not provided,
**Then** the system rejects the operation, indicating the grouping is mandatory for this mode. [Spec AC-006]

**Technical notes:** handler guard. Supports FR9.
