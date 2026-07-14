---
type: wds-persona
status: bridged-from-planning
source: siesa-planning-bridge
persona_name: "Andrés el Administrador de Nómina"
archetype: "Global Payroll Administrator"
awareness_stage: "Most Aware"
rbac: ["payroll.concepts.read", "payroll.concepts.create", "payroll.concepts.update", "payroll.concepts.update_global", "payroll.concepts.change_status"]
source_files:
  - _bmad-output/planning-artifacts/product-brief-maestro-conceptos.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
---

# Andrés el Administrador de Nómina

**Archetype:** Global Payroll Administrator (primary) · **Awareness stage:** Most Aware ⚠️ [Assumption — internal ERP power user; confirm]

## Context

Andrés operates at tenant scope with no single-company filter. He authors and maintains the canonical concept catalog for the entire tenant — the ~90-field, ~28-mode definitions that every payroll settlement resolves against. He is the only role permitted to change structural (Standard) fields, gated by `payroll.concepts.update_global`.

## Goals (positive driving forces)

- Author one correct, complete, consistent global catalog — authored once for the whole tenant.
- Be guided through mode-specific configuration so only the fields relevant to the selected `mode_code` / `nature_type` appear ("Configuración por Modo" over an exhaustive form).
- Have confidence that his edits are safe against active payroll references and protected by governance.

## Frustrations & fears (negative driving forces)

- Silently corrupting in-flight payroll by editing a critical field (e.g. `mode_code`) on a referenced concept.
- Invalid combinations slipping through: wrong nature for a mode, missing mode-3 mandatory grouping, a duplicate single-instance mode, a duplicate `code`, or a negative decimal.
- Being overwhelmed by a single form exposing all ~90 fields at once.

## What the design must do for him

- Progressive disclosure: stable "Datos Generales" + dynamic "Configuración por Modo"; recompute visible fields on every `mode_code` / `nature_type` change; never render `is_base_mode_0`.
- Nature-lock at the point of input for earning-only / deduction-only modes (prevents AC-004/AC-005).
- Reference-safety made visible: `Info` banner + locked critical fields with explanation before/during editing, not a silent save failure.
- Field-scoped Spanish validation messages surfaced inline (e.g. "Ya existe un concepto con este código.").

## Success

A correct, complete, consistent catalog authored once — with zero critical-field edits succeeding on referenced concepts and 100% of AC-001…AC-018 passing.

[Source: ux-design-specification.md §1.2, §4.3–§4.6; product-brief-maestro-conceptos.md §Who This Serves]
