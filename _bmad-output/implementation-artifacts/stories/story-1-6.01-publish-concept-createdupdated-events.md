<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-6.01: Publish concept created/updated events

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-6: Projection Sync & Events
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a payroll platform engineer,
I want `payroll.concept.created` / `payroll.concept.updated` published on create/update,
So that downstream services are notified of concept changes.

**Acceptance Criteria:**

**Given** a successful concept create or update commit,
**When** the transaction completes,
**Then** the `payroll` service publishes `payroll.concept.created` (on create) or `payroll.concept.updated` (on update) as a fire-and-forget domain event on the message bus. [FR27]

**Technical notes:** `ConceptEventPublisher`; events published after successful commit; dot-lowercase event names. Supports FR27.
