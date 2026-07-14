# ATDD Checklist — Story 1-5.03: Datos Generales + dynamic Configuración por Modo

- **Modo:** ATDD (tests RED antes de implementar — ciclo red→green→refactor)
- **Generado:** 2026-07-14
- **Historia:** `_bmad-output/implementation-artifacts/1-5.03-datos-generales-dynamic-config-por-modo.md`
- **Épica:** 1 — Maestro de Conceptos de Nómina
- **Target:** `design-artifacts/_kit-playground` (Vite + React 19 + TS + siesa-ui-kit + TanStack Router)
- **Runner:** Playwright E2E (`playwright.config.ts`, `testDir: ./tests/e2e`, baseURL `http://localhost:3010`, webServer `dev:standalone`)
- **Spec generada:** `design-artifacts/_kit-playground/tests/e2e/conceptos-editor-dynamic.spec.ts`
- **Rutas ejercitadas:** `/conceptos/nuevo` (crear) y `/conceptos/{id}` (editar)

## Estado esperado: RED

Todos los tests deben FALLAR hasta que dev-story implemente la historia. Gaps que los
hacen fallar hoy (historia §"This story closes the four real gaps" + AC10):

1. **Defaults de "nuevo" incorrectos** — `defaultForm` usa `modeCode:1`; AC1 exige `modeCode:0`
   (Tiempo no laborado) ⇒ E2E-01 falla (el trigger muestra "Tiempo laborado" y no hay sección de modo).
2. **El payload no se reduce a los campos visibles** — `onSave` envía todo el `form`; las claves de
   un modo previo quedan y se persisten ⇒ E2E-04 falla (al reabrir, el valor viejo reaparece).
3. **`is_base_mode_0` sin exclusión explícita** ⇒ E2E-03 (guard).
4. **Reference-lock ausente** (sin `ReferenceLockBanner`, sin flag mock, sin `disabled` en watched) ⇒ E2E-09 falla.
5. **Sin test-hooks del contrato AC10** en el DOM (`concepto-editor`, `concepto-mode-select`,
   `concepto-nature`, `concepto-nature-lock`, `concepto-mode-section`, `concepto-field-{key}`,
   `concepto-reference-lock-banner`, `concepto-save`, `section-datos-generales`, `aria-pressed` en
   Naturaleza) ⇒ todos los tests fallan al no encontrar los selectores.

> **Sin red que interceptar:** la capa mock (`concepto.api.ts`) es in-memory (delay ~150-350ms).
> No aplica "network-first intercept"; se usa auto-wait de `expect(...)` sin `sleep` (igual que 1-5.01/1-5.02).
> **Sin 2º framework:** Vitest NO está instalado y la historia lo prohíbe. Los casos unit puros
> (`1.03-U-06/07/08`: `forcedNature`/`isNatureLocked`/`getModeSpec`/`isModeSectionComplete`) quedan
> **diferidos**; la reducción de payload (AC5/AC6) se valida por E2E vía persistir→reabrir (E2E-04).

## Escenarios cubiertos (test-design-epic-1.md → 1.03-*)

