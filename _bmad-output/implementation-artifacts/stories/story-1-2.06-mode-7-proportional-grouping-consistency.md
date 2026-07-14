<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-2.06: Mode-7 proportional-grouping consistency

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-2: Business-Rule Validation Engine
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want mode `Installments (7)` proportional grouping to be internally consistent,
So that proportional installments are never half-configured.

**Acceptance Criteria:**

**Given** a concept with mode `Installments (7)`,
**When** `is_proportional_grouping = true` and `proportional_concept_grouping_id = null`,
**Then** the system rejects the operation. [Spec AC-017]
**And** when `is_proportional_grouping = false` and `proportional_concept_grouping_id` has a value, the system rejects the operation. [Spec AC-017]

**Technical notes:** handler guard. Supports FR13.
