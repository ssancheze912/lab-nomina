<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-1.05: Change Concept Status (Activo/Inactivo lifecycle)

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-1: Concept CRUD & Global Master Foundation
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want to activate or inactivate a concept,
So that lifecycle is controlled without ever hard-deleting a concept.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.change_status`,
**When** they change a concept's global base status,
**Then** the system updates the base `is_active` and the concept remains in the catalog (no hard delete).
**And** the reserved `payroll.concepts.delete` permission is defined but not wired to any destructive endpoint.

**Technical notes:** `ChangeConceptStatusCommandHandler` toggles the global base `is_active` (per-company overrides are Epic 1-4). Supports FR3.
