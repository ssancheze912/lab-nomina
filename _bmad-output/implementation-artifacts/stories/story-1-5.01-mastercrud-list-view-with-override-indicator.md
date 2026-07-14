<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-5.01: MasterCrud list view with override indicator

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-5: Dynamic Form, List & Lookups (siesa-ui-kit)
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a payroll user,
I want a concept list with the six columns and an override indicator, sorted by code,
So that I can browse the catalog and see each concept's resolved status.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.read`,
**When** they open the concept list,
**Then** it shows Código (`code`), Nombre (`name`), Naturaleza (`nature_type`), Modo (`mode_code`), Abreviatura (`abbreviation`), and Estado (`is_active`) ordered by `code` ascending. [Spec AC-015 support / FR21]
**And** rows whose status comes from a company override show an "Override de empresa" indicator; inherited rows show none.

**Technical notes:** `MasterCrud` (`navigationType: 'page'`, `activeByCompany: true`, `companyRequired: false`, `allowDelete: false`) + `Table` + `Badge`. Supports FR21.
