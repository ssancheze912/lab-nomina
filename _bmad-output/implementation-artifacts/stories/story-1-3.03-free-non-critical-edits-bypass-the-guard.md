<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-3.03: Free non-critical edits bypass the guard

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-3: Reference-Safe Editing
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want edits to non-critical fields to save without a reference check,
So that routine maintenance (e.g. renaming) is never blocked.

**Acceptance Criteria:**

**Given** a concept referenced in active movements,
**When** a user with `payroll.concepts.update_global` modifies only `name` (no watched critical field),
**Then** the system applies the change without running reference validation. [Spec AC-010]

**Technical notes:** guard is skipped entirely when no watched field changed. Supports FR17.
