<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-1.03: Create Concept Command, Calculated is_base_mode_0 & Endpoint

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-1: Concept CRUD & Global Master Foundation
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want to create a concept with `code`, `name`, `mode_code`, and `nature_type`,
So that the tenant catalog gains a new, correctly-initialized concept.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.create`,
**When** they submit a concept with valid `code`, `name`, `mode_code`, and `nature_type`,
**Then** the system persists the concept and returns HTTP 201. [Spec AC-001]
**And** the system computes `is_base_mode_0 = (mode_code == TimeNotWorked (0))` in the handler and never exposes it in the response payload rendered by the form. [Spec AC-016]

**Technical notes:** `CreateConceptCommand(+Handler)`, `ConceptBaseModeCalculator`, endpoint gated by the `payroll.concepts.create` policy. Deep rule validation is Epic 1-2. Supports FR1, FR4.
