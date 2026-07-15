<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

## Maestro de Conceptos de Nómina

### Epic 1-1: Concept CRUD & Global Master Foundation

Establish `Concepts` as the single authoritative, versioned global catalog: the `ConceptsEntity` / `concepts` schema (~90 fields, ~20 enums with exact numeric values, `uuid v7` PK, `xmin` concurrency), the `MasterType.GLOBAL` MasterPattern registration, and the full create / update / change-status lifecycle with the calculated `is_base_mode_0` field and `payroll.concepts.*` RBAC gating. This epic delivers a working end-to-end concept authoring path (minus the deep rule engine, which is Epic 1-2).

#### Acceptance Criteria (QA Validation)

- [ ] **AC-E1-1.1:** An authorized administrator can create a new payroll concept with a code, name, mode, and nature, and the concept appears in the catalog afterward.
- [ ] **AC-E1-1.2:** When a concept is saved with mode "Tiempo no laborado" its internal base-mode indicator is set on automatically, and it is off for every other mode — without the user ever seeing or editing that field.
- [ ] **AC-E1-1.3:** An administrator can edit an existing concept's fields and can activate or inactivate a concept; a concept is never permanently deleted.
- [ ] **AC-E1-1.4:** A user without the "Actualizar Global" permission cannot change a concept's structural fields, and a user without the relevant permission cannot create, edit, or change the status of concepts at all.

**FRs covered:** FR1, FR2, FR3, FR4 (NFR1, NFR2, NFR3, NFR6, NFR7, NFR8)

#### Story 1-1.01: Establish Concepts Domain Model, Enums & DB Schema

As a payroll platform engineer,
I want the `ConceptsEntity` domain model, its ~20 enums, and the `concepts` table created with correct types and constraints,
So that every downstream capability builds on one authoritative, correctly-typed schema.

**Acceptance Criteria:**

**Given** the `payroll` microservice database,
**When** the initial EF Core 10 migration is applied,
**Then** table `concepts` exists with all ~90 columns (per `conceptos-input-specs.md`), PK `id` as `uuid v7` (`Guid.CreateVersion7()`), `version` mapped to `xmin`, `DateTimeOffset` audit columns, and `snake_case` naming.
**And** all ~20 enums are stored as `smallint` preserving exact numeric values — `ConceptsTimeNotWorkedClassEnum` maps to `{Others = 0, HealthInsurerDisability = 2}` with no value 1.
**And** `uk_concepts_code`, the partial `uk_concepts_unique_mode`, and the declared FK indexes are created.

**Technical notes:** `Payroll.Domain/Concepts` (entities + enums), `PayrollDbContext`, `ConceptsConfiguration`; `SnakeCaseNamingConvention.ApplySnakeCaseNaming()` applied last in `OnModelCreating`; no manual `[Column]`/`[Table]` attributes. Supports NFR2, NFR3, NFR5, NFR6.

#### Story 1-1.02: Register Global MasterPattern Definition & ConceptsService

As a payroll platform engineer,
I want `ConceptsDefinition` registered as `MasterType.GLOBAL` and `ConceptsService : BaseMasterService<ConceptsEntity>`,
So that the master inherits override resolution and the auto-exposed `Search` endpoint.

**Acceptance Criteria:**

**Given** the MasterPattern registration,
**When** `ConceptsDefinition.DEFINITION` is loaded,
**Then** `Type = MasterType.GLOBAL`, `OverridesTableName = "concepts_overrides"`, `IsActive` has `IsOverridable = true`, and every other field is Standard (`IsOverridable = false`).
**And** `ConceptsService` extends `BaseMasterService<ConceptsEntity>` and the `Search` endpoint is auto-exposed via `Siesa.BusinessUtilities.LookupFieldQueryBuilder` with no hand-written implementation.

**Technical notes:** `Payroll.Infrastructure/MasterPattern/ConceptsDefinition.cs`, `Services/ConceptsService.cs`. Supports NFR1, AD-1, AD-10.

