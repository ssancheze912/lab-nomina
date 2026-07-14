<!-- FEATURE_CODE_JIRA=PENDING:maestro-conceptos -->

# Story 1-5.06: Attachments component

> **Feature:** Maestro de Conceptos de Nómina (feat-1) · **Épica:** Epic 1-5: Dynamic Form, List & Lookups (siesa-ui-kit)
> Fuente: `planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`

As a Global Payroll Administrator,
I want to attach files to a concept via the dedicated attachments component,
So that supporting documents are managed correctly (not through a lookup).

**Acceptance Criteria:**

**Given** the form,
**When** the user manages `attachment_id`,
**Then** it uses the specialized attachments component (`FileUploader` / `FileUploaderGallery`), NOT `LookupField`. [FR26]

**Technical notes:** siesa-ui-kit attachments per §4.9. Supports FR26.
