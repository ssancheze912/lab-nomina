<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-6.02: concepts_prj synchronization & health

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-6: Projection Sync & Events
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a downstream consumer (payment-payroll),
I want the `concepts_prj` projection kept eventually consistent,
So that the liquidation engine reads a faithful copy of the concept catalog.

**Acceptance Criteria:**

**Given** published concept events,
**When** `payment-payroll` consumes them,
**Then** it updates `concepts_prj` per the `entidades-proyectadas.md` v1.5 contract and there are no unprocessed `payroll.concept.created` / `payroll.concept.updated` events under normal operation. [NFR9]

**Technical notes:** event consumer in `payment-payroll`; consumed projection is read-only. Supports NFR9.
