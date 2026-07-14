---
title: "Architecture: Payroll Concepts Master (Maestro de Conceptos de Nómina)"
project_name: Siesa-Agents
type: architecture
status: draft
created: "2026-07-13"
updated: "2026-07-13"
document_language: English
workflowMode: STRICT
mode: "Documentación base (autonomous)"
sources:
  - "PRD.md"
  - "conceptos-input-specs.md"
  - "company-standards/*.md"
stepsCompleted: [1, 2, 3, 4, 5, 6, 7]
---

# Architecture Decision Document — Payroll Concepts Master

> **Nature of this document:** Solution architecture for the single feature of the PRD, `Maestro de Conceptos de Nómina`. It is generated in **STRICT** mode: the technology stack and cross-cutting decisions are taken verbatim from the loaded SIESA company standards (`backend-standards.md`, `frontend-standards.md`, `architecture-patterns.md`, `database-conventions.md`, `technology-stack.md`, `mastercrud-use-reference.md`). No technology discovery or web search was performed for predefined technologies.
>
> **Language convention:** Prose is in English. C# identifiers, database tables/columns, enum values, RBAC permission codes, and UI labels are kept in Spanish verbatim, exactly as authored in the input specs.

## Context & Scope

The `Concepts` master is the foundational catalog of the ERP Nómina settlement engine. It is delivered as a **Global master with per-company overrides** on `Siesa.MaterPattern` (`MasterType.GLOBAL`). A single global administrator authors the ~90-field concept definition once for the whole tenant; each company independently toggles the single overridable field `IsActive`.

This architecture covers the six candidate epics from the PRD:

| Epic | Architectural home |
|---|---|
| E1 — Concept CRUD & Global Master Foundation | `Payroll.Domain/Concepts`, `Payroll.Infrastructure`, `ConceptsDefinition` |
| E2 — Business-Rule Validation Engine | `CreateConceptCommandHandler` / `UpdateConceptCommandHandler` + `FluentValidation` + DB constraints |
| E3 — Reference-Safe Editing | `ConceptReferenceGuardService` (watched-field guard over ~35 reference entities) |
| E4 — Per-Company Overrides | `ConceptsOverridesEntity` + `BaseMasterService<ConceptsEntity>` override resolution |
| E5 — Dynamic Form, List & Lookups | Frontend `MasterCrud` + `LookupField` + mode-aware dynamic form |
| E6 — Projection Sync & Events | `payroll.concept.created/updated` publication → `concepts_prj` in `payment-payroll` |

---

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (block implementation):**

- **AD-1** Persist the master through `Siesa.MaterPattern` as `MasterType.GLOBAL` with `OverridesTableName = "concepts_overrides"`; the service extends `BaseMasterService<ConceptsEntity>`.
- **AD-2** PostgreSQL 18+ as the single source of truth, EF Core 10 with automatic `snake_case` mapping, one database owned by the `payroll` microservice.
- **AD-3** `uuid v7` primary keys generated with `Guid.CreateVersion7()`.
- **AD-4** Optimistic concurrency via the `version` column mapped to PostgreSQL `xmin` — never assigned manually.
- **AD-5** All business rules enforced in the Create/Update command handlers (correct-by-construction) plus DB-level uniqueness constraints.
- **AD-6** Reference-safe editing: a watched-field guard validates active references across the ~35 configured reference entities before any critical-field change.
- **AD-7** Frontend on the mandatory corporate stack: **Vite + TanStack Router + siesa-ui-kit** — `MasterCrud` for the list/CRUD, `LookupField` for FK fields. **Next.js is prohibited in every form.**

**Important Decisions (shape architecture):**

- **AD-8** RBAC under the exact prefix `payroll.concepts.*` (never `nomina.concepts.*`), via the AccessManager standard.
- **AD-9** Event-driven projection sync (`payroll.concept.created` / `payroll.concept.updated`) to keep `concepts_prj` eventually consistent in `payment-payroll`.
- **AD-10** The `Search` endpoint is auto-exposed by MasterPattern via `Siesa.BusinessUtilities.LookupFieldQueryBuilder` — no manual `Search` implementation.
- **AD-11** Calculated field `is_base_mode_0 = (mode_code == TimeNotWorked (0))` computed in the handler, never exposed in the UI.

**Deferred Decisions (out of scope / post-MVP):**

- Hard delete (`payroll.concepts.delete` reserved; lifecycle is Activo/Inactivo only).
- Overriding any field other than `IsActive`.
- The liquidation calculation algorithms (this master only defines the concepts they consume).
- Authoring of referenced entities (`concept_groupings`, companies, users) — consumed via lookups/projections.

### Data Architecture

