<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-1.06: RBAC Policies for payroll.concepts.*

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-1: Concept CRUD & Global Master Foundation
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a security administrator,
I want ASP.NET Core authorization policies for every `payroll.concepts.*` permission,
So that each endpoint is gated by the exact permission it requires.

**Acceptance Criteria:**

**Given** the AccessManager RBAC standard,
**When** the API is configured,
**Then** one policy exists per code: `payroll.concepts.read`, `create`, `update`, `update_global`, `change_status`, `assign`, and reserved `delete` — all under the exact prefix `payroll.concepts.*` (never `nomina.concepts.*`).
**And** every endpoint is decorated with its matching policy, and a request lacking the permission is rejected.

**Technical notes:** `Payroll.API/Authorization`; JWT bearer, HTTPS-only in production. Supports NFR7, NFR8, AD-8.
