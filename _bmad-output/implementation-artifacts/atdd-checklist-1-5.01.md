# ATDD Checklist — Story 1-5.01: MasterCrud list + override indicator

- **Modo:** ATDD (tests RED antes de implementar — ciclo red→green→refactor)
- **Generado:** 2026-07-14
- **Historia:** `_bmad-output/implementation-artifacts/1-5.01-mastercrud-list-view-override-indicator.md`
- **Épica:** 1 — Maestro de Conceptos de Nómina
- **Target:** `design-artifacts/_kit-playground` (Vite + React + siesa-ui-kit)
- **Runner:** Playwright E2E (`playwright.config.ts`, baseURL `http://localhost:3010`)
- **Spec generada:** `design-artifacts/_kit-playground/tests/e2e/conceptos-list.spec.ts`

## Estado esperado: RED

Todos los tests deben FALLAR hasta que dev-story implemente la historia. Gaps que
los hacen fallar hoy (test-design §5): falta columna **Abreviatura**, falta
**override indicator**, lista aún no migrada a siesa-ui-kit (`Table`/`MasterCrud`),
faltan los `data-testid`.

## Escenarios cubiertos (test-design §3, story 1-5.01)

| ID | Escenario | Nivel | Prio | AC | Estado |
|----|-----------|-------|------|-----|--------|
| 1.01-E2E-01 | Muestra exactamente 6 columnas en orden (Código, Nombre, Naturaleza, Modo, Abreviatura, Estado) | E2E | P0 | AC1 | RED |
| 1.01-E2E-02 | Filas ordenadas por `code` ascendente por defecto | E2E | P1 | AC2 | RED |
| 1.01-E2E-03 | "Override de empresa" solo en filas overrideadas y solo con empresa seleccionada (concepto 14 / empresa 003); Global no muestra nada | E2E | P1 | AC3 | RED |
| 1.01-E2E-04 | Naturaleza y Estado como badges correctos; ids 10 y 14 Inactivos; Deducción en id 14 | E2E | P1 | AC4 | RED |
| 1.01-CT-05 | `allowDelete:false` ⇒ sin acción de eliminar (implementado como E2E: no se añade 2º framework) | E2E | P2 | AC5 | RED |

> AC6 (siesa-ui-kit) y AC7 (test hooks) se validan transversalmente: los tests
> asumen `role="columnheader"`/`role="cell"` (Table del kit) y los `data-testid`
> del contrato de abajo.

## Contrato de test hooks (AC7 / Task 5) que dev-story DEBE exponer

- [ ] `data-testid="concepto-row-{id}"` en cada fila de la tabla.
- [ ] `data-testid="override-badge-{id}"` en la celda del badge de override (solo cuando existe override).
- [ ] `data-testid="concepto-company-selector"` en el trigger del selector multicompañía de MasterCrud.
- [ ] Opciones de empresa accesibles como `role="option"` con el nombre de la compañía.
- [ ] Buscador accesible como `role="searchbox"` o con placeholder que contenga "buscar".
- [ ] Tabla con semántica del kit: encabezados `role="columnheader"`, celdas `role="cell"`.

## Datos de referencia (seed determinista)

- Orden por `code` asc ⇒ ids 1-10 en página 1, 11-17 en página 2.
- Override: SOLO concepto **14** (`0640` Libranza) para empresas **003/004/005**.
- Inactivos: **id 10** (`0510` Indemnización, Devengo) e **id 14** (`0640` Libranza, Deducción).
- Sin red que interceptar: mock in-memory (`concepto.api.ts`, delay ~300ms) ⇒ se
  usa auto-wait de `expect(...).toBeVisible()`, sin sleeps. La lista es read-only,
  por lo que se navega fresco en cada test (equivale a `resetConceptoDb()`).

## Próximo paso

1. dev-story implementa AC1-AC7 hasta poner los 5 tests en GREEN.
2. `testarch-automate` amplía cobertura post-implementación si aplica.
