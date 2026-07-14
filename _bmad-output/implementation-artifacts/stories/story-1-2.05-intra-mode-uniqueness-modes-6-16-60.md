<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-2.05: Intra-mode uniqueness (modes 6, 16, 60)

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-2: Business-Rule Validation Engine
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want the system to reject duplicate intra-mode instances for health modality, pension modality, and flex-comp product type,
So that each modality/product type has at most one concept.

**Acceptance Criteria:**

**Given** a concept exists with mode `HealthInsurer (6)` and modality `Mandatory`,
**When** a user tries to create another with the same mode and modality,
**Then** the system rejects it. [Spec AC-008]
**And** the same rejection applies for mode `PensionFund (16)` by `pension_modality` [Spec AC-009] and mode `FlexComp (60)` by `flex_comp_product_type` [Spec AC-007].

**Technical notes:** handler query per mode. Supports FR10, FR11, FR12.
