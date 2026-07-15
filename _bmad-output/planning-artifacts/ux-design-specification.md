---
title: "UX Design Specification: Payroll Concepts Master (Maestro de Conceptos de Nómina)"
project_name: Siesa-Agents
feature: maestro-conceptos
type: ux-design-specification
status: draft
created: "2026-07-13"
updated: "2026-07-13"
document_output_language: English
ui_text_language: Spanish
sources:
  - "PRD.md"
  - "product-brief-maestro-conceptos.md"
  - "conceptos-input-specs.md"
  - "frontend-standards.md"
  - "technical-preferences-ux.md"
  - "resources/ux-ui/ux-design-specification.md (Siesa corporate base)"
siesa_ui_kit_catalog: "https://siesa-ui-kit.pages.dev/llms.txt (reachable 2026-07-13)"
stepsCompleted:
  - design-vision
  - information-architecture
  - screen-flows
  - visual-foundations
  - component-strategy
  - interaction-accessibility-responsive
---

# UX Design Specification: Payroll Concepts Master (Maestro de Conceptos de Nómina)

> **Document language:** Prose and structure are in English (`document_output_language`). All **user-facing UI text** in examples is in Spanish per the SIESA frontend standard, and all code / database / enum identifiers are reproduced verbatim.
>
> **Visual target:** A high-fidelity HTML mockup (`Maestro de conceptos - Siesa v5.html`) already exists and is the visual objective to be replicated during the WDS prototype phase (`/sa-wds-visual-proposals`). This specification is the contract that the WDS prototype and the implementation must satisfy.

---

## 1. Design Vision & Target Users

### 1.1 Vision

The Payroll Concepts Master is the foundational catalog of the ERP Nómina settlement engine. The UX must make a ~90-field, ~28-mode configuration surface feel **guided, safe, and correct-by-construction** rather than overwhelming. Three principles drive every decision:

1. **Progressive disclosure over exhaustive forms.** The form never shows all ~90 fields at once. A stable "Datos Generales" section is always visible; the mode-specific "Configuración por Modo" section reveals only the fields relevant to the selected `mode_code` / `nature_type`. This is the single most important UX behavior of the feature.
2. **Global authorship, per-company activation.** One canonical definition authored once for the tenant, plus a lightweight per-company `IsActive` override. The UI must make the distinction between "global structural edit" and "company activation toggle" unmistakable, so users never believe they are editing the shared definition when they are only flipping their company's switch.
3. **Reference safety made visible.** When a concept is referenced by active payroll movements, the UI must communicate *before and during editing* that critical fields are locked, and explain *why*, rather than failing silently on save.

### 1.2 Target Users

| Persona | Context | Primary needs | RBAC |
|---|---|---|---|
| **Global Payroll Administrator** (primary) | Operates at tenant scope with no single-company filter. Authors and maintains the canonical catalog. | Full control of structural fields; a mode-aware form that prevents invalid combinations; confidence that edits are safe against active references. | `payroll.concepts.read` / `create` / `update` / `update_global` / `change_status` |
| **Company-context payroll user** (primary) | Operates inside one company. Sees the list resolved by their company's `IsActive` override. | Precise activation/deactivation of concepts for *their* company without touching the global definition or other companies. | `payroll.concepts.read` / `assign` |
| **Downstream consumers** (secondary) | The liquidation engine and `payment-payroll` service. | No UI; consume the projected `concepts_prj` kept in sync via published events. | — |

### 1.3 Design Goals mapped to PRD

- Guided authoring (PRD G5) → dynamic mode-aware form (Section 4).
- Per-company activation without drift (PRD G2) → override toggle + override indicator (Section 4.7).
- Correct-by-construction (PRD G3) → inline validation surfaced from the Create/Update command handlers (Section 6).
- Safe evolution (PRD G4) → reference-safety locked-field pattern (Section 4.4 and 6.2).

---

## 2. Information Architecture & Navigation

### 2.1 Placement in the app shell

The feature lives inside the protected app shell defined by the corporate base spec: `LayoutBase` (siesa-ui-kit) providing the `NavigationRail` + top bar, with the concepts module mounted under the Nómina (Payroll) module.

