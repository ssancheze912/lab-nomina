# ATDD Checklist — Story 1-5.05: Equivalencias Contables panel (lazy)

- **Workflow:** testarch-atdd (TEA) · modo RED-first
- **Generado:** 2026-07-14
- **Historia:** `_bmad-output/implementation-artifacts/1-5.05-equivalencias-contables-panel.md`
- **Épica:** 1 — Maestro de Conceptos de Nómina
- **Target:** `design-artifacts/_kit-playground` (Vite + React 19 + TS + siesa-ui-kit + TanStack Router)
- **Runner:** Playwright (`:3010`, `npm run dev:standalone`) — Vitest NO instalado (prohibido 2º framework)
- **Spec generado:** `design-artifacts/_kit-playground/tests/e2e/conceptos-equivalencias.spec.ts`

## Estado: RED (deben fallar hasta dev-story)

Capacidad NET-NEW — nada de esto existe hoy en el prototipo:
1. No hay sección/tab "Equivalencias Contables" en `ConceptoEditorPage` ⇒ `data-testid="concepto-equivalencias-tab"` ausente ⇒ 1.05-E2E-01/02/03 fallan al activar.
2. No hay panel `EquivalenciasContables` (cuentas contables + equivalencias de causación) ni `React.lazy`/`Suspense` ⇒ `concepto-equivalencias-panel` nunca aparece.
3. No hay estado de equivalencias en `form` ni round-trip vía `api.set(...)` ⇒ la persistencia (1.05-CT-03) falla.

## Escenarios (Given-When-Then) y cobertura AC

| ID | Nivel | Prio | AC cubiertos | Estado |
|----|-------|------|--------------|--------|
| 1.05-E2E-01 | E2E | P0 | AC1, AC7 | RED |
| 1.05-E2E-02 | E2E | P0 | AC2, AC3, AC7 | RED |
| 1.05-CT-03 (como E2E) | E2E | P1 | AC4, AC7 | RED |

- **1.05-E2E-01** — abre `/conceptos/nuevo`, asegura que la sección/tab "Equivalencias Contables" (`concepto-equivalencias-tab`) está presente y separada de las demás secciones.
- **1.05-E2E-02** — el panel (`concepto-equivalencias-panel`) NO está en el DOM antes de activar; al activar la sección/tab monta (lazy) y muestra ≥ 2 filas de equivalencia con campo de cuenta editable (kit `Input`, sin `<select>` nativo).
- **1.05-CT-03 (E2E persistencia)** — escribe un código de cuenta, cambia a la sección "Identificación" y vuelve; el valor persiste ⇒ vive en el `form` compartido vía `api.set(...)`.

## Contrato de test-hooks (dev-story DEBE cumplir — AC7)

| testid / selector | Nodo | Origen |
|---|---|---|
| `data-testid="concepto-editor"` | contenedor del editor | ya existe (1-5.03) |
| `data-testid="concepto-equivalencias-tab"` | **trigger de la sección/tab** (clickable, texto "Equivalencias Contables") | NUEVO — Task 3 / AC1, AC7 |
| `data-testid="concepto-equivalencias-panel"` | **raíz del panel lazy** (presente SOLO tras activar → montaje on-demand) | NUEVO — Task 2/3 / AC2, AC7 |
| `data-testid="equiv-row-{key}"` | **una por fila de equivalencia** (≥ 2 filas del mock) | NUEVO — Task 2 / AC3, AC7 |
| `data-testid="equiv-account-{key}"` | **campo de cuenta editable** (kit `Input`, event-based) por fila | NUEVO — Task 2 / AC4, AC7 |
| `data-testid="equiv-accrual-{key}"` | (opcional) `Select` de concepto de causación por fila | recomendado — Task 2 / AC7 |

Notas de contrato:
- El spec selecciona filas/campos por **prefijo** (`[data-testid^="equiv-row-"]`, `[data-testid^="equiv-account-"]`) ⇒ robusto ante los `key` concretos que elija el mock (Task 1: 2–4 filas).
- El campo de cuenta debe exponer un `textbox` accesible dentro del wrapper (kit `Input` renderiza `<input>`); el spec escribe con `.getByRole('textbox').fill(...)`.
- La `tab`/`Select` de sección, si se usa `Tabs` del kit, es **value-based** (`items`/`activeId`/`onChange(id)`); el `data-testid` debe ir en el trigger, no en un evento.

## Alineación con la implementación (crux AC2 — lazy)

- El panel es un **default export** para `React.lazy(() => import('../components/EquivalenciasContables'))` declarado a nivel de módulo en `ConceptoEditorPage.tsx`, dentro de `<Suspense fallback={…}>`.
- El montaje debe estar **gated** por la activación de la sección/tab (no render eager), para que 1.05-E2E-02 observe "no en DOM → activar → en DOM". Un fallback ("Cargando equivalencias…") puede parpadear; el spec usa auto-wait sobre visibilidad del panel, sin `sleep`.

## Diferidos (sin Vitest; comportamiento cubierto a nivel E2E)

- Unit del shape `AccountingEquivalence` y del seed mock (Task 1) — cubierto observablemente por 1.05-E2E-02 (filas renderizadas) y 1.05-CT-03 (round-trip).
- Unit/guard de `buildSubmitPayload` incluyendo la key contable y excluyendo `is_base_mode_0` (AC5) — no ejecutable sin Vitest; se verifica en `npx vite build`/tsc y por inspección en dev-story. La ausencia de `is_base_mode_0` ya está garantizada (nunca se setea). **AC5 no tiene E2E dedicado** (no hay superficie observable sin backend); queda como verificación de código en dev-story.
- AC6 (reference-lock: inputs contables NO deshabilitados) — no re-testeado aquí; el patrón de campos no-watched ya está protegido por 1.03-E2E-09. dev-story NO debe pasar `disabled={isReferenced}` a los inputs contables.

## Notas de aislamiento

- Tests read-only sobre el estado de formulario (escriben en el panel pero NO guardan/crean conceptos) ⇒ navegación fresca por test aísla; contexto nuevo de Playwright ⇒ sessionStorage vacío ⇒ mock rehidratado desde `seed` (equivale a `resetConceptoDb()`).
- Mock in-memory determinista ⇒ auto-wait (`expect(...).toBeVisible()`), sin `sleep`. Selectores por `data-testid` / rol / texto visible (no CSS frágil).
