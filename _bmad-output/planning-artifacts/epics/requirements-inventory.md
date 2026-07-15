## Requirements Inventory

### Functional Requirements

- **FR1:** A user with `payroll.concepts.create` can create a concept with a unique business `code`, `name`, `mode_code`, and `nature_type`. (AC-001)
- **FR2:** A user with `payroll.concepts.update` / `update_global` can edit an existing concept's fields; structural (Standard) fields require `update_global`. (AC-010)
- **FR3:** A user with `payroll.concepts.change_status` can activate or inactivate a concept; the lifecycle is Activo/Inactivo only (no hard delete).
- **FR4:** The system computes the non-editable calculated field `is_base_mode_0 = (mode_code == TimeNotWorked (0))` on create and update, and never exposes it in the form. (AC-016)
- **FR5:** The system rejects creation of a concept whose `code` already exists (`uk_concepts_code`). (AC-002)
- **FR6:** The system enforces single-concept-per-mode uniqueness for modes 3, 4, 10, 13, 14, 15, 19, 20, 35, 50, 51, 55, 70, 71, 72, 73, 74, 75 (`uk_concepts_unique_mode`). (AC-003)
- **FR7:** The system enforces earning-only modes (`nature_type = Earning (1)` required for modes 3, 10, 13, 14, 15, 19, 20, 51, 55, 70–75). (AC-004)
- **FR8:** The system enforces deduction-only modes (`nature_type = Deduction (2)` required for modes 6, 16). (AC-005)
- **FR9:** The system requires `mode_3_concept_grouping_id` for concepts with mode `TransportSubsidy (3)`. (AC-006)
- **FR10:** The system enforces intra-mode uniqueness for mode `FlexComp (60)` by `flex_comp_product_type`. (AC-007)
- **FR11:** The system enforces intra-mode uniqueness for mode `HealthInsurer (6)` by `health_modality`. (AC-008)
- **FR12:** The system enforces intra-mode uniqueness for mode `PensionFund (16)` by `pension_modality`. (AC-009)
- **FR13:** For mode `Installments (7)`, the system enforces proportional-grouping consistency between `is_proportional_grouping` and `proportional_concept_grouping_id`. (AC-017)
- **FR14:** The system rejects negative values for the nine decimal fields listed in AC-018. (AC-018)
- **FR15:** When a concept is referenced by active payroll movements, the system blocks edits to watched critical fields and returns a specific reference error. (AC-011)
- **FR16:** Before permitting a change to any watched field, the system validates active references across the ~35 configured reference entities. (AC-012)
- **FR17:** The system allows edits to non-critical fields (e.g. `name`) on referenced concepts without running reference validation. (AC-010)
- **FR18:** A user with `payroll.concepts.assign` can activate a concept for a specific company, writing/updating `is_active` in `concepts_overrides`. (AC-013)
- **FR19:** A user with `payroll.concepts.assign` can deactivate a concept for a specific company without affecting other companies. (AC-014)
- **FR20:** A `NULL` override value inherits the global base `IsActive`; a non-null value is the company-specific override.
- **FR21:** A user with `payroll.concepts.read` can view the concept list showing `code`, `name`, `nature_type`, `mode_code`, `abbreviation`, and `is_active` (with an override indicator), ordered by `code` ascending.
- **FR22:** A company-context user sees the list resolved by their company's `IsActive` (override if present, otherwise global base). (AC-015)
- **FR23:** A user can free-text search by `code`, `name`, `abbreviation`, and filter by `nature_type`, `mode_code`, and `is_active`.
- **FR24:** The create/edit form always shows "Datos Generales" and dynamically shows the "Configuración por Modo" fields for the selected `mode_code` / `nature_type`.
- **FR25:** A user can configure accounting accounts and accrual equivalences through the separate "Equivalencias Contables" panel (`ConceptosPrincipal`).
- **FR26:** FK fields are selected via `LookupField` fed by the auto-exposed `Search` endpoint; `attachment_id` is managed by the specialized attachments component.
- **FR27:** The `payroll` service publishes `payroll.concept.created` / `payroll.concept.updated` events on create/update to keep `concepts_prj` synchronized in `payment-payroll`.
- **FR28:** When a company-context user operates in a company scope, the concept list / per-company assign surface presents a company-context header via the siesa-ui-kit **`PanelCompany`** component (compañía en curso: `companyName`, `companyId`/NIT, context `fields`), so the active company is unmistakable before any activation toggle. Used as-is. (Supports FR22, Goal G2; ⚠️ not in `siesa-ui-kit@1.0.109` — verify/upgrade at kit warm-up)

### NonFunctional Requirements

