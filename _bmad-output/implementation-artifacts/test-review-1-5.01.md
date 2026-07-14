# Test Review — Story 1-5.01: MasterCrud list view + override indicator

- **Fecha:** 2026-07-14
- **Alcance:** tests E2E de la historia 1-5.01 únicamente
  - `design-artifacts/_kit-playground/tests/e2e/conceptos-list.spec.ts` (ATDD, 5 tests: 1.01-E2E-01..04, 1.01-CT-05)
  - `design-artifacts/_kit-playground/tests/e2e/conceptos-list.edge.spec.ts` (Automate, 6 tests: 1.01-E2E-06..11)
- **Total:** 11 tests Playwright E2E
- **Ejecución:** `npx playwright test conceptos-list` → **11 passed (28.7s)**, máx ~6.0s/test

## Veredicto: PASS

Suite completa en verde, sin anti-patrones bloqueantes, cobertura fuerte de los AC. Solo observaciones menores; ninguna auto-corrección aplicada (ver §5).

---

## 1. Anti-patrones

| Chequeo | Resultado |
|---|---|
| Esperas fijas (`waitForTimeout`/`sleep`) | OK — ninguna. Todo con auto-wait `expect(...).toBeVisible()`/`toHaveCount()` |
| Locators frágiles | OK — usa el contrato de `data-testid` (`concepto-row-{id}`, `override-badge-{id}`, `concepto-company-selector`, `concepto-search`) + roles semánticos (`columnheader`, `cell`, `option`). Verificado contra la implementación en `ConceptosPage.tsx`: coinciden 1:1 |
| Aserciones débiles | OK en general. `getByText(/eliminar/i).toHaveCount(0)` (CT-05) es amplio pero correcto para un test negativo |
| Tests acoplados | OK — cada test es independiente: propio `goto` + `search`; sin dependencia de orden ni de estado compartido entre tests |
| Tamaño de archivo (<300 líneas) | OK — 137 y 100 líneas |
| Performance (<90s/test) | OK — máx 6.0s (mock in-memory ~300ms, sin red) |
| Estructura Given-When-Then | OK — comentada explícitamente en cada test |

## 2. Cobertura de Acceptance Criteria

| AC | Cubierto por | Estado |
|---|---|---|
| AC1 — 6 columnas en orden (incl. Abreviatura) | E2E-01 (headers) + E2E-11 (valores de Abreviatura) | Cubierto |
| AC2 — Orden por `code` asc | E2E-02 (ancla `0101` + orden monótono) | Cubierto |
| AC3 — Indicador override (presente/ausente, gated por empresa) | E2E-03 (Global ausente → empresa 003 presente → heredado ausente) + E2E-06 (empresa 001 sin override) + E2E-07 (transición a Global lo oculta) | Cubierto — el más sólido |
| AC4 — Badges Naturaleza/Estado (ids 10 y 14 inactivos) | E2E-04 | Cubierto |
| AC5 — Sin acción de eliminar (`allowDelete:false`) | CT-05 | Cubierto |
| AC6 — Construido con siesa-ui-kit | (no verificable por E2E) | Ver observación 3.2 |
| AC7 — Test hooks `data-testid` | Implícito: los 11 tests dependen de los hooks | Cubierto |

Cobertura extra útil más allá de los AC: búsqueda sin resultados (E2E-08), búsqueda por nombre (E2E-09), navegación fila→editor (E2E-10).

## 3. Aislamiento y observaciones menores (WARNINGS)

1. **`resetConceptoDb()` no se usa en `beforeEach`** (lo pedían Task 5 y Dev Notes). Analizado: en un E2E de navegador, `resetConceptoDb()` mutaría el estado del módulo en el **proceso Node** del runner, no en la app que corre en el dev server/navegador → sería un **no-op engañoso**. Como los tests son de solo lectura y cada uno hace `page.goto` fresco, el aislamiento real es adecuado. **No se auto-corrige a propósito** (añadir código muerto sería peor). Recomendación si en el futuro se agregan tests que mutan datos: resetear vía `page.reload()` o un hook expuesto por la app, no vía import de Node.

2. **Acoplamiento a `TOTAL = 128` (magic number)** — E2E-08 asserta `"Mostrando 0 de 128"`; el 128 está hardcodeado en `ConceptosPage.tsx` (no derivado de datos). Frágil si cambia el mockup, pero consistente con el prototipo actual. Bajo riesgo.

3. **AC6 (siesa-ui-kit) no verificable por E2E** — la implementación se desvió a `<table>` semántica + kit `Badge` (documentado en Completion Notes: el kit `Table`/`MasterCrud` no permite fijar `data-testid` en `<tr>`, requisito de AC7). Es una verificación estructural que corresponde a code-review, no a E2E. Correcto que no se intente forzar en los tests.

4. **Atomicidad** — E2E-03 y E2E-04 agrupan varias aserciones (3 filas / 3 estados). Cohesionadas bajo una única narrativa de AC y con aserción principal clara; aceptable dado el coste de un escenario E2E. No es un defecto.

## 4. Issues por severidad

- **Críticos:** 0
- **Warnings:** 4 (todas menores, detalladas en §3) — ninguna bloquea el PASS.

## 5. Auto-correcciones aplicadas

Ninguna. El único ítem candidato (`resetConceptoDb()` en `beforeEach`) se descartó justificadamente por ser un no-op en contexto E2E de navegador (§3.1). El resto de observaciones son de bajo riesgo o corresponden a code-review, no a corrección de tests.
