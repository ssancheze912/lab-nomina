<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-5.04: LookupField FK selectors

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-5: Dynamic Form, List & Lookups (siesa-ui-kit)
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want FK fields selected through a searchable lookup,
So that I pick concept groupings and related concepts reliably.

**Acceptance Criteria:**

**Given** the form,
**When** the user selects any `(FK)` field (`concept_groupings` and self-referencing `concepts`),
**Then** it is chosen via `LookupField` (`type: 'lookup'`) fed by the auto-exposed `Search` endpoint, showing `code`/`name`; self-references apply mode filters where noted (e.g. `interest_concept_id` filtered to Interest). [FR26]

**Technical notes:** `LookupField` per §4.9; never `select` for backend data. Supports FR26.