#### Story 1-1.03: Create Concept Command, Calculated is_base_mode_0 & Endpoint

As a Global Payroll Administrator,
I want to create a concept with `code`, `name`, `mode_code`, and `nature_type`,
So that the tenant catalog gains a new, correctly-initialized concept.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.create`,
**When** they submit a concept with valid `code`, `name`, `mode_code`, and `nature_type`,
**Then** the system persists the concept and returns HTTP 201. [Spec AC-001]
**And** the system computes `is_base_mode_0 = (mode_code == TimeNotWorked (0))` in the handler and never exposes it in the response payload rendered by the form. [Spec AC-016]

**Technical notes:** `CreateConceptCommand(+Handler)`, `ConceptBaseModeCalculator`, endpoint gated by the `payroll.concepts.create` policy. Deep rule validation is Epic 1-2. Supports FR1, FR4.

#### Story 1-1.04: Update Concept Command & Endpoint (update_global gating)

As a Global Payroll Administrator,
I want to edit an existing concept's fields, with structural fields gated by `update_global`,
So that the canonical definition evolves under proper governance.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.update` / `update_global`,
**When** they edit a concept's fields,
**Then** the system applies the changes and recomputes `is_base_mode_0` from the resulting `mode_code`. [Spec AC-016]
**And** edits to Standard (structural) fields are rejected unless the user holds `payroll.concepts.update_global`.
**And** optimistic concurrency is enforced via `version` (`xmin`) — a stale update returns `409 Conflict`.

**Technical notes:** `UpdateConceptCommand(+Handler)`. The reference-safety guard is layered in Epic 1-3; rule validation in Epic 1-2. Supports FR2, FR4, NFR8.

#### Story 1-1.05: Change Concept Status (Activo/Inactivo lifecycle)

As a Global Payroll Administrator,
I want to activate or inactivate a concept,
So that lifecycle is controlled without ever hard-deleting a concept.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.change_status`,
**When** they change a concept's global base status,
**Then** the system updates the base `is_active` and the concept remains in the catalog (no hard delete).
**And** the reserved `payroll.concepts.delete` permission is defined but not wired to any destructive endpoint.

**Technical notes:** `ChangeConceptStatusCommandHandler` toggles the global base `is_active` (per-company overrides are Epic 1-4). Supports FR3.

#### Story 1-1.06: RBAC Policies for payroll.concepts.*

As a security administrator,
I want ASP.NET Core authorization policies for every `payroll.concepts.*` permission,
So that each endpoint is gated by the exact permission it requires.

**Acceptance Criteria:**

**Given** the AccessManager RBAC standard,
**When** the API is configured,
**Then** one policy exists per code: `payroll.concepts.read`, `create`, `update`, `update_global`, `change_status`, `assign`, and reserved `delete` — all under the exact prefix `payroll.concepts.*` (never `nomina.concepts.*`).
**And** every endpoint is decorated with its matching policy, and a request lacking the permission is rejected.

**Technical notes:** `Payroll.API/Authorization`; JWT bearer, HTTPS-only in production. Supports NFR7, NFR8, AD-8.

---

### Epic 1-2: Business-Rule Validation Engine

Enforce every concept business rule correct-by-construction in the Create/Update command handlers (plus DB-level uniqueness). Invalid concepts — duplicate codes, duplicate single-instance modes, wrong nature for a mode, missing mandatory groupings, duplicate intra-mode instances, inconsistent proportional grouping, or negative decimals — cannot be persisted; each rejection returns a specific, field-scoped Spanish message.

#### Acceptance Criteria (QA Validation)

- [ ] **AC-E1-2.1:** The system refuses to save a concept whose code already exists, or a second concept for a mode that allows only one concept, and explains why.
- [ ] **AC-E1-2.2:** The system refuses to save a concept whose nature does not match the mode's requirement (earning-only or deduction-only modes), and for mode "Subsidio de transporte" refuses to save without a grouping.
- [ ] **AC-E1-2.3:** The system refuses a second concept for the same health modality, pension modality, or flexible-compensation product type within their respective modes.
- [ ] **AC-E1-2.4:** For mode "Deducciones periódicas", the system refuses inconsistent proportional-grouping configurations.
- [ ] **AC-E1-2.5:** The system refuses any negative value in the concept's monetary and percentage fields, indicating the offending field.

**FRs covered:** FR5, FR6, FR7, FR8, FR9, FR10, FR11, FR12, FR13, FR14 (NFR4)

#### Story 1-2.01: Unique code enforcement

As a Global Payroll Administrator,
I want the system to reject a duplicate `code`,
So that each concept is uniquely identifiable across the global catalog.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.create`,
**When** they try to create a concept with a `code` that already exists,
**Then** the system rejects the operation with a uniqueness error on `code` ("Ya existe un concepto con este código."). [Spec AC-002]