```
LayoutBase
└── NavigationRail → Módulo "Nómina"
    └── "Maestro de Conceptos"           → /nomina/conceptos           (List view)
        ├── "Nuevo Concepto"             → /nomina/conceptos/nuevo      (Create form)
        └── "{code} — {name}"            → /nomina/conceptos/$id        (Edit form)
```

Route naming follows the TanStack Router conventions in `frontend-standards.md` (`_app` pathless protected layout, `$id` dynamic param, `-components/` colocation). URLs shown are illustrative; the label in the rail is **"Maestro de Conceptos"** (Spanish).

### 2.2 Navigation model

- The entire CRUD surface is orchestrated by **`MasterCrud`** (siesa-ui-kit). List, search, filters, pagination, and the create/edit form container are all provided by this one component.
- Because the form is complex (~90 possible fields, sectioned, with dynamic groups and a separate accounting panel), the form uses **`navigationType: 'page'`** (full page), per the MasterCrud navigation guide (16+ fields, tabs, sections). The list-to-form transition is a route change, not a modal.
- **Company selector:** `MasterCrud` is configured with `activeByCompany: true` so a company-context user can pick their company; the Global Payroll Administrator uses the "Global" scope. `companyRequired` is `false` (Global scope must remain available for the administrator).

### 2.3 Section model inside the form

The edit/create page is organized as three navigable sections (tabs or anchored sections within the full page):

1. **Datos Generales** (always visible)
2. **Configuración por Modo** (dynamic; content depends on `mode_code` / `nature_type`)
3. **Equivalencias Contables** (separate accounting panel)

---

## 3. Screen Flow — List, Search & Filters

### 3.1 List view (`payroll.concepts.read`)

Rendered by `MasterCrud`'s table (siesa-ui-kit `Table`). Default sort: `code` ascending.

| Column (Spanish header) | Field | Rendering |
|---|---|---|
| **Código** | `code` | monospace, primary text |
| **Nombre** | `name` | text |
| **Naturaleza** | `nature_type` | `Badge` — "Devengo" (`Earning=1`) / "Deducción" (`Deduction=2`) |
| **Modo** | `mode_code` | text label from `ConceptsModeCodeEnum` (e.g. "Subsidio de transporte (3)") |
| **Abreviatura** | `abbreviation` | text (may be empty) |
| **Estado** | `is_active` | `Badge` — "Activo" (green) / "Inactivo" (slate) **+ override indicator** |

**Override indicator (company context):** When a company-context user views the list and a row's status comes from a company-specific override (`concepts_overrides.is_active NOT NULL`) rather than the global base, the Estado cell shows a small marker — e.g. an `Info`-style dot / tag reading **"Override de empresa"** on hover (tooltip). When the value is inherited from the global base (`NULL` override), no marker is shown. This directly serves AC-015 (resolve override-then-base) and PRD FR21/FR22.

Row click → navigates to the Edit form (`/nomina/conceptos/$id`). "Nuevo" button → Create form.

### 3.2 Search & filters

Provided by `MasterCrud`'s built-in search/filter bar. Layout: a free-text search input plus a filter row.

| Control (Spanish label) | Field(s) | Type / component | Behavior |
|---|---|---|---|
| **Buscar** (placeholder: "Buscar por código, nombre o abreviatura") | `code`, `name`, `abbreviation` | Text input (debounced) | Partial match across the three fields |
| **Naturaleza** | `nature_type` | `Select` — "Todas" / "Devengo" / "Deducción" | Filter |
| **Modo** | `mode_code` | `Select` — "Todos" + every `ConceptsModeCodeEnum` label | Filter |
| **Estado** | `is_active` | `ButtonGroup` toggle — "Activo" / "Inactivo" / "Todos" | Filter (resolved by company context) |

Filter state is held in the URL search params (per `frontend-standards.md` §6.2 URL state) so filtered lists are shareable and survive refresh. Optional: `FormCacheSelector` (siesa-ui-kit) to save/restore filter presets.

**Empty / loading:** skeleton rows during load (`react-loading-skeleton`); empty state "No hay conceptos que coincidan con los filtros." (per base spec §5.4).

---

## 4. Screen Flow — Create vs Edit Form

### 4.1 Create flow (`payroll.concepts.create`)

Defaults on open (per input-spec §3):
- `mode_code = TimeNotWorked (0)`
- `nature_type = Earning (1)` — "Devengo"
- `is_active = true`

