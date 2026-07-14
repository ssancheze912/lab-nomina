<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-5.03: Datos Generales + dynamic Configuración por Modo

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-5: Dynamic Form, List & Lookups (siesa-ui-kit)
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want the form to always show "Datos Generales" and dynamically show mode-specific fields,
So that I only see the fields relevant to the concept I'm configuring.

**Acceptance Criteria:**

**Given** the create/edit form,
**When** it opens (create defaults `mode_code = TimeNotWorked (0)`, `nature_type = Earning (1)`, `is_active = true`),
**Then** "Datos Generales" is always visible and "Configuración por Modo" shows only the fields for the current `mode_code` / `nature_type` (per the §4.6 mapping). [FR24]
**And** changing `mode_code` or `nature_type` recomputes visible fields immediately; hidden fields are dropped from the submit payload; `is_base_mode_0` is never rendered.
**And** for earning-only / deduction-only modes the `Naturaleza` control auto-sets and disables (preventing AC-004/AC-005 at input).
**And** when the concept is referenced by active movements, watched critical fields render disabled with a reference-lock banner and explanation.

**Technical notes:** `DynamicModeConfigSection` + `NaturalezaSelectBar` + `ReferenceLockBanner` (custom-for-siesa-ui-kit MRs); `Input`/`InputNumber`/`Textarea`/`Select`/`Switch`. Supports FR24 (UI mirror of Epic 1-2/1-3 rules).