**Technical notes:** `uk_concepts_code` + pre-check in the handler; surfaced as `409`. Supports FR5, NFR4.

#### Story 1-2.02: Single-concept-per-mode uniqueness

As a Global Payroll Administrator,
I want the system to allow only one concept for each single-instance mode,
So that the catalog cannot hold conflicting definitions for those modes.

**Acceptance Criteria:**

**Given** a concept already exists with mode `TransportSubsidy (3)`,
**When** a user tries to create another concept with the same mode,
**Then** the system rejects the operation, indicating that mode already has a concept assigned. [Spec AC-003]
**And** the rule applies to modes 3, 4, 10, 13, 14, 15, 19, 20, 35, 50, 51, 55, 70, 71, 72, 73, 74, 75.

**Technical notes:** partial `uk_concepts_unique_mode` + pre-check. Supports FR6, NFR4.

#### Story 1-2.03: Nature/mode restrictions (earning-only & deduction-only)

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

#### Story 1-2.04: Mode-3 mandatory grouping

As a Global Payroll Administrator,
I want mode `TransportSubsidy (3)` to require its grouping,
So that transport-subsidy concepts are always correctly grouped.

**Acceptance Criteria:**

**Given** a user creating a concept with mode `TransportSubsidy (3)`,
**When** `mode_3_concept_grouping_id` is not provided,
**Then** the system rejects the operation, indicating the grouping is mandatory for this mode. [Spec AC-006]

**Technical notes:** handler guard. Supports FR9.

#### Story 1-2.05: Intra-mode uniqueness (modes 6, 16, 60)

As a Global Payroll Administrator,
I want the system to reject duplicate intra-mode instances for health modality, pension modality, and flex-comp product type,
So that each modality/product type has at most one concept.

**Acceptance Criteria:**

**Given** a concept exists with mode `HealthInsurer (6)` and modality `Mandatory`,
**When** a user tries to create another with the same mode and modality,
**Then** the system rejects it. [Spec AC-008]
**And** the same rejection applies for mode `PensionFund (16)` by `pension_modality` [Spec AC-009] and mode `FlexComp (60)` by `flex_comp_product_type` [Spec AC-007].

**Technical notes:** handler query per mode. Supports FR10, FR11, FR12.

#### Story 1-2.06: Mode-7 proportional-grouping consistency

As a Global Payroll Administrator,
I want mode `Installments (7)` proportional grouping to be internally consistent,
So that proportional installments are never half-configured.

**Acceptance Criteria:**

**Given** a concept with mode `Installments (7)`,
**When** `is_proportional_grouping = true` and `proportional_concept_grouping_id = null`,
**Then** the system rejects the operation. [Spec AC-017]
**And** when `is_proportional_grouping = false` and `proportional_concept_grouping_id` has a value, the system rejects the operation. [Spec AC-017]

**Technical notes:** handler guard. Supports FR13.

#### Story 1-2.07: Non-negative decimal validation

