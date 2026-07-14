# Test Review — Story 1-5.02: Search & filters + URL search params

- **Fecha:** 2026-07-14
- **Alcance:** tests E2E de la historia 1-5.02 únicamente
  - `design-artifacts/_kit-playground/tests/e2e/conceptos-search-filters.spec.ts` (ATDD, 6 tests: 1.02-E2E-01..05, 1.02-CT-06)
  - `design-artifacts/_kit-playground/tests/e2e/conceptos-search-filters.edge.spec.ts` (Automate, 5 tests: 1.02-E2E-07..11)
- **Total:** 11 tests Playwright E2E
- **Ejecución:** `npx playwright test conceptos-search-filters` → **11 passed (32.9s)**, máx ~6.3s/test

## Veredicto: PASS CON OBSERVACIONES

Suite completa en verde, sin anti-patrones bloqueantes, cobertura muy fuerte de los AC (incluida la persistencia en URL y el round-trip con recarga). Solo observaciones menores de mantenibilidad/atomicidad; ninguna auto-corrección aplicada (ver §5).

---

## 1. Anti-patrones

| Chequeo | Resultado |
|---|---|
| Esperas fijas (`waitForTimeout`/`sleep`) | OK — ninguna. Todo con auto-wait (`toBeVisible`, `toHaveCount`, `toHaveURL`, `toHaveValue`, `toHaveAttribute`). El debounce ~250ms de la búsqueda se absorbe con `toHaveURL`/`toHaveCount`, no con sleeps |
| Locators frágiles | OK — contrato `data-testid` (`concepto-search`, `concepto-row-{id}`, `concepto-filter-nature/mode/status`) + roles semánticos (`getByRole('button', { name })`). Verificado 1:1 contra `ConceptosPage.tsx` (`Segmented` con `aria-pressed`, `Select` envuelto en `concepto-filter-mode`) |
| Aserciones débiles | OK — fuertes: `toHaveCount(n)` exacto, `toHaveURL(/[?&]key=val\b/)`, `aria-pressed=true`, `toHaveValue`. Los filtros de count exacto (2 para "auxilio", 2 para "aporte") blindan contra el superset de búsqueda del mock (`natureType`/`modeLabel`) |
| Tests acoplados / dependencia de orden | OK — cada test es independiente: `beforeEach` con `goto` fresco + assert de fila 1; `fullyParallel:true` (4 workers) y pasan. Sin estado compartido entre tests |
| Tamaño de archivo (<300 líneas) | OK — 155 y 121 líneas |
| Performance (<90s/test) | OK — máx ~6.3s (mock in-memory ~300ms, sin red) |
| Estructura Given-When-Then | OK — comentada explícitamente (Given/When/Then/And) en cada test |

## 2. Cobertura de Acceptance Criteria

| AC | Cubierto por | Estado |
|---|---|---|
| AC1 — Búsqueda parcial case-insensitive (code/name/abbr) | E2E-01 (code `0101`), E2E-02 (name `vacac` + abbr `SAL`/`sal` case-insensitive, con exclusión de no-match) | Cubierto |
| AC2 — Filtro Naturaleza | E2E-03 (Deducción → 5 filas, excluye Devengo), E2E-05/08/10 (combinado) | Cubierto |
| AC3 — Filtro Modo (`Select`) | E2E-04 (`?mode=1` → ids 1,2,3; control visible), E2E-07/09 (combinado) | Cubierto |
| AC4 — Filtro Estado | E2E-04 (Inactivo → ids 10,14), E2E-05/08 (combinado) | Cubierto |
| AC5 — Combinación AND + footer "Mostrando N de" | E2E-07 (search+mode → 1), E2E-09 (nature+mode → 0 + footer), E2E-03/08 (footer 5/8), CT-06 (footer 0) | Cubierto |
| AC6 — Persistencia en URL (round-trip) | E2E-01/03/04 (escritura de params), E2E-05 (reload restaura estado + "Todas" limpia param), E2E-08 (limpiar vacía URL), E2E-10 (multi-param q+nature+status restaura filas **y controles**), E2E-11 (params inválidos → ignorados) | Cubierto — el más sólido |
| AC7 — siesa-ui-kit + segmented/Select | (no verificable por E2E — corresponde a code-review) | Ver obs. 3.3 |
| AC8 — Test hooks `data-testid` | Implícito: los 11 tests dependen de los hooks; E2E-10/11 además validan `aria-pressed` de los segmentos | Cubierto |

Cobertura extra útil: restauración del **estado de los controles** (no solo de las filas) tras recarga (E2E-10) y robustez ante search params inválidos vía `validateSearch` (E2E-11).

## 3. Aislamiento y observaciones menores (WARNINGS)

1. **`resetConceptoDb()` no se usa en `beforeEach`** (lo pedía Task 6). Mismo análisis que 1-5.01: en E2E de navegador, `resetConceptoDb()` mutaría el módulo en el proceso Node del runner, no en la app del dev server → **no-op engañoso**. Como los tests son de solo lectura y cada uno hace `goto` fresco, el aislamiento real es correcto. **No se auto-corrige** (añadir código muerto sería peor).

2. **Helpers duplicados entre ambos specs** (`LIST_URL`, `ROW`, `rows`, `clickSegment`, `beforeEach`). Copy-paste literal; candidato a extraer a un fixture/helper compartido. Puramente de mantenibilidad, bajo riesgo. No se toca una suite en verde por esto (coste > beneficio).

3. **AC7 (kit contracts) no verificable por E2E** — que el Modo use el `Select` del kit y Naturaleza/Estado el patrón segmented es una verificación estructural (code-review), no de comportamiento. Correcto que los tests no lo fuercen; sí validan el comportamiento observable (opciones, `aria-pressed`, escritura en URL).

4. **Atomicidad — E2E-04 agrupa dos AC (Modo + Estado)** en un solo test con un `goto` de reset intermedio, mezclando además la ruta "restaurar desde URL" (`?mode=1`) con la ruta "interacción de UI" (click en Inactivo). Cohesionado y con narrativa clara, pero no es estrictamente atómico; idealmente serían dos tests. Aceptable dado el coste de un escenario E2E. E2E-02 (name + abbr) tiene el mismo matiz, menor.

## 4. Issues por severidad

- **Críticos:** 0
- **Warnings:** 4 (todas menores, §3) — ninguna bloquea el PASS.

## 5. Auto-correcciones aplicadas

Ninguna. La suite está completa en verde y limpia. El único ítem accionable sobre el propio test (`resetConceptoDb()` en `beforeEach`) se descarta justificadamente por ser un no-op en contexto E2E de navegador (§3.1); helpers duplicados y atomicidad son de bajo riesgo y no ameritan tocar tests que pasan.