The form opens showing **Datos Generales** + the **Configuración por Modo** fields for mode 0 / Devengo. Changing `mode_code` or `nature_type` re-renders the mode section immediately (client-side, no round-trip). `is_base_mode_0` is **never rendered** — it is computed server-side (`is_base_mode_0 = (mode_code == 0)`, AC-016).

Submit → `Guardar`. On success the system returns HTTP 201 (AC-001) and shows `toast.success("Datos guardados correctamente")`; navigates back to the list. `Cancelar` returns to the list (with an unsaved-changes confirm dialog if the form is dirty).

### 4.2 Edit flow (`payroll.concepts.update` / `update_global`)

- All Standard structural fields require `update_global`; if the user lacks it, those fields render read-only and only non-structural actions are available (PRD FR2).
- The form adapts its mode section to the concept's current `mode_code`.
- Non-critical edits (e.g. `name`) save freely without reference validation (AC-010).
- **Critical-field lock:** if the concept is referenced by active payroll movements, the watched critical fields (see 4.4) are rendered **disabled/locked** with an inline explanation, and any attempt to change them is rejected server-side with a specific reference error (AC-011/AC-012).

### 4.3 Dynamic behavior rule (core UX contract — PRD FR24)

> The **Datos Generales** section is ALWAYS visible. The **Configuración por Modo** section shows ONLY the fields for the current `mode_code`, further narrowed by `nature_type` where a mode restricts nature. Visibility recomputes on every change to `mode_code` or `nature_type`. Fields hidden by mode are not submitted.

### 4.4 Reference-safety (locked fields) pattern

When editing a referenced concept, a persistent `Info` banner at the top of the form reads (Spanish):

> **"Este concepto está referenciado en movimientos de nómina activos. Los campos críticos de configuración están bloqueados."**

The watched critical fields render disabled with a lock icon and a tooltip naming the constraint. Watched fields (verbatim, AC-012): `mode_code`, `nature_type`, `time_not_worked_class`, `is_base_mode_0`, `is_activity`, `is_base_mode_5`, `health_modality`, `fixed_installment`, `period_installment`, `max_cap`, `mode_7_concept_grouping_id`, `installment_type`, `proportional_installment`, `pension_modality`, `flex_comp_product_type`, `flex_comp_payment_method`, `is_flex_comp_affects_installment`, `is_housing_savings`.

If a locked change is somehow attempted, the server returns a specific reference error (e.g. reference in `E77542_ParametrosNomina`, field `RowidCptoRgoNoct`) which is surfaced as `toast.error` + inline error on the offending field.

---

## 4.5 Section: Datos Generales (always visible)

Per input-spec §4. Rendered as a `Card` with a 2-column form grid.

| Field label (Spanish) | Field | Control (siesa-ui-kit) | Required |
|---|---|---|---|
| **Código** | `code` | `Input` (text, maxlength 10) | Yes |
| **Nombre** | `name` | `Input` (text, maxlength 250) | Yes |
| **Abreviatura** | `abbreviation` | `Input` (text) | No |
| **Naturaleza** | `nature_type` | **`ButtonGroup`** used as a SelectBar — "Devengo" / "Deducción" | Yes |
| **Modo** | `mode_code` | `Select` (all `ConceptsModeCodeEnum` values, label + numeric value) | Yes |
| **Descripción** | `description` | `Textarea` (maxlength 2000) | No |
| **Estado** | `is_active` | `Switch` — "Activo" / "Inactivo" (global base value; per-company handled in 4.7) | — |

Validation surfaced inline: unique `code` (AC-002), required fields. `code` uniqueness error text: "Ya existe un concepto con este código."

## 4.6 Section: Configuración por Modo (dynamic)

Rendered as a `Card` whose body swaps based on `mode_code`. The table below is the authoritative mapping of which fields appear for each in-scope mode. Fields marked **(obligatorio)** are required for that mode; **(FK → LookupField)** are entity selectors; enum fields render as `Select` with the enum's Spanish labels.