As a Global Payroll Administrator,
I want negative decimals rejected on the nine constrained fields,
So that percentages and amounts cannot be configured with impossible values.

**Acceptance Criteria:**

**Given** a user creating or modifying a concept,
**When** they set a negative value in any of `base_mode_0_percentage`, `base_mode_1_percentage`, `unit_piecework_amount`, `interest_percentage`, `employer_paid_disability_percentage`, `company_complement_liquidation_percentage`, `generic_installment_percentage`, `exclude_installment_amount`, `fixed_installment_amount`,
**Then** the system rejects the operation with a validation error on the affected field. [Spec AC-018]

**Technical notes:** `FluentValidation` on the command; mirrored by `InputNumber` `≥ 0` in the UI. Supports FR14.

---

### Epic 1-3: Reference-Safe Editing

Prevent structural edits that would corrupt active payroll while allowing non-critical edits freely. A watched-field guard runs only when an update touches one of the 18 watched critical fields; it scans the ~35 configured reference entities for active movements and blocks with a specific reference error. Non-critical edits skip the guard entirely.

#### Acceptance Criteria (QA Validation)

- [ ] **AC-E1-3.1:** An administrator can freely change a concept's non-critical field (e.g. its name) even when the concept is used by active payroll movements.
- [ ] **AC-E1-3.2:** When an administrator tries to change a critical configuration field on a concept that is referenced by active payroll movements, the change is blocked and the system explains which active reference prevents it.
- [ ] **AC-E1-3.3:** The reference check runs for every field in the defined watched-field list and checks all configured reference sources before allowing a critical change.

**FRs covered:** FR15, FR16, FR17

#### Story 1-3.01: Watched-field detection & guard trigger

As a payroll platform engineer,
I want the update flow to detect changes to any of the 18 watched critical fields,
So that the reference guard runs precisely when — and only when — a critical field changes.

**Acceptance Criteria:**

**Given** an update request,
**When** it changes any of the watched fields (`mode_code`, `nature_type`, `time_not_worked_class`, `is_base_mode_0`, `is_activity`, `is_base_mode_5`, `health_modality`, `fixed_installment`, `period_installment`, `max_cap`, `mode_7_concept_grouping_id`, `installment_type`, `proportional_installment`, `pension_modality`, `flex_comp_product_type`, `flex_comp_payment_method`, `is_flex_comp_affects_installment`, `is_housing_savings`),
**Then** the system runs the reference guard, validating active references across the ~35 configured reference entities before applying the change. [Spec AC-012]

**Technical notes:** `ConceptReferenceGuardService` invoked from `UpdateConceptCommandHandler`; watched-field list kept in sync with the projected reference entities. Supports FR16.

#### Story 1-3.02: Reference scan & specific block error

As a Global Payroll Administrator,
I want a specific error when a critical change is blocked by an active reference,
So that I understand exactly why the edit is not allowed.

**Acceptance Criteria:**

**Given** a concept referenced in `E77542_ParametrosNomina` (field `RowidCptoRgoNoct`),
**When** a user tries to change the concept's `mode_code`,
**Then** the system rejects the operation with a message naming the active reference in ParametrosNomina. [Spec AC-011]
**And** the block is returned as `409` (or `422`) with a specific, field-scoped Spanish reference message.

**Technical notes:** guard scans the ~35 configured reference entities (`LinqKit` composable predicates). Supports FR15.

#### Story 1-3.03: Free non-critical edits bypass the guard

As a Global Payroll Administrator,
I want edits to non-critical fields to save without a reference check,
So that routine maintenance (e.g. renaming) is never blocked.

**Acceptance Criteria:**

**Given** a concept referenced in active movements,
**When** a user with `payroll.concepts.update_global` modifies only `name` (no watched critical field),
**Then** the system applies the change without running reference validation. [Spec AC-010]

**Technical notes:** guard is skipped entirely when no watched field changed. Supports FR17.

---

### Epic 1-4: Per-Company IsActive Overrides

