<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-2.02: Single-concept-per-mode uniqueness

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-2: Business-Rule Validation Engine
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want the system to allow only one concept for each single-instance mode,
So that the catalog cannot hold conflicting definitions for those modes.

**Acceptance Criteria:**

**Given** a concept already exists with mode `TransportSubsidy (3)`,
**When** a user tries to create another concept with the same mode,
**Then** the system rejects the operation, indicating that mode already has a concept assigned. [Spec AC-003]
**And** the rule applies to modes 3, 4, 10, 13, 14, 15, 19, 20, 35, 50, 51, 55, 70, 71, 72, 73, 74, 75.

**Technical notes:** partial `uk_concepts_unique_mode` + pre-check. Supports FR6, NFR4.