| ID | Escenario | Nivel | Prio | AC | Estado |
|----|-----------|-------|------|-----|--------|
| 1.03-E2E-01 | "Nuevo" abre en modo 0 (Tiempo no laborado), Naturaleza Devengo, estado activo; "Datos Generales" visible; sección de modo 0 con su campo | E2E | P0 | AC1, AC2, AC6 | RED |
| 1.03-E2E-02 | Cambiar modo intercambia al instante los campos visibles (0→6→7) y los del modo previo desaparecen; modo sin spec (8) oculta la sección; Datos Generales persiste | E2E | P0 | AC3, AC4 | RED |
| 1.03-E2E-03 | `is_base_mode_0`/`isBaseMode0` NUNCA en el DOM en ningún modo (incl. modo 0) | E2E | P0 | AC6 | RED* |
| 1.03-E2E-04 | Guardar reduce el payload a los campos visibles: crear en modo 0 (fija `timeNotWorkedClass`), cambiar a modo 7, guardar, reabrir y volver a modo 0 ⇒ campo VACÍO (valor previo no persistido); `is_base_mode_0` nunca se filtra | E2E | P0 | AC5, AC6 | RED |
| 1.03-E2E-05 | Nature-lock: modo earning-only (10) auto-fija Devengo + `concepto-nature-lock`; deduction-only (6) auto-fija Deducción + lock; modo libre (1) editable sin lock | E2E | P0 | AC7 | RED |
| 1.03-E2E-09 | Reference-lock: concepto referenciado (id 11) ⇒ banner + Modo/Naturaleza/`healthModality` deshabilitados, Nombre editable; concepto no referenciado (id 2) ⇒ sin banner ni bloqueos | E2E | P1 | AC8 | RED |
| 1.03-E2E-10 | Recompute inmediato de modo/naturaleza sin re-navegar | E2E | P1 | AC4 | RED (fusionado en E2E-02/E2E-05) |
| 1.03-U-06 | `forcedNature`/`isNatureLocked` correctos para todos los modos earning/deduction | Unit | P0 | AC7 | DIFERIDO (sin Vitest) |
| 1.03-U-07 | `getModeSpec` retorna el spec correcto / `null` sin sección | Unit | P1 | AC3 | DIFERIDO (sin Vitest) |
| 1.03-U-08 | `isModeSectionComplete` respeta `required` + `dependsOn` (modo 7: `proportionalConceptGroupingId`) | Unit | P1 | AC5 | DIFERIDO (sin Vitest) |

> *1.03-E2E-03 es guard/regresión: podría entrar en verde antes (el campo ya está ausente hoy);
> se mantiene para bloquear una regresión y depende igualmente de los test-hooks (`concepto-editor`).

## Contrato de test hooks (AC10 + extensiones ATDD) que dev-story DEBE exponer

Nomenclatura canónica = la de **AC10 de la historia** (dev-story implementa contra la historia).
Entre paréntesis, el alias del prompt del orquestador.

- [ ] `data-testid="concepto-editor"` — raíz del formulario (crear y editar).
- [ ] `data-testid="section-datos-generales"` — bloque "Datos Generales" **siempre visible** (Identificación + Clasificación + Estado). *(alias: `section-datos-generales`)*
- [ ] `data-testid="concepto-mode-select"` — wrapper del `Select` de Modo; su trigger es `<button>` (recibe `disabled`). *(el kit Select no acepta `data-testid`: ponerlo en el wrapper)*
- [ ] `data-testid="concepto-nature"` — wrapper de `NaturalezaSegmented`. **Extensión ATDD:** la opción seleccionada expone `aria-pressed="true"` (Devengos/Deducciones). *(alias: naturaleza)*
- [ ] `data-testid="concepto-nature-lock"` — indicador de bloqueo de Naturaleza; se renderiza **solo** cuando `locked` (modo restringido o concepto referenciado). *(alias: `naturaleza-lock`)*
- [ ] `data-testid="concepto-mode-section"` — sección dinámica "Configuración por Modo" (`DynamicModeSection`); ausente cuando el modo no tiene spec. *(alias: `section-config-modo`)*
- [ ] `data-testid="concepto-field-{key}"` — wrapper de **cada** campo renderizado por `renderField` (Identificación, Personalización y campos de modo). Ej.: `concepto-field-name`, `concepto-field-code`, `concepto-field-timeNotWorkedClass`, `concepto-field-healthModality`, `concepto-field-installmentType`. *(alias: `field-<name>`)*
  - Inputs de texto → `role=textbox`; selects → trigger `<button>` con `disabled`.
- [ ] `data-testid="concepto-reference-lock-banner"` — banner de bloqueo; **solo** al editar un concepto referenciado; copy en español que menciona la referencia ("referenciad…"). *(alias: `reference-lock-banner`)*
- [ ] `data-testid="concepto-save"` — botón "Guardar concepto".
- [ ] Estado activo por defecto: switch "Estado global (activo)" **accesible por su label** (`role=checkbox` name "Estado global (activo)") y `checked` en "nuevo" (AC1).