| Mode (`mode_code`) | Fields shown (label → `db_field`) |
|---|---|
| **0 — TimeNotWorked** ("Tiempo no laborado") | Clase TNL → `time_not_worked_class` (enum, ⚠ values 0 y 2, sin 1); Indicador TNL → `time_not_worked` (enum); Cubrimiento acumulado → `accumulated_coverage` (enum); Base liq. tipo empleado → `employee_type_liquidation_base` (enum); Tasa enfermedad general → `general_illness_recognized_rate` (enum); Ajuste complemento en incapacidad → `adjust_complement_in_disability` (enum); % básico modo 0 → `base_mode_0_percentage` (num ≥0); Meses promedio IBC: enf. general `average_illness_general_months`, maternidad `average_maternity_months`, accidente trabajo `average_accident_work_months`, enf. profesional `average_illness_professional_months` (smallint); Concepto incapacidad pagada empresa → `employer_paid_disability_concept_id` **(FK)**; % incapacidad pagada empresa → `employer_paid_disability_percentage` (num ≥0); % complemento empresa → `company_complement_liquidation_percentage` (num ≥0); Concepto valor faltante empresa → `employer_disability_days_concept_id` **(FK)**; Licencia luto/paternidad → `is_bereavement_paternity` (switch); Luto/paternidad con vacaciones → `is_bereavement_paternity_vacation` (switch); Decreto 2126 licencia parental → `is_parental_leave_rule` (switch) |
| **3 — TransportSubsidy** ("Subsidio de transporte") | Agrupación modo 3 → `mode_3_concept_grouping_id` **(FK, obligatorio — AC-006)**; Agrupación modo 3 TNL → `mode_3_time_not_worked_concept_grouping_id` **(FK)**; Aux. transporte proporcional → `is_proportional_transport_subsidy` (switch). *Naturaleza forzada a Devengo (AC-004).* |
| **5 — Piecework** ("Destajo") | Indicador básico modo 5 → `is_base_mode_5` (switch); Actividad habilitada → `is_activity` (switch); Valor unitario de destajo → `unit_piecework_amount` (num ≥0) |
| **6 — HealthInsurer** ("Salud (EPS)") | Modalidad de salud → `health_modality` (enum, único por modalidad — AC-008); Agrupación modo 6 → `mode_6_concept_grouping_id` **(FK)**. *Naturaleza forzada a Deducción (AC-005).* |
| **7 — Installments** ("Deducciones periódicas") | Tipo de cuota → `installment_type` (enum); Cuota fija → `fixed_installment` (enum); Tope máximo → `max_cap` (enum); Periodicidad → `period_installment` (enum); % cuota genérica → `generic_installment_percentage` (num ≥0); Valor cuota fija → `fixed_installment_amount` (num ≥0); Valor a excluir de cuota → `exclude_installment_amount` (num ≥0); Agrupación modo 7 → `mode_7_concept_grouping_id` **(FK)**; Anticipo de cuota → `is_advance_installment` (switch); Agrupación proporcional activa → `is_proportional_grouping` (switch); Agrupación proporcional → `proportional_concept_grouping_id` **(FK; habilitado/obligatorio solo si `is_proportional_grouping` — AC-017)**; Tipo cuota proporcional → `proportional_installment` (enum); Cuota fija proporcional → `is_proportional_fixed_installment` (switch) |
| **8 — Loans** ("Préstamos") | Amortización TNL → `amortization_time_not_worked` (enum); Valor ajuste a pesos → `adjustment_in_pesos_amount` (num) |
| **9 — Interest** ("Intereses cesantías") | % intereses → `interest_percentage` (num ≥0); Cálculo de intereses → `calculation_interest` (enum); Concepto de intereses → `interest_concept_id` **(FK, filtrado a modo Interest)** |
| **10 — LegalBonus** ("Prima legal semestral") | Indicador básico modo 1 → `is_base_mode_1` (switch); % básico modo 1 → `base_mode_1_percentage` (num ≥0); Liquidar promedio → `is_average_liquidation` (switch). *Naturaleza forzada a Devengo (AC-004).* |
| **13 — PaidSeverance** ("Cesantías pagadas") | Cesantías enero → `is_severance_january` (switch); Prima enero-julio → `is_bonus_january_july` (switch). *Naturaleza forzada a Devengo.* |
| **14 — SeveranceInterest** ("Intereses sobre cesantías") | Cálculo de intereses → `calculation_interest` (enum); % intereses → `interest_percentage` (num ≥0). *Naturaleza forzada a Devengo.* |
| **16 — PensionFund** ("Pensión (AFP)") | Modalidad de pensión → `pension_modality` (enum, único por modalidad — AC-009); Agrupación modo 16 → `mode_16_concept_grouping_id` **(FK; habilitado solo para modalidades específicas)**; AFC (Ahorro Fomento Construcción) → `is_housing_savings` (switch). *Naturaleza forzada a Deducción (AC-005).* |
| **19 — Indemnification** ("Indemnización por despido") | Concepto bonificación despido → `dismissal_bonus_concept_id` **(FK)**; Prestaciones salario integral → `integral_salary_loan_concept_id` **(FK)**. *Naturaleza forzada a Devengo.* |
| **20 — Vacation** ("Vacaciones") | Concepto vacaciones compensadas → `vacation_compensation_concept_id` **(FK)**; Concepto vacaciones adicionales → `vacation_additional_concept_id` **(FK)**; Concepto vacaciones no hábiles → `non_business_day_vacation_concept_id` **(FK)**; Concepto bonificación despido → `dismissal_bonus_concept_id` **(FK)**; Sumar compensación en adicional → `is_add_compensation_in_additional` (switch). *Naturaleza forzada a Devengo.* |
| **51 — PesoAdjustment** ("Ajuste a pesos enteros") | Valor ajuste a pesos → `adjustment_in_pesos_amount` (num). *Naturaleza forzada a Devengo.* |
| **55 — Absence** ("Ausentismo") | Valorizar ausentismo → `is_value_absenteeism` (switch); Indicador ausentismo → `absenteeism` (enum). *Naturaleza forzada a Devengo.* |
| **60 — FlexComp** ("Compensación flexible") | Tipo de producto → `flex_comp_product_type` (enum, único por tipo — AC-007); Forma de pago → `flex_comp_payment_method` (enum); Afecta cupo → `is_flex_comp_affects_installment` (switch); Bono canasta → `is_bonus_basket` (switch) |
| **99 — Others** ("Otros / genéricos") | Indicador básico modo 99 → `is_base_mode_99` (switch); Movimientos en cero → `is_zero_movements` (switch); Valorización consolidada → `consolidated_valuation` (enum); Valorización consolidada seguridad → `consolidated_safety_valuation` (enum); Auto-liq. valorización consolidada → `auto_liquidation_consolidated_valued` (enum); Incluye sábados → `is_saturday` (switch); Incluye días 31 → `is_days_31` (switch); Liquidación de contrato → `is_contract_liquidation` (switch); Cuenta liquidación contrato → `is_account_liquidation_contract` (switch) |

