<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-2.03: Nature/mode restrictions (earning-only & deduction-only)

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-2: Business-Rule Validation Engine
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want the system to enforce the required nature for restricted modes,
So that concepts cannot be configured with an invalid earning/deduction nature.

**Acceptance Criteria:**

**Given** a user creating a concept,
**When** they select mode `LegalBonus (10)` with nature `Deduction`,
**Then** the system rejects it, indicating that mode requires nature `Earning`. [Spec AC-004]
**And** given they select mode `HealthInsurer (6)` with nature `Earning`, the system rejects it, indicating that mode requires nature `Deduction`. [Spec AC-005]
**And** earning-only modes are 3, 10, 13, 14, 15, 19, 20, 51, 55, 70–75; deduction-only modes are 6, 16.

**Technical notes:** `ConceptModeRulesService` handler guard. Supports FR7, FR8.
