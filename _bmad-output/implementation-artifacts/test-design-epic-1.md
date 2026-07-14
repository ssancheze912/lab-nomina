# Test Design — Epic 1: Maestro de Conceptos de Nómina

- **Modo:** Epic-Level (TEA Phase 4)
- **Generado:** 2026-07-14
- **Épica fuente:** `_bmad-output/planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md`
- **Target de implementación:** `design-artifacts/_kit-playground` (Vite 7 + React + TanStack Router + siesa-ui-kit)
- **Runner:** Playwright (`playwright.config.ts`, `testDir: ./tests/e2e`, `baseURL: http://localhost:3010`, webServer `npm run dev:standalone`)

---

## 1. Alcance y decisión de arquitectura de tests

Esta sesión implementa **solo las 6 historias de UI del Epic 1-5**. Todo el backend (.NET/EF/MasterPattern, Epics 1-1..1-4 y 1-6) está `blocked` en `sprint-status.yaml`: **no hay proyecto backend en este repo**, por lo que el plan de tests NO incluye nivel API/integración de servicios reales.

Consecuencia directa sobre la pirámide de tests:

| Nivel | ¿Aplica aquí? | Por qué |
|-------|---------------|---------|
| **E2E (Playwright)** | **Sí — nivel principal** | Es el único stack ejecutable (prototipo standalone en :3010). Valida flujos de usuario reales sobre datos mock. |
| **Component (Playwright CT / RTL)** | **Sí — selectivo** | Para lógica pura de presentación con muchas ramas (visibilidad dinámica por modo, nature-lock, override indicator). Barato y determinista. |
| **Unit (Vitest)** | **Sí — para lógica pura** | Funciones puras ya existentes: `forcedNature`, `isNatureLocked`, `getModeSpec`, `isModeSectionComplete`, `modeLabel`, `conceptoSchema` (zod). |
| **API / Integración** | **No (fuera de alcance)** | Backend inexistente. Los hooks (`useConceptos`, etc.) pegan a mocks en memoria (`conceptoDb`, `lookupFetcher`). Las reglas de negocio (Epic 1-2/1-3/1-4) se prueban aquí **solo como espejo de UI**, no como enforcement server. |

**Datos de test:** ya existen y son la fuente de fixtures — `src/lib/mock/conceptos.mock.ts` (17 conceptos seed, `resetConceptoDb()` para aislar), `src/lib/mock/lookup.mock.ts` (`concept_groupings`, `concepts`), `src/lib/mock/companies.mock.ts`. Usar `resetConceptoDb()` en `beforeEach` de specs que mutan.

> **Nota de honestidad del plan:** varias historias ya están parcial o totalmente implementadas en el prototipo (lista + búsqueda, formulario dinámico por modo, nature-lock, LookupField). El test design cubre el comportamiento objetivo completo del AC; parte de estos tests entrarán en verde de inmediato (regresión), y otros marcarán **gaps reales** (ver §5).

---

## 2. Risk Assessment (P0 primero)

Riesgo = Probabilidad × Impacto. Prioriza dónde un fallo silencioso corrompe la nómina o rompe la regla corporativa de UI.