> **Nature-lock UX:** For the earning-only modes (3, 10, 13, 14, 19, 20, 51, 55 in scope; plus 15, 70–75) the `Naturaleza` control auto-sets to "Devengo" and disables; for deduction-only modes (6, 16) it auto-sets to "Deducción" and disables. This prevents AC-004/AC-005 violations at the point of input rather than at save.

> **`Mode16ConceptGroupingID` / `ProportionalConceptGroupingID` conditional enable:** these FK selectors are shown but disabled until their gating condition is met (specific pension modality; `is_proportional_grouping = true`), matching input-spec notes.

### 4.7 Per-company override management (`payroll.concepts.assign`)

Company-context users do **not** edit the structural definition. Their write surface is the single **Estado** toggle resolved for their company:

- **Company-context header — `PanelCompany` (siesa-ui-kit):** when the user operates in a company scope, the per-company surface (the assign list and the concept detail when scoped to a company) is headed by the **`PanelCompany`** component — a horizontal panel, split into 5 sections, that shows the *compañía en curso* (`companyName`, `companyId`/NIT) plus relevant context `fields` (`{ label, value, icon, isDocument? }`, e.g. centro de operación, documento). It makes the active company unmistakable, so a user never confuses a company activation toggle with a global structural edit (PRD G2). Use it **as-is** instead of composing a custom company banner. Fed from the resolved company context (`MasterCrud` `activeByCompany`). ⚠️ Verify at kit warm-up: `PanelCompany` is catalog-documented (`https://siesa-ui-kit.pages.dev/llms/siesa-ui-kit-panelcompany.txt`) but was **not** exported by the pinned `siesa-ui-kit@1.0.109`; the WDS harness must confirm/upgrade to a version that exports it (grounding wins per §3B).
- In the list, the Estado `Switch`/action per row toggles activation for the selected company, writing `concepts_overrides(concepts_id, company_id, is_active)`. Activating (AC-013) / deactivating (AC-014) affects only that company.
- `MasterCrud` extra `actions` provide "Activar para mi empresa" / "Desactivar para mi empresa" per row.
- The override indicator (Section 3.1) distinguishes overridden rows from inherited ones. A `NULL` override inherits the global base (PRD FR20).
- Confirmation: deactivating shows a confirm dialog — "¿Desactivar este concepto para tu empresa?" with consequence text.

