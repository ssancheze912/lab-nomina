# ATDD Checklist — Story 1-5.02: Search & filters + URL search params

- **Modo:** ATDD (tests RED antes de implementar — ciclo red→green→refactor)
- **Generado:** 2026-07-14
- **Historia:** `_bmad-output/implementation-artifacts/1-5.02-search-and-filters.md`
- **Épica:** 1 — Maestro de Conceptos de Nómina
- **Target:** `design-artifacts/_kit-playground` (Vite + React 19 + TS + siesa-ui-kit + TanStack Router)
- **Runner:** Playwright E2E (`playwright.config.ts`, `testDir: ./tests/e2e`, baseURL `http://localhost:3010`)
- **Spec generada:** `design-artifacts/_kit-playground/tests/e2e/conceptos-search-filters.spec.ts`

## Estado esperado: RED

Todos los tests deben FALLAR hasta que dev-story implemente la historia. Gaps que
los hacen fallar hoy (test-design §5, story Dev Notes):
- No existen los controles de filtro **Naturaleza / Modo / Estado** (AC2–AC4, AC8).
- La búsqueda vive en `useState('')` — **no** se persiste en URL search params (AC6).
- `useConceptos` **no** reenvía `filters` al servicio → el filtrado no ocurre aún (Task 4).
- La ruta `/conceptos` no define `validateSearch` (esquema de params, AC6).

> La capa mock (`concepto.api.ts#getAll`) YA aplica `search` + `filters.natureType /
> modeCode / isActive`; NO reimplementar filtrado ahí. El delta real es UI + estado en URL.

## Escenarios cubiertos (test-design §3 → 1.02-*)

| ID | Escenario | Nivel | Prio | AC | Estado |
|----|-----------|-------|------|-----|--------|
| 1.02-E2E-01 | Buscar "0101" filtra a "Salario básico" y escribe `q` en la URL | E2E | P0 | AC1, AC6 | RED |
| 1.02-E2E-02 | Match parcial case-insensitive por nombre ("vacac") y abreviatura ("SAL") | E2E | P1 | AC1 | RED |
| 1.02-E2E-03 | Filtro Naturaleza = Deducción muestra las 5 deducciones + `nature=Deduccion` + footer "Mostrando 5" | E2E | P1 | AC2, AC5, AC6 | RED |
| 1.02-E2E-04 | Filtro Modo (restaurado desde `?mode=1`) y filtro Estado=Inactivo acotan la lista | E2E | P1 | AC3, AC4, AC6 | RED |
| 1.02-E2E-05 | Round-trip URL: combinar Naturaleza+Estado (AND ⇒ id 14), recargar, restaurar; "Todas" elimina el param | E2E | P1 | AC5, AC6 | RED |
| 1.02-CT-06 | Búsqueda sin resultados muestra la lista vacía ("Mostrando 0") — implementado como E2E (sin 2º framework) | E2E | P2 | AC1, AC5 | RED* |

> *1.02-CT-06 podría entrar en verde antes si el estado vacío ya se renderiza; se
> mantiene como regresión (test-design §1 admite que parte de la suite entra verde).

## Contrato de test hooks (AC8) que dev-story DEBE exponer

- [ ] `data-testid="concepto-filter-nature"` — segmented control; opciones como `<button>` con nombre accesible **Todas / Devengo / Deducción**.
- [ ] `data-testid="concepto-filter-mode"` — kit `Select`; opciones `[{value:'',label:'Todos los modos'}, ...MODES]`, `onChange(value)` value-based.
- [ ] `data-testid="concepto-filter-status"` — segmented control; opciones como `<button>` con nombre accesible **Todos / Activo / Inactivo**.
- [ ] `data-testid="concepto-search"` (ya existe) — buscador libre; se conserva.
- [ ] `data-testid="concepto-row-{id}"` (ya existe) — filas; se conservan.
- [ ] Footer "Mostrando N de …" refleja el resultado combinado.

## Contrato de URL search params (AC6, ruta `/conceptos`)

`?q=<texto>&nature=Devengo|Deduccion&mode=<number>&status=active|inactive`

- [ ] `validateSearch` tipa/coacciona: `q?: string`, `nature?: 'Devengo'|'Deduccion'`, `mode?: number`, `status?: 'active'|'inactive'`; valores inválidos → `undefined`.
- [ ] Cambiar un control actualiza la URL; recargar/copiar-pegar restaura el estado exacto.
- [ ] Valores vacíos / "todos" se **omiten** de la URL (sin params vacíos).
- [ ] Mapeos: `nature` = valor de dominio (`'Deduccion'` sin acento; UI muestra "Deducción"); `status:'active'|'inactive'` ⇄ `isActive:true|false`; `mode` = code numérico de `MODES`.

## Datos de referencia (seed determinista — conceptos.mock.ts)

- Orden `code` asc, `limit: 8` ⇒ página 1 = ids 1–8.
- Deducciones (`natureType='Deduccion'`): ids **11(0520), 12(0530), 13(0540), 14(0640), 15(0650)** → 5 filas (caben en la página).
- Inactivos (`isActive=false`): id **10 (0510 Indemnización, Devengo)** e id **14 (0640 Libranza, Deducción)** → 2 filas.
- `modeCode=1` (Tiempo laborado): ids **1(0101), 2(0120), 3(0125)** → 3 filas.
- AND Deducción + Inactivo ⇒ solo id **14**.
- Sin red que interceptar: mock in-memory (delay ~300ms) ⇒ auto-wait de `expect(...).toBeVisible()/toHaveCount()`, sin sleeps. Lista read-only ⇒ navegar fresco equivale a `resetConceptoDb()`.

## Notas de diseño de los tests

- Naturaleza/Estado se accionan por click en el `<button>` de la opción (segmented custom — el kit no tiene `ButtonGroup`).
- Modo se ejercita vía **URL param** (`?mode=1`) para validar AC3+AC6 sin acoplar al DOM interno del kit `Select`; el test verifica además que el control existe (contrato AC8).
- El round-trip usa `page.reload()` y compara `searchParams` reales; la omisión de params vacíos se prueba volviendo a "Todas".

## Próximo paso

1. dev-story implementa AC1–AC8 (route `validateSearch`, 3 controles, `filters` en `useConceptos`, estado en URL) hasta poner los 6 tests en GREEN.
2. `testarch-automate` amplía cobertura post-implementación si aplica.