- **NFR1:** Master implemented on `Siesa.MaterPattern` as `MasterType.GLOBAL` with `OverridesTableName = "concepts_overrides"`; service extends `BaseMasterService<ConceptsEntity>`. Only `IsActive` is `IsOverridable = true`.
- **NFR2:** `ConceptsEntity` → table `concepts` (~90 fields, PK `id` as `uuid v7`); `ConceptsOverridesEntity` → `concepts_overrides` with composite PK `(concepts_id, company_id)` and one nullable overridable field `is_active`.
- **NFR3:** Optimistic concurrency via the `version` column (`xmin`), never assigned manually.
- **NFR4:** Uniqueness enforced at the DB layer: `uk_concepts_code` and partial index `uk_concepts_unique_mode`.
- **NFR5:** Referential integrity preserved for all FK relationships (`concept_groupings`, 8 self-references to `concepts`, projected FKs to `companies_prj` / `users_prj`).
- **NFR6:** All ~20 enumerations preserve exact numeric values in PostgreSQL. `ConceptsTimeNotWorkedClassEnum` has `Others = 0` and `HealthInsurerDisability = 2` — value 1 does not exist and must never be introduced.
- **NFR7:** RBAC under the exact prefix `payroll.concepts.*` (not `nomina.concepts.*`): `read`, `create`, `update`, `update_global`, `change_status`, `assign`, reserved `delete`.
- **NFR8:** Structural (Standard) field edits gated behind `payroll.concepts.update_global`; per-company activation gated behind `payroll.concepts.assign`.
- **NFR9:** `concepts_prj` projection remains eventually consistent with the source `concepts` — no unprocessed events; contract in `entidades-proyectadas.md` v1.5.

### Additional Requirements

- Local dev without Docker (`dotnet run`, `vite dev`); Docker for production only. Package manager `pnpm` for the frontend.
- Error format: Problem Details (RFC 7807); validation errors as `400`, uniqueness/business-rule/reference-guard conflicts as `409` (or `422`), concurrency mismatch as `409`.
- User-facing API and UI messages in Spanish.

### UX Design Requirements

- Progressive disclosure: "Datos Generales" always visible; "Configuración por Modo" reveals only fields relevant to the selected `mode_code` / `nature_type`, recomputed on every change (core UX contract).
- Clear distinction between "global structural edit" (`update_global`) and "company activation toggle" (`assign`), so users never believe they edit the shared definition when only flipping their company's switch.
- Reference-safety made visible: banner + locked critical fields with an explanation before/during editing, not a silent save failure.
- `MasterCrud` (multi-company variant) drives list + create/edit; `navigationType: 'page'`, `activeByCompany: true`, `companyRequired: false`, `formColumns: 2`, `allowDelete: false`.
- Nature-lock: earning-only / deduction-only modes auto-set and disable the `Naturaleza` control at the point of input.
- Override indicator on list rows sourced from a company-specific override; WCAG 2.1 AA; light and dark themes; Spanish UI text; `is_base_mode_0` never rendered.

### FR Coverage Map

| FR | Epic | Story(ies) |
|---|---|---|
| FR1 | 1-1 | 1-1.03 |
| FR2 | 1-1 | 1-1.04 |
| FR3 | 1-1 | 1-1.05 |
| FR4 | 1-1 | 1-1.03, 1-1.04 |
| FR5 | 1-2 | 1-2.01 |
| FR6 | 1-2 | 1-2.02 |
| FR7 | 1-2 | 1-2.03 |
| FR8 | 1-2 | 1-2.03 |
| FR9 | 1-2 | 1-2.04 |
| FR10 | 1-2 | 1-2.05 |
| FR11 | 1-2 | 1-2.05 |
| FR12 | 1-2 | 1-2.05 |
| FR13 | 1-2 | 1-2.06 |
| FR14 | 1-2 | 1-2.07 |
| FR15 | 1-3 | 1-3.02 |
| FR16 | 1-3 | 1-3.01 |
| FR17 | 1-3 | 1-3.03 |
| FR18 | 1-4 | 1-4.02 |
| FR19 | 1-4 | 1-4.03 |
| FR20 | 1-4 | 1-4.03, 1-4.04 |
| FR21 | 1-5 | 1-5.01 |
| FR22 | 1-4 | 1-4.04 |
| FR23 | 1-5 | 1-5.02 |
| FR24 | 1-5 | 1-5.03 |
| FR25 | 1-5 | 1-5.05 |
| FR26 | 1-5 | 1-5.04, 1-5.06 |
| FR27 | 1-6 | 1-6.01 |
| FR28 | 1-5 | 1-5.07 |
| NFR1 | 1-1 | 1-1.02 |
| NFR2 | 1-1, 1-4 | 1-1.01, 1-4.01 |
| NFR3 | 1-1 | 1-1.01 |
| NFR4 | 1-2 | 1-2.01, 1-2.02 |
| NFR5 | 1-1, 1-4 | 1-1.01, 1-4.01 |
| NFR6 | 1-1 | 1-1.01 |
| NFR7 | 1-1 | 1-1.06 |
| NFR8 | 1-1 | 1-1.04, 1-1.06 |
| NFR9 | 1-6 | 1-6.02 |
