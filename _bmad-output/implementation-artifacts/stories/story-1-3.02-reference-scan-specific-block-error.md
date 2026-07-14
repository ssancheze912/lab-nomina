<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-3.02: Reference scan & specific block error

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-3: Reference-Safe Editing
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want a specific error when a critical change is blocked by an active reference,
So that I understand exactly why the edit is not allowed.

**Acceptance Criteria:**

**Given** a concept referenced in `E77542_ParametrosNomina` (field `RowidCptoRgoNoct`),
**When** a user tries to change the concept's `mode_code`,
**Then** the system rejects the operation with a message naming the active reference in ParametrosNomina. [Spec AC-011]
**And** the block is returned as `409` (or `422`) with a specific, field-scoped Spanish reference message.

**Technical notes:** guard scans the ~35 configured reference entities (`LinqKit` composable predicates). Supports FR15.