## Campos watched a deshabilitar cuando el concepto está referenciado (AC8)

Modelados en el prototipo (deshabilitar en edición referenciada): `modeCode` (Modo Select),
`natureType` (Naturaleza `locked`), `timeNotWorkedClass`, `healthModality`, `pensionModality`,
`installmentType`, `fixedInstallment`, `periodInstallment`, `maxCap`, `mode7ConceptGroupingId`,
`isProportionalGrouping` (+`proportionalConceptGroupingId` por `dependsOn`),
`flexCompProductType`, `flexCompPaymentMethod`, `isFlexCompAffectsInstallment`.
No críticos (editables): `name`, `abbreviation`, `description`, personalización, `isActive`.

## Datos de referencia (seed determinista — `conceptos.mock.ts`)

- Modos (`MODES`, verbatim): 0 "Tiempo no laborado", 1 "Tiempo laborado", 6 "Aportes a salud (EPS)",
  7 "Cuotas / deducciones periódicas", 8 "Préstamos", 10 "Prima legal".
- `MODE_SPECS` (§4.6): modo 0 → `timeNotWorkedClass` (requerido); modo 6 → `healthModality` (requerido);
  modo 7 → `installmentType` (requerido)…; modos 1/8 → sin spec (sección ausente).
- Nature-lock (`concepto.enums.ts`): `EARNING_ONLY_MODES=[3,10,13,14,15,19,20,55]`,
  `DEDUCTION_ONLY_MODES=[6,16]`; modos 0/1/7 son libres.
- Enums de opción usadas por los tests: `tnlClass` → "Incapacidad EPS" (valor 2); `installmentType` →
  "Valor en pesos" (valor 1); `healthModality` → "Obligatoria (EPS)" (valor 0).
- **Referenciados (Task 3, a implementar):** `REFERENCED_CONCEPTO_IDS = {1, 11}`. E2E-09 usa id 11
  (Aporte salud EPS, modo 6) como referenciado e id 2 (Horas extras, modo 1) como NO referenciado.

## Notas de diseño de los tests

- **kit Select** (Modo y selects de modo): trigger `<button>` dentro del wrapper `data-testid`; el menú
  se abre en portal con `role="option"` (nombre accesible = label). Helper `selectMode`/`selectField`
  hacen click en el trigger y luego en la opción por nombre. El estado `disabled` se verifica con
  `toBeDisabled()` sobre el trigger (el kit propaga `disabled` al `<button>`).
- **NaturalezaSegmented**: opciones son `<button>` (no `disabled`). El bloqueo se prueba por
  `concepto-nature-lock` (indicador visible) y la selección por `aria-pressed` — ambos son
  **requisitos ATDD** que hoy no existen (mejora de accesibilidad legítima).
- **E2E-04 (payload)**: no hay red ni Vitest ⇒ la reducción se observa persistiendo y reabriendo.
  Se usan **dos modos libres** (0 y 7) para que la Naturaleza final quede **Devengo** y el concepto
  creado (Devengo/modo-7/activo, `code` "9xxxx" único) **no** altere los conteos del seed que asumen
  los specs de listado/filtros (page-1 por code asc, deducciones=5, inactivos=2, modeCode-1=3).
- Aislamiento: la lista es read-only y el mock es in-memory; los tests de edición usan ids de seed
  (2, 11) y navegan fresco. `resetConceptoDb()` no se expone al navegador (igual que 1-5.02); el
  único test que muta la BD (E2E-04) es neutral a los demás por diseño.

## Próximo paso

1. dev-story implementa Tasks 1-7 (defaults modo 0; `buildSubmitPayload`; flag mock + `getConceptoReference`;
   `ReferenceLockBanner`; `disabled`/`watched` en `DynamicModeSection`; wiring + test-hooks AC10) hasta
   poner los 6 tests E2E en GREEN.
2. `testarch-atdd-run` ejecuta la suite y reporta el conteo GREEN.
3. `testarch-automate` amplía cobertura post-implementación si aplica (y reconsiderar `1.03-U-06/07/08`
   si se incorpora un runner unit).
