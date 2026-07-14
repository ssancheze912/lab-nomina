<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-2.01: Unique code enforcement

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-2: Business-Rule Validation Engine
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want the system to reject a duplicate `code`,
So that each concept is uniquely identifiable across the global catalog.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.create`,
**When** they try to create a concept with a `code` that already exists,
**Then** the system rejects the operation with a uniqueness error on `code` ("Ya existe un concepto con este código."). [Spec AC-002]

**Technical notes:** `uk_concepts_code` + pre-check in the handler; surfaced as `409`. Supports FR5, NFR4.
