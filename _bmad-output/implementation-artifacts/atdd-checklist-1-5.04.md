# ATDD Checklist — Story 1-5.04: LookupField FK selectors

- **Workflow:** testarch-atdd (TEA) · modo RED-first
- **Generado:** 2026-07-14
- **Historia:** `_bmad-output/implementation-artifacts/1-5.04-lookupfield-fk-selectors.md`
- **Épica:** 1 — Maestro de Conceptos de Nómina
- **Target:** `design-artifacts/_kit-playground` (Vite + React 19 + TS + siesa-ui-kit + TanStack Router)
- **Runner:** Playwright (`:3010`, `npm run dev:standalone`) — Vitest NO instalado (prohibido 2º framework)
- **Spec generado:** `design-artifacts/_kit-playground/tests/e2e/conceptos-lookup-fk.spec.ts`

## Estado: RED (deben fallar hasta dev-story)

Motivos de RED:
1. No existe el hook `data-testid="concepto-lookup-{key}"` (AC9 / Task 4) ⇒ todos los escenarios fallan al abrir el control.
2. Las self-referencias no aplican filtro de modo: hoy el lookup ofrece los 4 conceptos ⇒ las aserciones de exclusión (0620 fuera en Interés, 0410 fuera en Vacaciones) fallan.
3. La regla "nunca `select` para backend" no está fijada contra regresión.

## Escenarios (Given-When-Then) y cobertura AC

| ID | Nivel | Prio | AC cubiertos | Estado |
|----|-------|------|--------------|--------|
| 1.04-E2E-01 | E2E | P0 | AC1, AC2, AC4, AC9 | RED |
| 1.04-E2E-02 (≈CT-02) | E2E | P1 | AC1, AC2, AC8 | RED |
| 1.04-E2E-03 | E2E | P1 | AC5 (filtro Interés) | RED |
| 1.04-E2E-04 | E2E | P1 | AC5 (filtro Vacaciones) | RED |
| 1.04-E2E-05 (≈CT-04) | E2E | P2 | AC3 (server-driven), AC5 (resultado vacío) | RED |

## Contrato de test-hooks (dev-story DEBE cumplir)

| testid / selector | Nodo | Origen |
|---|---|---|
| `data-testid="concepto-field-{key}"` | wrapper del campo | ya existe (1-5.03) |
| `data-testid="concepto-lookup-{key}"` | **wrapper delgado del `LookupField`** | NUEVO — Task 4 / AC9 |
| `data-testid="concepto-mode-select"` | Select de modo | ya existe (1-5.03) |
| `data-testid="concepto-editor"` | contenedor editor | ya existe (1-5.03) |

Clases BEM públicas del kit `LookupField` usadas por el spec (el kit NO emite testid/roles; dropdown en FloatingPortal, 1 abierto a la vez):
`.lookup-field__trigger`, `.lookup-field__search`, `.lookup-field__dropdown`, `.lookup-field__option`, `.lookup-field__selected-text`, `.lookup-field__empty`.

## Diferidos (sin Vitest; comportamiento cubierto a nivel E2E)

- Unit `lookupFetcher`: shape `{data,page,pageSize}` (no `total`), `Id` PascalCase, paginación por `page`/`pageSize`, predicado de igualdad genérico por `{mode}` (AC3, AC6). — El filtrado por modo y la búsqueda por substring quedan verificados observablemente en 1.04-E2E-03/04/05.
- Unit/CT guard de mapeo `renderField(kind:'fk') → LookupField` para todos los `MODE_SPECS` (AC1). — Cubierto por muestra representativa en 1.04-E2E-02.
- AC7 (`disabled` bajo reference-lock) ya está protegido por 1.03-E2E-09; no se re-testea aquí para no duplicar.

## Notas de aislamiento

- Tests read-only (lectura en tiempo de formulario) — no crean/mutan conceptos ⇒ navegación fresca por test aísla; no requiere `resetConceptoDb()`.
- Mock determinista (~120ms) ⇒ auto-wait (`expect(...).toBeVisible()`), sin `sleep`.
