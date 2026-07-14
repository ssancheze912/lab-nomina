## Overview

This document provides the complete epic and story breakdown for the **Maestro de Conceptos de Nómina** feature, decomposing the requirements from the PRD, the UX Design Specification, and the Architecture Decision Document into implementable stories.

The feature delivers `Concepts` as a **Global master with per-company overrides** on `Siesa.MaterPattern` (`MasterType.GLOBAL`). A single global administrator authors the ~90-field concept definition once for the whole tenant; each company independently toggles the single overridable field `IsActive`. All business rules are enforced correct-by-construction in the Create/Update command handlers, structural edits are guarded against active payroll references, and create/update operations publish events that keep the `concepts_prj` projection synchronized.

Epic and story IDs follow the centralized convention in `@_siesa-agents/resources/conventions/epic-story-naming-convention.md`. The feature number is `1` (no Jira number assigned; Jira marker `PENDING:maestro-conceptos`). Epics are `1-{E}`, stories are `1-{E}.{HH}`.

> **Language convention:** Prose is in English. C# identifiers, database tables/columns, enum values, RBAC permission codes, and UI labels are kept in Spanish/verbatim exactly as authored in the input specs.