### 4.8 Section: Equivalencias Contables

A separate accounting panel (input-spec §6) for mapping accounting accounts and accrual equivalences. It reuses the legacy-equivalent **`ConceptosPrincipal`** component (per PRD FR25). This is a **custom/legacy component gap** — see Component Strategy P3. Rendered as its own tab/section within the form page, loaded lazily.

### 4.9 FK selection and attachments

- All FK fields listed with **(FK)** above use **`LookupField`** (siesa-ui-kit) fed by the MasterPattern auto-exposed `Search` endpoint (`type: 'lookup'`, rule R-LF-001 — never `select` for backend data). Visible columns in the lookup list: `code`, `name`. Self-referencing concept lookups apply mode filters where noted (e.g. `interest_concept_id` filtered to mode Interest).
- **`attachment_id`** does NOT use `LookupField`; it uses the specialized attachments component (siesa-ui-kit `FileUploader` / `FileUploaderGallery`) per PRD FR26.

---

## 5. Visual Foundations

Tokens are inherited verbatim from the SIESA corporate base UX spec and `technical-preferences-ux.md`. No project-specific overrides.

- **Primary brand color:** `--color-primary-600: #0e79fd` (CTAs, links, focus, active nav). Tertiary `#154ca9`, secondary `#000000` (brand only, never as neutral/background). Neutrals use `slate.*`.
- **Semantic:** success `green.500` (Activo, Devengo positive), warning `amber.500` (reference-lock caution), error `red.500` (validation, destructive), info `cyan.500` (override / informational banners).
- **Typography:** Inter (`Inter_18pt` — Light 300 / Regular 400 / Bold 700; medium/semibold resolve to Bold). Scale per base spec (H1 `text-4xl font-bold`, form labels `text-sm font-medium`, body `text-base`). Min font size 16px, max line length 75ch.
- **Spacing & layout:** app shell `flex h-screen`; main content `p-6`; page sections `space-y-6`; cards `rounded-xl border`. Form grid: 2 columns (`MasterCrud formColumns: 2`).
- **Dark mode:** Tailwind `class` strategy on `html`, `next-themes`, default `system`. Standard light/dark class pairs from the base spec apply (surfaces `bg-white dark:bg-slate-950`, cards `bg-slate-50 dark:bg-slate-900`, borders `border-slate-200 dark:border-slate-700`, primary button `bg-primary-600 ... dark:bg-primary-600`). The WDS prototype and implementation MUST render correctly in both themes.
- **Icons:** Heroicons primary, Font Awesome 6.5+ fallback. Standard sizes (`w-4 h-4` inline … `w-8 h-8` feature). Lock icon on reference-locked fields; info dot for override indicator.
- **Logos & skeletons:** Siesa SVG logo variants (blue/white); `react-loading-skeleton` for list/form loading; `sonner` toasts bottom-right.

---

## 6. Component Strategy

Decision protocol applied: **siesa-ui-kit FIRST (P1) → design system / shadcn fallback (P2) → custom only for gaps (P3)**. The siesa-ui-kit catalog at `https://siesa-ui-kit.pages.dev/llms.txt` **was reachable** on 2026-07-13 and is the authoritative source for the P1 list below.

### 6.1 Priority 1 — siesa-ui-kit components (MANDATORY, use as-is)

