<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-5.05: Equivalencias Contables panel

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-5: Dynamic Form, List & Lookups (siesa-ui-kit)
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want a separate panel to configure accounting accounts and accrual equivalences,
So that concepts carry their accounting mappings.

**Acceptance Criteria:**

**Given** the form,
**When** the user opens "Equivalencias Contables",
**Then** the `ConceptosPrincipal` component (legacy-equivalent) renders as its own section/tab, loaded lazily. [FR25]

**Technical notes:** reuse legacy `ConceptosPrincipal`; if not reusable, build as a siesa-ui-kit MR. Supports FR25.
