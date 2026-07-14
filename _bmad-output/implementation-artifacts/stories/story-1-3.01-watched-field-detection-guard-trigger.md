<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-3.01: Watched-field detection & guard trigger

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-3: Reference-Safe Editing
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a payroll platform engineer,
I want the update flow to detect changes to any of the 18 watched critical fields,
So that the reference guard runs precisely when — and only when — a critical field changes.

**Acceptance Criteria:**

**Given** an update request,
**When** it changes any of the watched fields (`mode_code`, `nature_type`, `time_not_worked_class`, `is_base_mode_0`, `is_activity`, `is_base_mode_5`, `health_modality`, `fixed_installment`, `period_installment`, `max_cap`, `mode_7_concept_grouping_id`, `installment_type`, `proportional_installment`, `pension_modality`, `flex_comp_product_type`, `flex_comp_payment_method`, `is_flex_comp_affects_installment`, `is_housing_savings`),
**Then** the system runs the reference guard, validating active references across the ~35 configured reference entities before applying the change. [Spec AC-012]

**Technical notes:** `ConceptReferenceGuardService` invoked from `UpdateConceptCommandHandler`; watched-field list kept in sync with the projected reference entities. Supports FR16.