| # | Riesgo | Prob | Impacto | Score | Prioridad | Mitigación por test |
|---|--------|------|---------|-------|-----------|---------------------|
| R1 | **`is_base_mode_0` se filtra al render/payload.** Regla dura: nunca visible ni editable. | Media | Alto | Alto | **P0** | E2E + unit: aserción negativa en todos los modos (esp. modo 0). |
| R2 | **Nature-lock incorrecto** en modos earning-only/deduction-only → permite AC-004/AC-005 en input (naturaleza inválida). | Media | Alto | Alto | **P0** | Component + unit sobre `forcedNature`/`isNatureLocked` para los 10 modos + E2E del `NaturalezaSegmented` deshabilitado. |
| R3 | **Campos ocultos por modo se envían en el payload** al cambiar de modo (fuga de datos irrelevantes / valores stale). | Alta | Medio | Alto | **P0** | E2E: cambiar modo A→B y verificar que el submit no arrastra campos del modo A. |
| R4 | **Configuración por Modo no se recomputa** al cambiar `mode_code`/`nature_type` (sección congelada). | Media | Alto | Alto | **P0** | E2E + component: cada cambio de modo muestra exactamente el `MODE_SPECS` correcto. |
| R5 | **Override indicator ausente o mostrado en filas heredadas** → el usuario no distingue estado propio vs. base. | Media | Medio | Medio | **P1** | E2E/component: fila con override muestra "Override de empresa"; heredada no. |
| R6 | **Search/filtros no filtran** por `code`/`name`/`abbreviation` o no persisten en URL params. | Media | Medio | Medio | **P1** | E2E: buscar y verificar filas + `page.url()` refleja el search param. |
| R7 | **LookupField reemplazado por `select`** para datos de backend (viola regla §4.9) o self-ref sin filtro de modo. | Baja | Medio | Medio | **P1** | Component: los campos FK renderizan `LookupField` (no `<select>`); `interest_concept_id` filtra a modo Interés. |
| R8 | **ReferenceLockBanner ausente** en concepto referenciado → permite editar campo crítico bloqueado. | Media | Alto | Alto | **P1** | E2E: concepto referenciado → campos watched deshabilitados + banner visible. (Gap: no implementado, ver §5). |
| R9 | **Attachments usa LookupField** en vez del componente dedicado (viola FR26). | Baja | Bajo | Bajo | **P2** | Component: `attachment_id` usa `FileUploader`, no `LookupField`. (Gap). |
| R10 | **Validación `≥ 0`** ausente en los 9 campos numéricos → permite negativos (espejo AC-018). | Media | Medio | Medio | **P2** | E2E/unit: `conceptoSchema` rechaza negativos; `InputNumber` con `min=0`. |
| R11 | **Equivalencias Contables** panel no existe / no lazy-load. | Alta | Bajo | Medio | **P2** | E2E: sección/tab presente y monta bajo demanda. (Gap). |
| R12 | Regresión de layout / accesibilidad básica (labels, foco, roles) en formulario denso de 3 columnas. | Media | Bajo | Bajo | **P3** | Smoke + checks a11y básicos (labels asociados, botón Guardar deshabilitado sin requeridos). |

**Top-3 áreas de riesgo:** (1) fuga/edición de `is_base_mode_0` [R1], (2) nature-lock y payload dinámico por modo [R2+R3+R4], (3) reference-lock e indicador de override [R8+R5].

---

## 3. Estrategia por historia (escenarios + prioridad + nivel + AC)

Convención de prioridad: **P0** must-pass (bloquea release UI), **P1** alto valor, **P2** cobertura, **P3** nice-to-have.
Selectores E2E preferidos: rol/label/texto visible (los componentes usan siesa-ui-kit + labels ES). Donde el prototipo no expone `data-testid`, la historia dev-story debe añadirlos en los nodos clave (fila de tabla, banner, badge override).

### Story 1-5.01 — MasterCrud list + override indicator (AC-E1-5.1 / FR21)
| ID | Escenario | Nivel | Prio |
|----|-----------|-------|------|
| 1.01-E2E-01 | La lista abre y muestra las 6 columnas: Código, Nombre, Naturaleza, Modo, Abreviatura, Estado | E2E | P0 |
| 1.01-E2E-02 | Filas ordenadas por `code` ascendente | E2E | P1 |
| 1.01-E2E-03 | Concepto con override de empresa muestra indicador "Override de empresa"; heredado no muestra ninguno | E2E/CT | P1 |
| 1.01-E2E-04 | Naturaleza y Estado se muestran como badges correctos (Devengo/Deducción, Activo/Inactivo) usando datos seed (id 10 y 14 inactivos) | E2E | P1 |
| 1.01-CT-05 | `Table` renderiza `allowDelete: false` (sin acción de borrado) | CT | P2 |

> Gap actual: la tabla del prototipo muestra 5 columnas (falta **Abreviatura**) y no tiene override indicator. Estos escenarios fallarán hasta que dev-story los añada — comportamiento esperado, no defecto del plan.

