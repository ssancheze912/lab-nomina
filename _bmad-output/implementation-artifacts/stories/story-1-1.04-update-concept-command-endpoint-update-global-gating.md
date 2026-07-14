<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-1.04: Update Concept Command & Endpoint (update_global gating)

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-1: Concept CRUD & Global Master Foundation
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want to edit an existing concept's fields, with structural fields gated by `update_global`,
So that the canonical definition evolves under proper governance.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.update` / `update_global`,
**When** they edit a concept's fields,
**Then** the system applies the changes and recomputes `is_base_mode_0` from the resulting `mode_code`. [Spec AC-016]
**And** edits to Standard (structural) fields are rejected unless the user holds `payroll.concepts.update_global`.
**And** optimistic concurrency is enforced via `version` (`xmin`) — a stale update returns `409 Conflict`.

**Technical notes:** `UpdateConceptCommand(+Handler)`. The reference-safety guard is layered in Epic 1-3; rule validation in Epic 1-2. Supports FR2, FR4, NFR8.