Let each company control its own active/inactive set through the single overridable field `IsActive`, with zero impact on other companies or the global definition. Backed by `ConceptsOverridesEntity` / `concepts_overrides` (composite key), assign/unassign flows via `payroll.concepts.assign`, and override-then-base resolution in `BaseMasterService`.

#### Acceptance Criteria (QA Validation)

- [ ] **AC-E1-4.1:** A company user can activate a concept for their company, and it becomes active for that company only.
- [ ] **AC-E1-4.2:** A company user can deactivate a concept for their company without affecting any other company's status.
- [ ] **AC-E1-4.3:** When a company has not set its own override for a concept, it sees the global base status; when it has, it sees its own value.
- [ ] **AC-E1-4.4:** A company user's concept list shows each concept's status correctly resolved for their company (their override if present, otherwise the global base).

**FRs covered:** FR18, FR19, FR20, FR22 (NFR2, NFR5)

#### Story 1-4.01: ConceptsOverrides entity & schema

As a payroll platform engineer,
I want the `concepts_overrides` table with composite key and nullable `is_active`,
So that per-company activation is stored without duplicating the shared definition.

**Acceptance Criteria:**

**Given** the migration,
**When** applied,
**Then** `concepts_overrides` exists with composite PK `(concepts_id, company_id)`, nullable `is_active` (`bool?`), and audit columns (`assigned_at`, `assigned_by_user_id`, `modified_at?`, `modified_by_user_id?`).
**And** `company_id` references `companies_prj` and audit user FKs reference `users_prj`, validated at the application layer (no DB-level FK on projected references).

**Technical notes:** `ConceptsOverridesEntity`, `ConceptsOverridesConfiguration`, `ix_concepts_overrides_company_id`. Supports NFR2, NFR5.

#### Story 1-4.02: Activate concept for a company

As a company-context payroll user,
I want to activate a concept for my company,
So that my company can use a concept that was inactive for it.

**Acceptance Criteria:**

**Given** a global concept with base `is_active = true` that has an override `is_active = false` for company A,
**When** a user with `payroll.concepts.assign` activates the concept for company A,
**Then** the system updates the `concepts_overrides` row to `is_active = true` for company A, without touching the global definition. [Spec AC-013]

**Technical notes:** `AssignConceptCommandHandler`. Supports FR18.

#### Story 1-4.03: Deactivate concept for a company (NULL inherits base)

As a company-context payroll user,
I want to deactivate a concept for my company without affecting others,
So that my company's active set is independent.

**Acceptance Criteria:**

**Given** an active global concept,
**When** a user with `payroll.concepts.assign` deactivates it for company B,
**Then** the system creates/updates the `concepts_overrides` row with `is_active = false` for company B, without affecting other companies. [Spec AC-014]
**And** a `NULL` override value inherits the global base `IsActive`; a non-null value is the company-specific override. [FR20]

**Technical notes:** `AssignConceptCommandHandler` never mutates the base definition. Supports FR19, FR20.

#### Story 1-4.04: Company-resolved list (override-then-base)

As a company-context payroll user,
I want the concept list resolved for my company,
So that I see the correct active/inactive status per concept.

**Acceptance Criteria:**

**Given** a user of company C querying the list in company C context,
**When** the query resolves each concept's status,
**Then** the system uses the override for C if it exists, otherwise the global base, and returns the list accordingly. [Spec AC-015]
**And** rows whose status comes from an override are distinguishable from inherited ones (override indicator surfaced to the UI). [FR20, FR22]

**Technical notes:** `BaseMasterService<ConceptsEntity>` override resolution (`override ?? base`); read query may use `linq2db` / `AsNoTracking()`. Supports FR22, FR20.

---

### Epic 1-5: Dynamic Form, List & Lookups (siesa-ui-kit)