### Story 1-5.02 — Search & filters (AC-E1-5.1 / FR23)
| ID | Escenario | Nivel | Prio |
|----|-----------|-------|------|
| 1.02-E2E-01 | Buscar "0101" filtra a "Salario básico" (match por código) | E2E | P0 |
| 1.02-E2E-02 | Buscar por nombre parcial ("vacac") y por abreviatura ("SAL") filtra correctamente | E2E | P1 |
| 1.02-E2E-03 | Filtro Naturaleza = Deducción muestra solo deducciones | E2E | P1 |
| 1.02-E2E-04 | Filtro Modo y filtro Estado (Activo/Inactivo) acotan la lista | E2E | P1 |
| 1.02-E2E-05 | Estado de búsqueda/filtros persiste en URL search params (recarga conserva el filtro) | E2E | P1 |
| 1.02-CT-06 | Búsqueda sin resultados muestra estado vacío | CT | P2 |

> Gap actual: el prototipo tiene búsqueda libre por código/nombre pero **no** filtros por Naturaleza/Modo/Estado ni persistencia en URL params.

### Story 1-5.03 — Datos Generales + Configuración por Modo dinámica (AC-E1-5.2 / AC-E1-5.4 / FR24)
| ID | Escenario | Nivel | Prio |
|----|-----------|-------|------|
| 1.03-E2E-01 | Al abrir "nuevo": defaults `mode_code=0`(TNL o 1 según impl.), `nature_type=Devengo`, `is_active=true`; "Datos Generales" siempre visible | E2E | P0 |
| 1.03-E2E-02 | Cambiar `mode_code` a 6 (Salud) muestra solo campos del `MODE_SPECS[6]`; cambiar a 7 recomputa a campos de cuota | E2E | P0 |
| 1.03-E2E-03 | **`is_base_mode_0` nunca se renderiza** en ningún modo (incl. modo 0) ni aparece en el payload de guardado | E2E + Unit | **P0** |
| 1.03-E2E-04 | Campos ocultos al cambiar de modo se eliminan del payload (no arrastra valores del modo previo) | E2E | **P0** |
| 1.03-E2E-05 | Modo earning-only (p.ej. 10/20/55): `Naturaleza` auto-set a Devengo y **deshabilitado**; modo 6/16: auto-set a Deducción y deshabilitado | E2E/CT | **P0** |
| 1.03-U-06 | `forcedNature`/`isNatureLocked` correctos para todos los modos de `EARNING_ONLY_MODES` y `DEDUCTION_ONLY_MODES` | Unit | P0 |
| 1.03-U-07 | `getModeSpec` retorna el spec correcto por modo; `null` para modos sin sección específica | Unit | P1 |
| 1.03-U-08 | `isModeSectionComplete` respeta `required` y `dependsOn` (modo 7: `proportionalConceptGroupingId` solo cuenta si `isProportionalGrouping`) | Unit | P1 |
| 1.03-E2E-09 | Reference-lock: concepto referenciado por movimientos activos → campos watched deshabilitados + `ReferenceLockBanner` con explicación | E2E | P1 |
| 1.03-E2E-10 | Cambiar modo/naturaleza recomputa campos **inmediatamente** (sin re-navegar) | E2E | P1 |

> Gap actual: `ReferenceLockBanner` y el "drop de campos ocultos del payload" no están implementados; `is_base_mode_0` ya NO se renderiza (verde probable).

### Story 1-5.04 — LookupField FK selectors (AC-E1-5.3 / FR26)
| ID | Escenario | Nivel | Prio |
|----|-----------|-------|------|
| 1.04-E2E-01 | Campo FK (p.ej. `mode3ConceptGroupingId` en modo 3) usa `LookupField`: buscar "Base" y seleccionar "GRP-002 · Base transporte" | E2E | P0 |
| 1.04-CT-02 | Todos los campos `kind:'fk'` renderizan `LookupField`, nunca `<select>`, y muestran `{code} · {name}` | CT | P1 |
| 1.04-E2E-03 | Self-referencia a `concepts` (p.ej. `interestConceptId`) busca en entidad `concepts`; filtro por modo Interés donde aplica | E2E | P1 |
| 1.04-CT-04 | `LookupField` alimentado por fetcher (server-driven) — búsqueda dispara `lookupFetcher` con `search` | CT | P2 |

