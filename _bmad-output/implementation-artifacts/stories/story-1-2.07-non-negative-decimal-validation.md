<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-2.07: Non-negative decimal validation

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-2: Business-Rule Validation Engine
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want negative decimals rejected on the nine constrained fields,
So that percentages and amounts cannot be configured with impossible values.

**Acceptance Criteria:**

**Given** a user creating or modifying a concept,
**When** they set a negative value in any of `base_mode_0_percentage`, `base_mode_1_percentage`, `unit_piecework_amount`, `interest_percentage`, `employer_paid_disability_percentage`, `company_complement_liquidation_percentage`, `generic_installment_percentage`, `exclude_installment_amount`, `fixed_installment_amount`,
**Then** the system rejects the operation with a validation error on the affected field. [Spec AC-018]

**Technical notes:** `FluentValidation` on the command; mirrored by `InputNumber` `≥ 0` in the UI. Supports FR14.