Deliver the guided authoring UI on the mandatory corporate stack (Vite + TanStack Router + siesa-ui-kit; Next.js prohibited): the `MasterCrud`-driven list with search/filters and override indicator, the **`PanelCompany` company-context header** on the per-company surface, the mode-aware dynamic form ("Datos Generales" always visible + dynamic "Configuración por Modo"), `LookupField` FK selectors fed by the auto-exposed `Search` endpoint, the "Equivalencias Contables" panel, and the attachments component. `is_base_mode_0` is never rendered.

#### Acceptance Criteria (QA Validation)

- [ ] **AC-E1-5.1:** A user can browse the concept list showing Código, Nombre, Naturaleza, Modo, Abreviatura, and Estado (with an override indicator), sorted by code, and can search by code/name/abbreviation and filter by nature, mode, and status.
- [ ] **AC-E1-5.2:** When creating or editing a concept, the form always shows "Datos Generales", and the "Configuración por Modo" section shows only the fields relevant to the selected mode and nature, updating immediately when either changes.
- [ ] **AC-E1-5.3:** A user can select foreign-key fields (concept groupings and related concepts) through a searchable lookup, and can attach files through the dedicated attachments component.
- [ ] **AC-E1-5.4:** A user can configure accounting accounts and accrual equivalences in a separate "Equivalencias Contables" panel, and the internal base-mode indicator is never shown in the form.
- [ ] **AC-E1-5.5:** When a company-context user operates in a company scope, the per-company surface displays a company-context header (siesa-ui-kit `PanelCompany`) showing the current company (name, NIT, and context fields), making the active company unmistakable before any activation toggle.

**FRs covered:** FR21, FR22, FR23, FR24, FR25, FR26, FR28

#### Story 1-5.01: MasterCrud list view with override indicator

As a payroll user,
I want a concept list with the six columns and an override indicator, sorted by code,
So that I can browse the catalog and see each concept's resolved status.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.read`,
**When** they open the concept list,
**Then** it shows Código (`code`), Nombre (`name`), Naturaleza (`nature_type`), Modo (`mode_code`), Abreviatura (`abbreviation`), and Estado (`is_active`) ordered by `code` ascending. [Spec AC-015 support / FR21]
**And** rows whose status comes from a company override show an "Override de empresa" indicator; inherited rows show none.

**Technical notes:** `MasterCrud` (`navigationType: 'page'`, `activeByCompany: true`, `companyRequired: false`, `allowDelete: false`) + `Table` + `Badge`. Supports FR21.

#### Story 1-5.02: Search & filters

As a payroll user,
I want free-text search and nature/mode/status filters,
So that I can quickly find relevant concepts.

**Acceptance Criteria:**

**Given** the list view,
**When** the user types in "Buscar" or sets the Naturaleza / Modo / Estado filters,
**Then** the list filters by partial match on `code`/`name`/`abbreviation` and by `nature_type` / `mode_code` / `is_active`, with filter state held in URL search params. [FR23]

**Technical notes:** `MasterCrud` search/filter bar; `Select` + `ButtonGroup`; TanStack Router URL state. Supports FR23.

#### Story 1-5.03: Datos Generales + dynamic Configuración por Modo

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

#### Story 1-5.04: LookupField FK selectors

As a Global Payroll Administrator,
I want FK fields selected through a searchable lookup,
So that I pick concept groupings and related concepts reliably.

**Acceptance Criteria:**

**Given** the form,
**When** the user selects any `(FK)` field (`concept_groupings` and self-referencing `concepts`),
**Then** it is chosen via `LookupField` (`type: 'lookup'`) fed by the auto-exposed `Search` endpoint, showing `code`/`name`; self-references apply mode filters where noted (e.g. `interest_concept_id` filtered to Interest). [FR26]

**Technical notes:** `LookupField` per §4.9; never `select` for backend data. Supports FR26.

#### Story 1-5.05: Equivalencias Contables panel

As a Global Payroll Administrator,
I want a separate panel to configure accounting accounts and accrual equivalences,
So that concepts carry their accounting mappings.

