<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-5.02: Search & filters

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-5: Dynamic Form, List & Lookups (siesa-ui-kit)
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a payroll user,
I want free-text search and nature/mode/status filters,
So that I can quickly find relevant concepts.

**Acceptance Criteria:**

**Given** the list view,
**When** the user types in "Buscar" or sets the Naturaleza / Modo / Estado filters,
**Then** the list filters by partial match on `code`/`name`/`abbreviation` and by `nature_type` / `mode_code` / `is_active`, with filter state held in URL search params. [FR23]

**Technical notes:** `MasterCrud` search/filter bar; `Select` + `ButtonGroup`; TanStack Router URL state. Supports FR23.
