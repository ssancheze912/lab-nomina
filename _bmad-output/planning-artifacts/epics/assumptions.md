## Assumptions

- Feature number `NNN = 1` (no Jira number; default 1). Jira marker `PENDING:maestro-conceptos`.
- The single feature's epic list was taken as confirmed (per task) and matches the six candidate epics in the PRD, endorsed by the architecture.
- `concepts_prj`, `companies_prj`, and `users_prj` projections already exist (`entidades-proyectadas.md` v1.5); this feature consumes them and publishes sync events but does not author them.
- The ~35 reference entities and the exact `concepts_prj` contract live outside this repo; the guard config and event consumer are wired to that authoritative list at implementation time.
- `ConceptosPrincipal` (Equivalencias Contables) is reusable per the PRD; if not, it is built as a siesa-ui-kit MR.
- RBAC (Story 1-1.06) is placed in Epic 1-1 as a cross-cutting foundation gating every endpoint, rather than in a separate epic.