| Need | siesa-ui-kit component | Notes |
|---|---|---|
| App shell (rail + top bar + content) | **`LayoutBase`** / `LayoutContent` / `NavigationRail`(+`Item`/`Panel`/`Group`) | Protected `_app` layout host |
| Company-context header (compañía en curso) | **`PanelCompany`** | Horizontal panel (5 sections): `companyName`, `companyId`/NIT + context `fields[{label,value,icon,isDocument?}]`. Heads the per-company assign/override surface (§4.7). Use **as-is** — do NOT compose a custom company banner. ⚠️ Not in `siesa-ui-kit@1.0.109`; verify/upgrade at kit warm-up. |
| Full CRUD (list, search, filters, pagination, form container, multi-company) | **`MasterCrud`** | `navigationType: 'page'`, `activeByCompany: true`, `companyRequired: false`, `formColumns: 2`, `allowDelete: false` (lifecycle is Activo/Inactivo, no hard delete). See dedicated `MasterCrud` skill for backend service contract. |
| Pattern-based sectioned form layout | **`MasterPatternView`** (Full Page mode) | Hosts Datos Generales / Configuración por Modo / Equivalencias sections |
| FK entity selectors | **`LookupField`** | All `(FK)` fields; `type: 'lookup'`, fed by auto-exposed `Search` endpoint |
| Text / numeric / multiline inputs | `Input`, `InputNumber`, `Textarea` | `InputNumber` enforces `≥ 0` for the AC-018 decimal fields |
| Enum dropdowns | `Select` | `mode_code`, `nature_type` option source, and all mode enums |
| Naturaleza SelectBar & Estado tri-state filter | **`ButtonGroup`** | Radio-selection toggle ("Devengo"/"Deducción"; "Activo"/"Inactivo"/"Todos") |
| Boolean flags | `Switch` | The many `is_*` fields |
| Status / nature chips, override marker | `Badge`, `Info` | List cells + reference-lock / override banners |
| Data grid | `Table` | Inside MasterCrud |
| Sectioning / tabs | `Card`, `Tabs`, `Divider` | Form sections |
| Attachments | `FileUploader` / `FileUploaderGallery` | `attachment_id` (NOT LookupField) |
| Confirm / alert dialogs | `AlertDialog` / `ConfirmDialog` | Deactivate / unsaved-changes / reference-block confirmations |
| Pagination | `Pagination` | List (via MasterCrud) |
| Filter presets (optional) | `FormCacheSelector` | Save/restore search+filter config |
| Audit trail (optional) | `AuditHistoryPanel` / `AuditTimeline` | created/updated/assigned metadata if surfaced |

### 6.2 Priority 2 — Design system / shadcn (fallback only)

No P2 fallback is required: every generic control need is covered by siesa-ui-kit above. If, during implementation, a primitive (e.g. a specialized tooltip variant) is found missing from siesa-ui-kit, the fallback is shadcn/ui via the MCP registry per `frontend-standards.md` §5.1 — but this is not anticipated for this feature. Forms are wired with React Hook Form 7 + Zod 3 (base spec §2.3) regardless of control source.

### 6.3 Priority 3 — Custom components (gaps only)

Per the SIESA rule, each gap defaults to **"create for siesa-ui-kit (MR)"** (no user prompt — decided autonomously here):

| Gap | Why not covered | Decision |
|---|---|---|
| **DynamicModeConfigSection** — the mode-aware section that swaps its field set on `mode_code` / `nature_type` change (the mapping in §4.6) | siesa-ui-kit has form primitives but no component that drives ~17 distinct field groups from an enum discriminator with nature-locking and conditional-enable rules | **Create for siesa-ui-kit (MR).** Build as a config-driven renderer (mode → field schema) composed of `Select`/`InputNumber`/`Switch`/`LookupField`. Contribute back so other mode-discriminated masters can reuse it. |
| **NaturalezaSelectBar** — the "Devengo"/"Deducción" `ButtonGroup` with auto-set + auto-disable per selected mode | `ButtonGroup` exists but the nature-lock business behavior is feature-specific | **Create for siesa-ui-kit (MR)** as a thin wrapper over `ButtonGroup` (or fold into DynamicModeConfigSection). |
| **Equivalencias Contables panel** — accounting-account & accrual-equivalence mapping | Legacy-equivalent `ConceptosPrincipal`; no siesa-ui-kit equivalent | **Reuse legacy `ConceptosPrincipal`** (PRD assumption: available). If not reusable, **create for siesa-ui-kit (MR)**. |
| **ReferenceLockBanner + locked-field decorator** — banner + per-field disabled/lock treatment driven by active-reference status | Reference-safety is domain logic; `Info`/`Badge` provide the visuals but not the wiring | **Create for siesa-ui-kit (MR)** as a small wrapper that reads a `lockedFields` set (from the reference-check API) and disables + annotates the corresponding controls. |

