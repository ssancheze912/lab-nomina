# Test Review — Story 1-5.04: LookupField FK selectors

- **Fecha:** 2026-07-14
- **Alcance:** tests E2E de la historia 1-5.04 únicamente
  - `design-artifacts/_kit-playground/tests/e2e/conceptos-lookup-fk.spec.ts` (ATDD, 5 tests: 1.04-E2E-01..05)
  - `design-artifacts/_kit-playground/tests/e2e/conceptos-lookup-fk.edge.spec.ts` (Automate, 4 tests: 1.04-E2E-06..09)
- **Total:** 9 tests Playwright E2E (prototipo standalone `:3010`, LookupField server-driven vía mock)
- **Ejecución:** `npx playwright test conceptos-lookup-fk` → **9 passed (36.0s)**, máx ~10.4s/test (E2E-06)

## Veredicto: PASS CON OBSERVACIONES

Suite completa en verde, sin anti-patrones bloqueantes. Cobertura fuerte del núcleo de la historia (FK vía LookupField, formato `code · name` / `code - name`, filtro por modo Interés/Vacaciones sin cruce, nunca `<select>`, server-driven). Observaciones menores de acoplamiento al kit, un `toPass` de retry, atomicidad y un hueco de cobertura estructural (AC7). Ninguna auto-corrección aplicada (§5).

---

## 1. Anti-patrones

| Chequeo | Resultado |
|---|---|
| Esperas fijas (`waitForTimeout`/`sleep`) | OK — ninguna. Todo auto-wait (`toBeVisible`, `toHaveCount`, `toContainText`, `toHaveText`). El delay determinista ~120ms del mock se absorbe con auto-wait, sin sleeps |
| `force: true` justificado | OK con matiz — E2E-06 `clearBtn.click({ force: true })` (evita hit-test contra overlay del trigger) y E2E-08 `checkbox.check({ force: true })` (input real del Switch oculto, patrón peer). Ambos comentados y son patrones legítimos del kit; no enmascaran bugs de la app |
| `toPass` justificado | ACEPTABLE con matiz — E2E-06 envuelve `clear + assert placeholder` en `toPass({ timeout: 10_000 })` por una carrera de `loading` del trigger. Está documentado, pero es retry-masking: E2E-06 fue el test más lento (10.4s), señal de que reintentó. Ver obs. 3.2 |
| Locators frágiles | WARNING — el control se opera vía clases BEM internas del kit (`.lookup-field__trigger/__search/__dropdown/__option/__selected-text/__empty/__clear`). El kit NO emite `data-testid` ni roles ARIA; el scope sí se ancla en `data-testid` propios (`concepto-lookup-{key}`, `concepto-field-{key}`, `concepto-mode-select`, `concepto-editor`). Acoplamiento a clases del kit documentado y justificado (ver obs. 3.1) |
| Aserciones débiles | OK — fuertes: `toHaveCount(0)` exacto para exclusiones (0620/0621/0622 fuera de Interés y 0410 fuera de Vacaciones), `toContainText('… · …')`, `toHaveText(PLACEHOLDER)` exacto, `field(...).locator('select')` → `toHaveCount(0)` como guard directo de "nunca select". Distinción correcta `" - "` (opciones, join de displayFields) vs `" · "` (valor, displayTemplate), verificada contra el render real del kit |
| Tests acoplados / dependencia de orden | OK — cada test hace `gotoEditor` fresco; sin estado compartido; `fullyParallel: true` (4 workers) y pasan. Read-only sobre el lookup (lectura en tiempo de formulario) |
| Tamaño de archivo (<300 líneas) | OK — 217 y 169 líneas |
| Performance (<90s/test) | OK — máx ~10.4s (E2E-06, por el `toPass`); resto 3.5–6.4s |
| Estructura Given-When-Then | OK — comentada explícitamente (Given/When/Then/And) en todos los tests |

## 2. Cobertura de Acceptance Criteria