| Concern | Decision | Source |
|---|---|---|
| Database | PostgreSQL 18+ (mandatory), one DB per microservice (`payroll`) | technology-stack / database-conventions |
| ORM | Entity Framework Core 10, primary ORM; `SnakeCaseNamingConvention` applied last in `OnModelCreating` | database-conventions |
| Advanced queries | `linq2db` for the read-heavy company-filtered list resolution and reference-guard scans if EF SQL is inefficient; `LinqKit` for composable reference-scan predicates | backend-standards |
| Primary keys | `uuid v7` via `Guid.CreateVersion7()` (time-ordered, index-friendly) | input-specs / architecture-patterns |
| Timestamps | `DateTimeOffset` (never `DateTime`) → `TIMESTAMP WITH TIME ZONE` | backend-standards |
| Concurrency | `version` (`uint`) mapped to `xmin` as a concurrency token | input-specs / NFR3 |
| Data validation | `FluentValidation` on commands + DB unique indexes + business-rule guards in handlers | backend-standards |
| Migrations | EF Core 10 Migrations | technology-stack |

The full data model is detailed in [Data Architecture — Entities & Constraints](#data-architecture--entities--constraints) below.

### Authentication & Security

- **RBAC / AccessManager standard.** Permission set under `payroll.concepts.*`:

| Permission | Code | Gate |
|---|---|---|
| Consultar | `payroll.concepts.read` | List + detail |
| Crear | `payroll.concepts.create` | Create concept |
| Actualizar | `payroll.concepts.update` | Edit non-structural fields |
| Actualizar Global | `payroll.concepts.update_global` | Edit Standard (structural) fields |
| Cambiar Estado | `payroll.concepts.change_status` | Activate / inactivate |
| Asignar | `payroll.concepts.assign` | Manage per-company `concepts_overrides` |
| Eliminar | `payroll.concepts.delete` | **Reserved** — not wired |

- Authorization enforced with ASP.NET Core Authorization Policies (one policy per permission code); endpoints decorated with the matching policy.
- JWT bearer auth, HTTPS-only in production, secrets in env/secret store (per backend-standards). Audit fields (`created_by_user_id`, `updated_by_user_id`, `assigned_by_user_id`, `modified_by_user_id`) reference `users_prj`.

### API & Communication Patterns

- **.NET 10 + C# Minimal API**, Clean Architecture + DDD, one microservice (`payroll`).
- **Scalar** for API docs (NO Swagger).
- **Error format:** Problem Details (RFC 7807) via global exception middleware; validation errors returned as `400` with per-field messages; uniqueness/business-rule conflicts as `409`; reference-guard blocks as `409` (or `422`) with a specific reference message.
- **CQRS handlers** (`CreateConceptCommandHandler`, `UpdateConceptCommandHandler`, `ChangeConceptStatusCommandHandler`, `AssignConceptCommandHandler`).
- **`Search` endpoint auto-exposed** by MasterPattern (`LookupFieldQueryBuilder`) — consumed by `LookupField` from this and other masters.
- **Async events** (RabbitMQ / message bus per architecture-patterns): `payroll.concept.created` / `payroll.concept.updated` published on create/update.
- User-facing API messages in Spanish (frontend-standards §13).

### Frontend Architecture

- **Mandatory corporate stack:** Vite 7+ + TanStack Router 1+ + React 18+ + TypeScript (strict) + siesa-ui-kit + TailwindCSS v4. **Next.js prohibited** (no Next frameworks, starters, folder structure, or validation).
- **siesa-ui-kit FIRST** (frontend-standards §5.1): every component is sourced from siesa-ui-kit before any fallback.
- **`MasterCrud`** (the multi-company variant) drives the whole list + create/edit experience, consuming the MasterPattern backend contract (list/search/filter/create/update/change-status/assign).
- **`LookupField`** for all FK fields (`concept_groupings` + self-referencing `concepts`), fed by the auto-exposed `Search` endpoint.
- **Mode-aware dynamic form:** always-visible "Datos Generales" + dynamic "Configuración por Modo" that re-renders visible fields when `mode_code` / `nature_type` change.
- **"Equivalencias Contables"** panel via the `ConceptosPrincipal` component (legacy-equivalent, reused).
- **Attachments** (`attachment_id`) via siesa-ui-kit `FileUploader` / `FileUploaderGallery` — NOT `LookupField`.
- **State:** TanStack Query for server state; Zustand for local form/UI state per feature; URL search params (TanStack Router) for list filters.

### Infrastructure & Deployment

- Local dev without Docker (`dotnet run`, `vite dev`); Docker for production only.
- Database per microservice; the `payroll` service owns `concepts` / `concepts_overrides` and the projections it consumes.
- Package manager: `pnpm` for the new frontend (no existing lockfile).

### Decision Impact Analysis

**Implementation sequence:** AD-2/AD-3/AD-4 (data foundation) → AD-1 (MasterPattern wiring + `ConceptsDefinition`) → AD-5/AD-11 (validation + calculated field) → AD-6 (reference guard) → AD-8 (RBAC) → AD-7 (frontend MasterCrud + dynamic form) → AD-9/AD-10 (Search + projection events).

**Cross-component dependencies:** the `Search` endpoint (AD-10) must exist before `LookupField` (AD-7) works; `ConceptsDefinition` field map (AD-1) drives which fields are overridable and which require `update_global` (AD-8); the watched-field list (AD-6) must be kept in sync with the projected reference entities.

---

## Data Architecture — Entities & Constraints

### Primary entity — `ConceptsEntity` → table `concepts`

Table `concepts` holds ~90 Standard fields plus keys, audit and concurrency columns. PK `id` is `uuid v7`. Notable field groups:

- **Identity / general:** `code` (`string(10)`, UK), `name` (`string(250)`), `description` (`string(2000)?`), `abbreviation` (`string(250)?`), `mode_code` (`ConceptsModeCodeEnum`), `nature_type` (`ConceptsNatureTypeEnum`), `is_active` (`bool`, **the only overridable field**).
- **Mode-specific config** (~70 fields): booleans, `numeric` decimals, `smallint` averages, ~20 enums, and FK uuids grouped by mode (0, 3, 4, 5, 6, 7, 9, 10, 13, 14, 16, 19, 20, 51, 55, 60, 99).
- **Calculated:** `is_base_mode_0` (`bool`) = `(mode_code == 0)`, set in the handler; hidden in UI.
- **Concurrency / audit:** `version` (`xmin`), `created_at`/`created_by_user_id`, `updated_at?`/`updated_by_user_id?`.

Decimal fields use `numeric(9,6)` for percentages and `numeric(28,6)` for amounts, defaulting to 0 and constrained non-negative (AC-018): `base_mode_0_percentage`, `base_mode_1_percentage`, `unit_piecework_amount`, `interest_percentage`, `employer_paid_disability_percentage`, `company_complement_liquidation_percentage`, `generic_installment_percentage`, `exclude_installment_amount`, `fixed_installment_amount`.

> The complete ~90-field column map is authoritative in `conceptos-input-specs.md` (Entidad principal table) and is reproduced there field-by-field; it is not duplicated here to avoid divergence.

### Overrides entity — `ConceptsOverridesEntity` → table `concepts_overrides`

Composite PK `(concepts_id, company_id)`. Single overridable field `is_active` (`bool?`): `NULL` inherits the global base, non-null is the company override. Audit: `assigned_at`/`assigned_by_user_id`, `modified_at?`/`modified_by_user_id?`.

### Foreign keys

- **`concept_groupings`** (`ConceptGroupings`): `mode_3_concept_grouping_id`, `mode_3_time_not_worked_concept_grouping_id`, `mode_4_concept_grouping_id`, `mode_6_concept_grouping_id`, `mode_7_concept_grouping_id`, `mode_16_concept_grouping_id`, `proportional_concept_grouping_id`.
- **Self-references to `concepts`** (8 FKs): `interest_concept_id`, `dismissal_bonus_concept_id`, `vacation_compensation_concept_id`, `non_business_day_vacation_concept_id`, `vacation_additional_concept_id`, `employer_paid_disability_concept_id`, `employer_disability_days_concept_id`, `integral_salary_loan_concept_id`.
- **Projected FKs (no DB-level FK constraint, application-validated):** `created_by_user_id` / `updated_by_user_id` → `users_prj`; `concepts_overrides.company_id` → `companies_prj`; `assigned_by_user_id` / `modified_by_user_id` → `users_prj`.
- **`attachment_id`** — managed by the attachments component, not a lookup FK.

### Indexes & constraints

```sql
ALTER TABLE concepts ADD CONSTRAINT pk_concepts PRIMARY KEY (id);
CREATE UNIQUE INDEX uk_concepts_code ON concepts(code);

-- Single-instance modes (one concept per mode across the global catalog)
CREATE UNIQUE INDEX uk_concepts_unique_mode ON concepts(mode_code)
    WHERE mode_code IN (3, 4, 10, 13, 14, 15, 19, 20, 35, 50, 51, 55, 70, 71, 72, 73, 74, 75);

ALTER TABLE concepts_overrides
    ADD CONSTRAINT pk_concepts_overrides PRIMARY KEY (concepts_id, company_id);

CREATE INDEX ix_concepts_mode_3_concept_grouping_id ON concepts(mode_3_concept_grouping_id);
CREATE INDEX ix_concepts_mode_7_concept_grouping_id ON concepts(mode_7_concept_grouping_id);
CREATE INDEX ix_concepts_mode_16_concept_grouping_id ON concepts(mode_16_concept_grouping_id);
CREATE INDEX ix_concepts_interest_concept_id ON concepts(interest_concept_id);
CREATE INDEX ix_concepts_created_by_user_id ON concepts(created_by_user_id);
CREATE INDEX ix_concepts_overrides_company_id ON concepts_overrides(company_id);
```

`uk_concepts_unique_mode` is a **partial** unique index: single-instance modes are guaranteed one row DB-side; intra-mode uniqueness for modes 6/16/60 (by modality/product type) is enforced in the command handlers.

### Enum fidelity (exact numeric values — mandatory)

All ~20 enums preserve their exact numeric values in PostgreSQL (stored as `smallint`). Critical non-consecutive case:

- **`ConceptsTimeNotWorkedClassEnum`** — `Others = 0`, `HealthInsurerDisability = 2`. **Value 1 does not exist and must never be introduced.**

Other enums (values authoritative over labels): `ConceptsModeCodeEnum` (0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,16,19,20,30,35,50,51,55,60,70,71,72,73,74,75,99), `ConceptsNatureTypeEnum` (Earning=1, Deduction=2), `ConceptsHealthModalityEnum` (0,1), `ConceptsCalculationInterestEnum` (0,1,2), `ConceptsPensionModalityEnum` (0–7), `ConceptsAmortizationTimeNotWorkedEnum` (0,1), `ConceptsFlexCompProductTypeEnum` (0–5), `ConceptsFlexCompPaymentMethodEnum` (0,1,2), `ConceptsAccumulatedCoverageEnum` (0,1,2), `ConceptsTimeNotWorkedEnum` (0–3), `ConceptsAbsenteeismEnum` (0,1), `ConceptsConsolidatedValuationEnum` (0,1), `ConceptsAutoLiquidationConsolidatedValuedEnum` (0,1), `ConceptsEmployeeTypeLiquidationBaseEnum` (0,1), `ConceptsGeneralIllnessRecognizedRateEnum` (0,1), `ConceptsAdjustComplementInDisabilityEnum` (0–3), `ConceptsInstallmentTypeEnum` (0,1), `ConceptsFixedInstallmentEnum` (0,1), `ConceptsMaxCapEnum` (0,1,2), `ConceptsPeriodInstallmentEnum` (0,1), `ConceptsProportionalInstallmentEnum` (0–4), `ConceptsConsolidatedSafetyValuationEnum` (0,1).

### MER

```mermaid
erDiagram
    concepts {
        uuid id PK
        string_10 code UK
        string_250 name
        bool is_active "Overridable"
        smallint mode_code
        smallint nature_type
        bool is_base_mode_0 "calculated"
        uuid mode_3_concept_grouping_id FK
        uuid interest_concept_id FK "self-ref"
        uint version "xmin"
        uuid created_by_user_id FK
    }
    concepts_overrides {
        uuid concepts_id PK_FK
        uuid company_id PK_FK
        bool is_active "nullable = inherit base"
        uuid assigned_by_user_id FK
    }
    concept_groupings {
        uuid id PK
        string code
        string name
    }
    companies_prj {
        uuid id PK
        string code
        string name
    }
    users_prj {
        uuid id PK
        string username
        string full_name
    }
    concepts ||--o{ concepts_overrides : "has overrides"
    concepts_overrides }o--|| companies_prj : "company_id"
    concepts }o--|| concept_groupings : "mode groupings (7 FK)"
    concepts }o--o| concepts : "self-references (8 FK)"
    concepts }o--|| users_prj : "created_by_user_id"
    concepts_overrides }o--|| users_prj : "assigned_by_user_id"
```

### MasterPattern configuration — `ConceptsDefinition`

The master is registered with `MasterType.GLOBAL` and `OverridesTableName = "concepts_overrides"`. **Only `IsActive` is `IsOverridable = true`;** every other field (`Code`, `Name`, and the ~88 remaining) is Standard (`IsOverridable = false`) — its modification requires `payroll.concepts.update_global`. The full `MasterDefinition.DEFINITION` field list is specified verbatim in `conceptos-input-specs.md` (§ "Configuración en ConceptsDefinition"); the architecture adopts it unchanged.

```csharp
public static readonly MasterDefinition DEFINITION = new()
{
    Name = "Concepts",
    Type = MasterType.GLOBAL,
    OverridesTableName = "concepts_overrides",
    Fields =
    [
        new FieldDefinition { FieldName = "IsActive", IsOverridable = true },
        // Code, Name, Description, Abbreviation, ModeCode, NatureType, ...
        // all remaining ~88 fields: IsOverridable = false  (see input-specs for the full list)
    ]
};
```

---

## Backend Design

### Layering (Clean Architecture + DDD)

- **`Payroll.Domain/Concepts`** — `ConceptsEntity`, `ConceptsOverridesEntity`, the ~20 enums, domain services (`ConceptModeRulesService`, `ConceptBaseModeCalculator`), domain events.
- **`Payroll.Application/Concepts`** — Commands/Queries + handlers, `FluentValidation` validators, DTOs, repository interfaces, `IConceptReferenceGuard`.
- **`Payroll.Infrastructure`** — `PayrollDbContext`, EF configurations, repository impls, MasterPattern wiring (`ConceptsDefinition`, `BaseMasterService<ConceptsEntity>`), reference-guard implementation, event publisher.
- **`Payroll.API`** — Minimal API endpoints, authorization policies, Scalar, global exception middleware.

### Persistence via MasterPattern

`ConceptsService : BaseMasterService<ConceptsEntity>` inherits override resolution: reads for a company context resolve `is_active` as `override ?? base`. `BaseMasterService` + `ConceptsDefinition` also drive the auto-exposed **`Search`** endpoint through `Siesa.BusinessUtilities.LookupFieldQueryBuilder` (no manual implementation — AD-10).

### Command handlers & business rules (correct-by-construction)

`CreateConceptCommandHandler` / `UpdateConceptCommandHandler` run, in order: FluentValidation (shape + non-negative decimals AC-018) → business-rule guards → `is_base_mode_0` calculation → persist. Business rules:

| Rule | AC | Enforcement |
|---|---|---|
| Unique `code` | AC-002 | `uk_concepts_code` + pre-check |
| One concept per single-instance mode (3,4,10,13,14,15,19,20,35,50,51,55,70–75) | AC-003 | `uk_concepts_unique_mode` + pre-check |
| Earning-only modes (3,10,13,14,15,19,20,51,55,70–75 require `nature_type = Earning`) | AC-004 | handler guard |
| Deduction-only modes (6,16 require `nature_type = Deduction`) | AC-005 | handler guard |
| Mode 3 requires `mode_3_concept_grouping_id` | AC-006 | handler guard |
| Mode 60 intra-mode uniqueness by `flex_comp_product_type` | AC-007 | handler query |
| Mode 6 intra-mode uniqueness by `health_modality` | AC-008 | handler query |
| Mode 16 intra-mode uniqueness by `pension_modality` | AC-009 | handler query |
| Mode 7 proportional consistency (`is_proportional_grouping` ⇔ `proportional_concept_grouping_id`) | AC-017 | handler guard |
| `is_base_mode_0 = (mode_code == 0)` | AC-016 | `ConceptBaseModeCalculator`, hidden in UI |
| Non-negative decimals | AC-018 | FluentValidation |

`ChangeConceptStatusCommandHandler` toggles the global base `is_active`. `AssignConceptCommandHandler` writes/updates the `concepts_overrides` row (`is_active` true/false) for a company without touching others (AC-013/AC-014) and never mutates the base definition.

### Reference-safe editing (watched-field guard)

`ConceptReferenceGuardService` runs only when an `Update` touches a **watched critical field**: `mode_code`, `nature_type`, `time_not_worked_class`, `is_base_mode_0`, `is_activity`, `is_base_mode_5`, `health_modality`, `fixed_installment`, `period_installment`, `max_cap`, `mode_7_concept_grouping_id`, `installment_type`, `proportional_installment`, `pension_modality`, `flex_comp_product_type`, `flex_comp_payment_method`, `is_flex_comp_affects_installment`, `is_housing_savings` (AC-012). It scans the ~35 configured reference entities (e.g. `E77542_ParametrosNomina`, field `RowidCptoRgoNoct`) for active movements; if any is found it blocks with a specific reference error (AC-011). Non-critical edits (e.g. `name`) skip the guard entirely (AC-010).

```mermaid
flowchart TD
    A[Update concept request] --> B{Any watched critical<br/>field changed?}
    B -- No --> P[Apply update freely - AC-010]
    B -- Yes --> C[ConceptReferenceGuard:<br/>scan ~35 reference entities]
    C --> D{Active references found?}
    D -- Yes --> E[409 reference error<br/>e.g. E77542_ParametrosNomina.RowidCptoRgoNoct - AC-011]
    D -- No --> F[Run business-rule guards]
    F --> G[Compute is_base_mode_0]
    G --> H[Persist + bump version - xmin]
    H --> I[Publish payroll.concept.updated]
    P --> H
```

### Override resolution (per-company `IsActive`)

```mermaid
flowchart TD
    A[Company-context list request<br/>company C - AC-015] --> B[BaseMasterService resolve per concept]
    B --> C{Override row exists<br/>for concepts_id + C?}
    C -- No --> D[Use base concepts.is_active]
    C -- Yes --> E{override.is_active IS NULL?}
    E -- Yes --> D
    E -- No --> F[Use override.is_active]
    D --> G[Filter/flag row by resolved is_active]
    F --> G
    G --> H[Return list ordered by code asc,<br/>with override indicator]
```

---

## Frontend Design

### Stack & component strategy (siesa-ui-kit FIRST)

Vite + TanStack Router + React + TypeScript + siesa-ui-kit. Component reuse map (from the reachable `llms.txt` catalog):

| Need | siesa-ui-kit component |
|---|---|
| List + search + filter + create/edit shell (multi-company) | **`MasterCrud`** (multi-company variant, override indicator) |
| FK selection (`concept_groupings`, self `concepts`) | **`LookupField`** |
| Text / numeric / long text inputs | `Input`, `InputNumber`, `Textarea` |
| Nature select (Devengo/Deducción), mode select | `Select` / `ButtonGroup` (SelectBar) |
| Boolean flags | `Switch` / `Checkbox` |
| Mode/section grouping | `Tabs`, `Card` |
| Attachments (`attachment_id`) | `FileUploader` / `FileUploaderGallery` |
| Accounting equivalences | `ConceptosPrincipal` ("Equivalencias Contables") |

`MasterCrud` consumes the MasterPattern backend contract directly (list/search/create/update/change-status/assign + auto `Search` for lookups). See `mastercrud-use-reference.md` for the component contract.

### Mode-aware dynamic form

- **"Datos Generales"** (always visible): `code`, `name`, `abbreviation`, `nature_type` (SelectBar Devengo/Deducción), `mode_code` (Select), `description`.
- **"Configuración por Modo"**: fields shown per selected `mode_code` (0, 3, 5, 6, 7, 8, 9, 10, 13, 14, 16, 19, 20, 51, 55, 60, 99) and `nature_type`; visibility recomputed whenever either changes.
- **"Equivalencias Contables"**: `ConceptosPrincipal` panel.
- **Defaults on create:** `mode_code = TimeNotWorked (0)`, `nature_type = Earning (1)`, `is_active = true`. `is_base_mode_0` is never rendered.
- **List:** columns `code`, `name`, `nature_type`, `mode_code`, `abbreviation`, `is_active` (with override indicator), default sort `code` asc; free-text search on `code`/`name`/`abbreviation`; filters on `nature_type`, `mode_code`, `is_active`.

### Layering

Clean Architecture + DDD per feature: `domain/` (types, entities), `application/` (use-cases, hooks, Zustand store, TanStack Query keys), `infrastructure/` (api client, repository), `presentation/` (components, dynamic form). UI text in Spanish (frontend-standards §13).

---

## Integration & Projection

- **Events:** on create/update the `payroll` service publishes `payroll.concept.created` / `payroll.concept.updated` (async message bus). `payment-payroll` subscribes and keeps its **`concepts_prj`** projection eventually consistent (NFR9; contract in `entidades-proyectadas.md` v1.5). No unprocessed events is the health metric.
- **Consumed projections:** `users_prj` (audit FKs) and `companies_prj` (`concepts_overrides.company_id`) — projected from AccessManager; consumed here, never authored. No DB-level FK constraints on projected references — validated in the application layer before insert (database-conventions §1.7).

```mermaid
flowchart LR
    subgraph payroll["payroll service"]
        H[Create/Update handler] --> DB[(concepts / concepts_overrides)]
        H --> PUB[Publish payroll.concept.created/updated]
    end
    subgraph bus["Message bus"]
        E((events))
    end
    subgraph pay["payment-payroll service"]
        SUB[Event consumer] --> PRJ[(concepts_prj)]
    end
    PUB --> E --> SUB
    AM[AccessManager] -. UserCreated/CompanyUpdated .-> UPRJ[(users_prj / companies_prj)]
    UPRJ -. read .-> payroll
```

---

## Implementation Patterns & Consistency Rules

### Naming

- **DB:** `snake_case` tables/columns; PK `id`; business key `code`; FK `{context}{entity}_id`; audit `created_by_user_id` / `updated_by_user_id`; indexes `ix_{table}_{cols}`, unique `uk_{table}_{cols}`, PK `pk_{table}`. Enum-backed columns stored as `smallint` preserving exact numeric values.
- **C#:** PascalCase entities/properties (`ConceptsEntity`, `ModeCode`); `SnakeCaseNamingConvention.ApplySnakeCaseNaming()` applied last in `OnModelCreating`; no manual `[Column]`/`[Table]` attributes. Commands `{Verb}ConceptCommand`; handlers `{Verb}ConceptCommandHandler`; validators `{Verb}ConceptCommandValidator`; DTOs `ConceptResponseDto`.
- **API:** REST-ish resource paths; the auto `Search` endpoint follows MasterPattern conventions. RBAC codes literally `payroll.concepts.{read|create|update|update_global|change_status|assign|delete}`.
- **Events:** dot-lowercase `payroll.concept.created` / `payroll.concept.updated`.
- **Frontend:** components PascalCase, files kebab-case, `data-testid` kebab-case, functions/props camelCase, constants SCREAMING_SNAKE.

### Structure

- Backend follows the Services/Shared tree (architecture-patterns); tests in sibling `*.UnitTests` / `*.IntegrationTests` projects.
- Frontend follows Module/Domain/Feature with `routes/` for TanStack Router only and colocated `-components/` / `-hooks/` ignored by the router.

### Format

- **API responses:** direct DTO on success; Problem Details (RFC 7807) on error. `DateTimeOffset` serialized ISO-8601. Booleans `true/false`. JSON field naming per MasterPattern/serializer default.
- **Concurrency:** `version`/`xmin` compared on update → `409 Conflict` on mismatch.

### Communication & Process

- Events are fire-and-forget domain events published after successful commit.
- Loading/error UI via TanStack Query states; user messages in Spanish; error boundaries per feature (frontend-standards §11).
- Reference-guard failures and uniqueness/business-rule violations surface as specific, field-scoped Spanish messages.

### Enforcement — All AI agents MUST

- Persist through MasterPattern; never bypass `BaseMasterService` override resolution.
- Keep the watched-field list and the ~35 reference entities in sync with the guard.
- Preserve exact enum numeric values (especially `HealthInsurerDisability = 2`, no value 1).
- Use `payroll.concepts.*` (never `nomina.concepts.*`).
- Use Vite + TanStack Router + siesa-ui-kit; **never** introduce Next.js.
- Never render `is_base_mode_0`; always compute it server-side.

---

## Project Structure & Boundaries

### Backend (`payroll` microservice)

```
src/Services/Payroll/
├── Payroll.API/
│   ├── Program.cs
│   ├── Endpoints/
│   │   └── ConceptsEndpoints.cs          # create/update/change-status/assign/read (+ auto Search)
│   ├── Authorization/                     # payroll.concepts.* policies
│   └── Middleware/ExceptionHandlingMiddleware.cs
├── Payroll.Application/
│   └── Concepts/
│       ├── Commands/                      # Create/Update/ChangeStatus/AssignConceptCommand(+Handler)
│       ├── Queries/                       # list, detail, company-resolved list
│       ├── Validators/                    # FluentValidation (non-negative decimals, shape)
│       ├── DTOs/ConceptResponseDto.cs
│       └── Interfaces/                     # IConceptRepository, IConceptReferenceGuard
├── Payroll.Domain/
│   └── Concepts/
│       ├── Entities/ (ConceptsEntity, ConceptsOverridesEntity)
│       ├── Enums/                          # ~20 enums with exact values
│       ├── Services/                       # ConceptModeRulesService, ConceptBaseModeCalculator
│       └── Events/                         # ConceptCreated/ConceptUpdated
└── Payroll.Infrastructure/
    ├── Data/
    │   ├── PayrollDbContext.cs
    │   ├── Configurations/                 # ConceptsConfiguration, ConceptsOverridesConfiguration
    │   └── Migrations/
    ├── MasterPattern/ConceptsDefinition.cs # MasterType.GLOBAL + field map
    ├── Services/ConceptsService.cs         # : BaseMasterService<ConceptsEntity>
    ├── Guards/ConceptReferenceGuardService.cs
    └── Messaging/ConceptEventPublisher.cs
tests/
├── Payroll.UnitTests/                      # handlers, calculator, mode rules
└── Payroll.IntegrationTests/               # repo + Testcontainers PostgreSQL 18
```

### Frontend (Vite + TanStack Router + siesa-ui-kit)

```
src/
├── main.tsx
├── router.tsx
├── routeTree.gen.ts                        # generated (DO NOT EDIT)
├── routes/
│   ├── __root.tsx
│   └── _app/
│       └── payroll/
│           └── concepts.tsx                # /payroll/concepts (MasterCrud host)
├── modules/
│   └── payroll/
│       └── concepts/
│           └── master/
│               ├── domain/                 # concept.types.ts, enums, mode-field map
│               ├── application/            # use-cases, hooks, store, query keys
│               ├── infrastructure/         # concepts.api.ts, repository, LookupField adapters
│               └── presentation/
│                   ├── components/
│                   │   ├── ConceptsMasterCrud.tsx
│                   │   ├── ConceptGeneralSection.tsx     # Datos Generales
│                   │   ├── ConceptModeSection.tsx        # dynamic Configuración por Modo
│                   │   └── ConceptAccountingPanel.tsx    # ConceptosPrincipal wrapper
│                   └── pages/ConceptsPage.tsx
├── shared/{components,hooks,lib,types}/
└── vite.config.ts                          # TanStackRouterVite plugin first
```

### Boundaries

- **API boundary:** MasterPattern-generated `Search` + explicit command endpoints, all gated by `payroll.concepts.*` policies.
- **Data boundary:** `payroll` owns `concepts` / `concepts_overrides`; `concepts_prj` is owned by `payment-payroll`; projections are read-only copies.
- **Component boundary:** frontend talks only to the `payroll` API via the repository layer; `LookupField` uses the auto `Search` endpoint.
- **Requirements→structure mapping:** E1/E2→Application/Commands+Domain; E3→Infrastructure/Guards; E4→ConceptsService+overrides config; E5→frontend module; E6→Infrastructure/Messaging + `payment-payroll` consumer.

---

## Architecture Validation Results

### Coherence Validation ✅

- **Decision compatibility:** .NET 10 + EF Core 10 + PostgreSQL 18 + MasterPattern are one consistent, standard-mandated stack; `uuid v7` + `xmin` concurrency + `snake_case` mapping are mutually compatible. Frontend Vite + TanStack Router + siesa-ui-kit is internally consistent and Next.js-free.
- **Pattern consistency:** naming, event, and error patterns align with the chosen stack and the company standards.
- **Structure alignment:** the backend/ frontend trees follow architecture-patterns and frontend-standards; MasterPattern registration supports the Global+Overrides decision.

### Requirements Coverage Validation ✅

- **FR1–FR27:** covered (CRUD + lifecycle E1; validation E2; reference safety E3; overrides E4; form/list/lookups E5; events E6).
- **AC-001…AC-018:** each mapped to a DB constraint, handler guard, calculator, or override-resolution path (see Backend tables).
- **NFR1–NFR9:** MasterPattern GLOBAL (NFR1), entity mapping + composite PK (NFR2), `xmin` concurrency (NFR3), DB uniqueness incl. partial index (NFR4), referential integrity incl. projected FKs (NFR5), enum fidelity incl. `HealthInsurerDisability = 2` (NFR6), `payroll.concepts.*` RBAC + `update_global`/`assign` gating (NFR7/NFR8), projection sync (NFR9).

### Implementation Readiness Validation ✅

- Decisions documented with versions; patterns and structure concrete enough for consistent multi-agent implementation; the ~90-field map, enums, and `ConceptsDefinition` are single-sourced in `conceptos-input-specs.md` to avoid drift.

### Corporate-Standards Adherence Checklist ✅

- [x] Frontend: **Vite** present, **TanStack Router** present, **siesa-ui-kit** present (MasterCrud + LookupField + FileUploader + ConceptosPrincipal).
- [x] **No Next.js** anywhere (no framework, starter, folder structure, or validation).
- [x] Backend: .NET 10 Minimal API, EF Core 10, PostgreSQL 18+, Scalar (no Swagger), FluentValidation, xUnit.
- [x] Persistence via `Siesa.MaterPattern` `MasterType.GLOBAL`, `BaseMasterService<ConceptsEntity>`.
- [x] `uuid v7` PKs, `DateTimeOffset` timestamps, `xmin` optimistic concurrency, `snake_case` DB naming.
- [x] RBAC prefix `payroll.concepts.*` (not `nomina.concepts.*`).
- [x] Enum numeric fidelity (`ConceptsTimeNotWorkedClassEnum` = {0, 2}).
- [x] `Search` endpoint auto-exposed via `LookupFieldQueryBuilder` (not hand-written).
- [x] Diagrams provided: MER, override resolution, reference guard, integration.

### Gap Analysis

- **Assumption gaps (non-blocking):** the exact enumeration of the ~35 reference entities and the `concepts_prj` projection contract live outside this repo (`entidades-proyectadas.md` v1.5); the guard config and event consumer must be wired to that authoritative list at implementation time.
- **Nice-to-have:** caching of the company-resolved list and `AsNoTracking()` reads for the list query.

### Readiness Assessment

**Overall status:** READY FOR IMPLEMENTATION. **Confidence:** High — the stack is standard-mandated and the data/validation model is fully specified in the inputs.

**First implementation priority:** scaffold `Payroll.Domain/Concepts` (entities + enums) and `PayrollDbContext` with the `concepts` / `concepts_overrides` EF configurations and initial migration; then register `ConceptsDefinition` (`MasterType.GLOBAL`) and `ConceptsService : BaseMasterService<ConceptsEntity>`.