**Acceptance Criteria:**

**Given** the form,
**When** the user opens "Equivalencias Contables",
**Then** the `ConceptosPrincipal` component (legacy-equivalent) renders as its own section/tab, loaded lazily. [FR25]

**Technical notes:** reuse legacy `ConceptosPrincipal`; if not reusable, build as a siesa-ui-kit MR. Supports FR25.

#### Story 1-5.06: Attachments component

As a Global Payroll Administrator,
I want to attach files to a concept via the dedicated attachments component,
So that supporting documents are managed correctly (not through a lookup).

**Acceptance Criteria:**

**Given** the form,
**When** the user manages `attachment_id`,
**Then** it uses the specialized attachments component (`FileUploader` / `FileUploaderGallery`), NOT `LookupField`. [FR26]

**Technical notes:** siesa-ui-kit attachments per §4.9. Supports FR26.

#### Story 1-5.07: Company-context header (`PanelCompany`)

As a company-context payroll user,
I want the per-company surface headed by a panel that shows my current company,
So that I always know which company's activation I am changing and never confuse it with a global edit.

**Acceptance Criteria:**

**Given** a user with `payroll.concepts.assign` operating in a company scope,
**When** they open the concept list / per-company assign surface,
**Then** a company-context header renders using the siesa-ui-kit **`PanelCompany`** component, showing the current company (`companyName`, `companyId`/NIT) and relevant context `fields` (`{ label, value, icon, isDocument? }`, e.g. centro de operación), split into its 5 sections. [FR28, FR22, PRD G2; UX §4.7]
**And** the panel is fed from the resolved company context (`MasterCrud` `activeByCompany`); the Global Payroll Administrator in "Global" scope does not require it.
**And** the component is used **as-is** — no custom company banner is composed.

**Technical notes:** `PanelCompany` (siesa-ui-kit), used as-is per UX §4.7 / Component Strategy §6.1. ⚠️ Not exported by the pinned `siesa-ui-kit@1.0.109` (catalog-documented only); the WDS/impl harness must verify or upgrade to a version that exports it before wiring — grounding wins. Supports FR28, FR22.

---

### Epic 1-6: Projection Sync & Events

Keep the `concepts_prj` projection in `payment-payroll` synchronized with the source `concepts` by publishing domain events on create/update. Health is measured by the absence of unprocessed events.

#### Acceptance Criteria (QA Validation)

- [ ] **AC-E1-6.1:** After a concept is created or updated, downstream payroll services reflect the change (the projected copy matches the source).
- [ ] **AC-E1-6.2:** No create/update of a concept leaves the projection permanently out of sync — there are no unprocessed synchronization events under normal operation.

**FRs covered:** FR27 (NFR9)

#### Story 1-6.01: Publish concept created/updated events

As a payroll platform engineer,
I want `payroll.concept.created` / `payroll.concept.updated` published on create/update,
So that downstream services are notified of concept changes.

**Acceptance Criteria:**

**Given** a successful concept create or update commit,
**When** the transaction completes,
**Then** the `payroll` service publishes `payroll.concept.created` (on create) or `payroll.concept.updated` (on update) as a fire-and-forget domain event on the message bus. [FR27]

**Technical notes:** `ConceptEventPublisher`; events published after successful commit; dot-lowercase event names. Supports FR27.

#### Story 1-6.02: concepts_prj synchronization & health

As a downstream consumer (payment-payroll),
I want the `concepts_prj` projection kept eventually consistent,
So that the liquidation engine reads a faithful copy of the concept catalog.

**Acceptance Criteria:**

**Given** published concept events,
**When** `payment-payroll` consumes them,
**Then** it updates `concepts_prj` per the `entidades-proyectadas.md` v1.5 contract and there are no unprocessed `payroll.concept.created` / `payroll.concept.updated` events under normal operation. [NFR9]

**Technical notes:** event consumer in `payment-payroll`; consumed projection is read-only. Supports NFR9.