| AC | Cubierto por | Estado |
|---|---|---|
| AC1 — Toda FK renderiza `LookupField`, nunca `Select` | E2E-02 (3 modos: trigger buscable visible + `select` count 0 en el wrapper) | Cubierto — guard directo contra regresión |
| AC2 — Muestra `code` y `name` | E2E-01 (opciones `GRP-002 - Base transporte`; valor `GRP-002 · Base transporte`), E2E-03/04/06/08 | Cubierto |
| AC3 — Fetcher server-driven (substring, `{data,page,pageSize}`) | E2E-05 (refina `GRP`→`transporte`, filas desaparecen; no-match → empty), E2E-09 (búsqueda + filtro AND) | Cubierto a nivel observable |
| AC4 — FK `concept_groupings` sin filtro | E2E-01, E2E-05, E2E-08 (GRP-001/002 ofrecidos) | Cubierto |
| AC5 — Self-refs con filtro de modo, sin cruce | E2E-03 (interés → solo 0410; excluye 0620/0621/0622; modos 9 **y** 14), E2E-04 (vacaciones → 0620/0621/0622; excluye 0410), E2E-07 (transición 9→20 re-filtra), E2E-09 (0620 no aparece en modo 9) | Cubierto — el eje más sólido |
| AC6 — Plumbing de filtro genérico/declarativo | (estructural — code-review). Comportamiento observable cubierto por E2E-03/04/07/09 | Ver obs. 3.6 |
| AC7 — `disabled` bajo reference-lock | **No verificado por estos tests** | Hueco — ver obs. 3.6 |
| AC8 — Contratos siesa-ui-kit `LookupField` | (estructural — code-review). Uso real confirmado en `DynamicModeSection.tsx` | Ver obs. 3.6 |
| AC9 — Test hooks (`concepto-lookup-{key}`) | Implícito: los 9 tests dependen del wrapper `concepto-lookup-{key}` (nuevo, Task 4) y `concepto-field-{key}` | Cubierto |

Cobertura extra útil: transición de modo que re-filtra el pool self-ref (E2E-07), persistencia de la selección ante re-render de un hermano + reemplazo (E2E-08), y limpiar selección → placeholder (E2E-06). El caso del modo 14 (mismo pool de Interés que el 9) queda explícitamente cubierto en E2E-03.

## 3. Aislamiento y observaciones menores (WARNINGS)

1. **Acoplamiento a clases BEM del kit.** Toda la interacción con el control (abrir, buscar, leer valor, vaciar) va contra `.lookup-field__*`. Es frágil ante un rename interno del kit, pero el `LookupField` no expone `data-testid` ni roles ARIA estables, así que es la única superficie operable; el scope sí se ancla en testids propios. Está documentado en cabecera de ambos specs y verificado contra `dist/siesa-ui-kit.mjs`. Aceptable como deuda conocida del kit; no se auto-corrige (no hay hook mejor disponible).

2. **`toPass` en E2E-06 enmascara una carrera de `loading` del clear.** El bloque `clear + assert placeholder` se reintenta hasta 10s. Está justificado por el re-render del trigger, pero es el único test que necesita retry y el más lento (10.4s). Riesgo bajo (pasa de forma estable), pero conviene vigilarlo: si en el futuro el kit estabiliza el `onMouseDown`, debería poder quitarse el `toPass`. No bloqueante.

3. **`resetConceptoDb()` ausente en `beforeEach`** (lo sugería Task 5). Mismo análisis que 1-5.01/1-5.02: en E2E de navegador `resetConceptoDb()` mutaría el módulo en el proceso Node del runner, no en la app del dev server → no-op engañoso. Como los tests son read-only sobre el lookup y cada uno hace `goto` fresco, el aislamiento real es correcto. **No se auto-corrige** (añadir código muerto sería peor).

4. **Atomicidad — algunos tests agrupan >1 escenario.** E2E-03 valida modo 9 **y** modo 14 en un mismo test; E2E-08 mezcla "persiste tras re-render" + "re-seleccionar reemplaza"; E2E-02 es parametrizado sobre 3 modos. Todos cohesionados y con narrativa clara, pero no estrictamente atómicos (una assertion principal). Aceptable dado el coste de un escenario E2E; idealmente E2E-08 serían dos tests.

5. **Helpers duplicados entre ambos specs** (`MODE`, `field`, `lookup`, `dropdown`, `option`, `selectMode`, `gotoEditor`, `openLookup`, `searchLookup`). Copy-paste literal; candidato a un fixture/helper compartido. Puramente de mantenibilidad, bajo riesgo. No se toca una suite en verde por esto.

6. **AC6/AC7/AC8 son estructurales, no de comportamiento.** AC6 (filtro declarativo genérico) y AC8 (contrato del kit) se validan por code-review, no por E2E; su comportamiento observable sí está cubierto. **AC7 (disabled bajo reference-lock)** no lo verifica ningún test de esta historia — es un "no debe regresar" heredado de 1-5.03; queda como hueco menor de cobertura (dependería de un escenario con concepto referenciado). Vale registrarlo, no bloquea.

## 4. Issues por severidad

- **Críticos:** 0
- **Warnings:** 6 (§3) — ninguna bloquea el PASS. Las de mayor atención: acoplamiento a BEM del kit (3.1, deuda del kit sin alternativa) y el `toPass` de E2E-06 (3.2, vigilar). El resto son de mantenibilidad/atomicidad/cobertura estructural.

## 5. Auto-correcciones aplicadas

Ninguna. La suite está completa en verde y limpia, y los 6 warnings son deuda del kit sin mejor hook (3.1), retry justificado y estable (3.2), no-op en E2E de navegador (3.3), o mantenibilidad/atomicidad/cobertura estructural de bajo riesgo (3.4–3.6). Tocar una suite verde por cualquiera de ellos tiene coste mayor que beneficio.
