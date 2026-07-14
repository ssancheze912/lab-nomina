# Automation Summary — Story 1-5.05 (Equivalencias Contables panel, lazy)

Modo: **BMad-Integrated** (expansión de cobertura post-implementación sobre el prototipo `design-artifacts/_kit-playground`, Playwright E2E `:3010`).

## Resultado de la corrida

`npx playwright test conceptos-equivalencias` → **7/7 passed (GREEN)**
- 3 ATDD preexistentes: `tests/e2e/conceptos-equivalencias.spec.ts` (1.05-E2E-01, 1.05-E2E-02, 1.05-CT-03)
- 4 edge cases nuevos: `tests/e2e/conceptos-equivalencias.edge.spec.ts` (1.05-E2E-04..07)

## Tests nuevos por nivel

| Nivel | Cantidad | IDs |
|-------|----------|-----|
| E2E   | 4        | 1.05-E2E-04 .. 1.05-E2E-07 |
| API / Component / Unit | 0 | — (el prototipo solo tiene runner E2E; Vitest no está instalado y la historia prohíbe un 2.º framework) |

### Detalle de edge cases añadidos (todos P1/P2)
- **1.05-E2E-04** (P1): el `Select` de causación (value-based) persiste al cambiar de sección y volver. Complementa 1.05-CT-03 (que solo cubre el `Input` de cuenta, event-based): el valor viaja por `onChange(value)` → `api.set(...)` y sobrevive al desmontaje/remontaje del panel lazy (`0101` → `0510`).
- **1.05-E2E-05** (P1): editar filas/columnas distintas es INDEPENDIENTE — `update(key, field, value)` mapea por `key` con spread inmutable, así reescribir la cuenta débito de `causacion` y la cuenta crédito de `provision` no contamina las celdas vecinas (sin bleed entre filas ni columnas).
- **1.05-E2E-06** (P2): montaje ON-DEMAND real — al salir de la sección el panel se DESMONTA del DOM (`toHaveCount(0)`, gobernado por `equivOpen`), no solo se oculta; al volver re-monta con sus filas. Refuerza AC2 más allá del "no está antes del primer open" del ATDD.
- **1.05-E2E-07** (P2): la semilla mock (`getAccountingEquivalences()`, 3 filas) hidrata los controles del kit en el primer open — cuentas débito/crédito en los `Input` y la causación en el `Select` — probando el round-trip por defecto (sin edición) hacia controles event-based y value-based.

## Tests marcados como `test.fixme()`

Ninguno. Todos los edge cases quedaron en GREEN a la primera (0 iteraciones de auto-healing necesarias).

## Notas
- Contrato de hooks (AC7) usado tal cual: `concepto-equivalencias-tab` (trigger), `concepto-equivalencias-panel` (raíz lazy), `equiv-row-{key}` / `equiv-account-{key}` / `equiv-credit-{key}` / `equiv-accrual-{key}`.
- Interacción con el `Select` del kit: trigger = `<button>` dentro del wrapper; menú en portal con `role="option"`; el valor elegido se refleja como texto en el wrapper (`toContainText`).
- Navegación entre secciones vía menú izquierdo (`getByText('Identificación', { exact: true })`); el ítem "Equivalencias Contables" y el tab comparten texto, por eso se navega/activa por `data-testid`.
- Tests read-only sobre el estado del formulario (escriben en el panel pero NO guardan/crean conceptos); contexto nuevo por test rehidrata la semilla (equivale a reset). Sin `sleep`, solo auto-wait.
- Sin cambios en código de producción; solo se añadió el archivo de tests edge.
- El punto de entrada oficial del workflow (`workflow.xml`/`workflow.yaml` de testarch-automate) no está presente en el repo (solo `_bmad/bmm/config.yaml` y `.../testarch/framework/`); se ejecutó autónomamente en modo BMad-Integrated según las reglas del sub-agente.

## Archivos
- Nuevo: `design-artifacts/_kit-playground/tests/e2e/conceptos-equivalencias.edge.spec.ts`
- Sin modificar: `design-artifacts/_kit-playground/tests/e2e/conceptos-equivalencias.spec.ts` (ATDD intacto)