### 6.4 Implementation notes

- All user-facing strings in **Spanish** (labels, buttons "Guardar"/"Cancelar", toasts, validation, section titles "Datos Generales" / "Configuración por Modo" / "Equivalencias Contables"). Code, enum identifiers, and DB columns stay in English verbatim.
- `is_base_mode_0` is never rendered.
- MasterCrud service contract (list/search/create/update/change-status/assign) maps 1:1 to the `payroll.concepts.*` RBAC permissions.

---

## 7. Interaction, State & Feedback

- **Dynamic re-render:** changing `mode_code` or `nature_type` recomputes visible fields synchronously (local component state / feature Zustand store). Hidden-field values are dropped from the submit payload.
- **Validation timing:** required + format validation on blur/submit via Zod; business-rule errors (uniqueness, nature/mode, mode-3 grouping, intra-mode uniqueness, mode-7 proportional consistency, non-negative decimals) come from the Create/Update handlers and are surfaced inline on the offending field plus a `toast.error`. Success → `toast.success("Datos guardados correctamente")`.
- **Server state:** TanStack Query for list/detail/lookup; optimistic concurrency via `version` (`xmin`) — a stale save shows "El registro fue modificado por otro usuario. Recarga e intenta de nuevo."
- **Loading:** skeleton rows (list) and skeleton form (detail); button spinner on Guardar submit.
- **Empty states / confirms / errors:** per base spec §5.

## 8. Accessibility (WCAG 2.1 AA)

- Contrast ≥ 4.5:1 normal text, 3:1 UI components; verify status/nature `Badge` colors in both themes.
- Every input has an associated `<label htmlFor>`; the `Naturaleza` `ButtonGroup` and `Estado` toggle are keyboard-operable radio groups with `aria-label`.
- Focus ring `ring-2 ring-primary-600 dark:ring-primary-400`, never `outline:none` without replacement; visible in light and dark.
- Locked (reference-safe) fields use `disabled` + `aria-disabled` and an `aria-describedby` pointing at the lock explanation — not color alone.
- Landmarks (`<nav>`, `<main>`, `<header>`), single `<h1>` per page ("Maestro de Conceptos"), descending headings, skip link "Saltar al contenido", touch targets ≥ 44px, min font 16px.

## 9. Responsive Behavior

- **Desktop (≥1280px):** full page form, 2-column grid, list table with all six columns; navigation rail expanded.
- **Tablet (768–1279px):** form collapses to single column; rail collapses to icons; list keeps Código/Nombre/Estado, hides Naturaleza/Modo/Abreviatura behind row expand.
- **Mobile (<768px):** MasterCrud switches to card/list view (`showViewToggle`); form sections become stacked accordions (Datos Generales → Configuración por Modo → Equivalencias); `NavigationBar` bottom nav. Wide content (lookup tables) scrolls inside its own `overflow-x-auto` container; page body never scrolls horizontally.

---

## 10. Open Items / Assumptions

- **WDS prototype target:** replicate `Maestro de conceptos - Siesa v5.html` (high-fidelity mockup) as the visual objective during `/sa-wds-visual-proposals`; this spec is the behavioral contract for that prototype.
- **Assumption:** `ConceptosPrincipal` (Equivalencias Contables) is reusable per the PRD; if not, build the panel as a custom siesa-ui-kit MR.
- **Assumption:** the reference-check that determines `lockedFields` is exposed by the backend before/at form load so the UI can lock fields pre-emptively (AC-011/AC-012); if only available at save time, the banner still shows but locking is enforced reactively.
- **Assumption:** `MasterCrud` `activeByCompany` supplies the company scope used to resolve the override-then-base status and to drive the assign/unassign actions.
- **Deferred:** exact placement of optional `AuditHistoryPanel` and `FormCacheSelector` (nice-to-have, not PRD-required).