### Story 1-5.05 — Equivalencias Contables panel (AC-E1-5.4 / FR25)
| ID | Escenario | Nivel | Prio |
|----|-----------|-------|------|
| 1.05-E2E-01 | El formulario expone sección/tab "Equivalencias Contables" | E2E | P1 |
| 1.05-E2E-02 | El panel (`ConceptosPrincipal` o MR equivalente) monta de forma **lazy** al abrirlo | E2E | P2 |
| 1.05-CT-03 | Configurar una cuenta contable / equivalencia de devengo persiste en el estado del form | CT | P2 |

> Gap actual: no existe panel de Equivalencias Contables en el prototipo. Toda la historia es nueva.

### Story 1-5.06 — Attachments component (AC-E1-5.3 / FR26)
| ID | Escenario | Nivel | Prio |
|----|-----------|-------|------|
| 1.06-E2E-01 | `attachment_id` se gestiona con componente de adjuntos (`FileUploader`/`FileUploaderGallery`), **no** `LookupField` | E2E/CT | P1 |
| 1.06-E2E-02 | Adjuntar un archivo lo muestra en la galería/lista; se puede quitar | E2E | P2 |

> Gap actual: componente de adjuntos no implementado. Historia nueva.

### Regla transversal — Validación no-negativa (espejo de Epic 1-2 en UI, FR14/AC-018)
| ID | Escenario | Nivel | Prio |
|----|-----------|-------|------|
| X-U-01 | `conceptoSchema` (zod) rechaza negativos en los 9 campos: `base_mode_0_percentage`, `base_mode_1_percentage`, `unit_piecework_amount`, `interest_percentage`, `employer_paid_disability_percentage`, `company_complement_liquidation_percentage`, `generic_installment_percentage`, `exclude_installment_amount`, `fixed_installment_amount` | Unit | P2 |
| X-E2E-02 | `InputNumber` de esos campos impone `min=0` y bloquea guardado con mensaje de error scoped al campo | E2E | P2 |

---

## 4. Recomendaciones de ejecución

1. **Estructura:** specs E2E en `design-artifacts/_kit-playground/tests/e2e/` (junto a `home.spec.ts`); tests unit en `tests/unit/` o co-locados con Vitest si el proyecto lo añade. Component tests con Playwright CT o RTL — elegir el que dev-story ya tenga; **no** introducir un segundo framework de test si uno cubre.
2. **Aislamiento:** `resetConceptoDb()` en `beforeEach` para specs que crean/editan. `lookupFetcher` es determinista (delay 120ms) — usar `await expect(...).toBeVisible()` con auto-wait, no sleeps.
3. **Orden de implementación de tests (ATDD):** primero los **P0** (R1–R4): `is_base_mode_0` oculto, nature-lock, drop de payload por modo, recomputación dinámica. Son los que protegen contra corrupción de nómina y regla corporativa.
4. **Selectores:** pedir a dev-story `data-testid` en: fila de tabla + celda override badge, `NaturalezaSegmented`, `ReferenceLockBanner`, cada `LookupField` (por key), tab de Equivalencias, zona de adjuntos.
5. **Gate:** los gaps de §5 no cuentan como fallo del test design — son cobertura pendiente que las historias dev-story deben cerrar. El trace matrix (workflow `testarch-trace`) validará AC→test al cierre de la épica.

## 5. Gaps conocidos (comportamiento objetivo aún no en el prototipo)
- 1-5.01: falta columna **Abreviatura** y **override indicator**.
- 1-5.02: faltan **filtros** Naturaleza/Modo/Estado y **persistencia en URL**.
- 1-5.03: falta **`ReferenceLockBanner`** + auto-disable de watched fields; falta **drop de campos ocultos** del payload de submit.
- 1-5.05: **Equivalencias Contables** no existe.
- 1-5.06: **componente de adjuntos** no existe.

## 6. Nota metodológica
El archivo de entrada oficial `.claude/commands/bmad/bmm/workflows/testarch-test-design.md` **no está instalado** en este repo (solo existe la extensión `_siesa-agents/bmm/workflows/testarch/framework/workflow_ext.md` y las agent-defs). Este diseño se produjo autónomamente aplicando el intent estándar de `testarch-test-design` en modo epic-level (risk assessment + estrategia por niveles + prioridades P0–P3 + mapeo a AC), tomando como fuentes la épica shardeada, el prototipo `_kit-playground` y `sprint-status.yaml`.
