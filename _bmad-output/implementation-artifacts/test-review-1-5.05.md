# Test Review — Story 1-5.05 (Equivalencias Contables panel)

- Fecha: 2026-07-14
- Alcance: `conceptos-equivalencias.spec.ts` (ATDD, 3 tests) + `conceptos-equivalencias.edge.spec.ts` (automate, 4 tests) — 7 E2E Playwright.
- Ejecución: `npx playwright test conceptos-equivalencias` → **7 passed (24.1s)**, 4 workers, `fullyParallel: true`. Sin fallos ni flakes.

## Veredicto: PASS CON OBSERVACIONES

Los tests cumplen todos los estándares obligatorios del TEA. Las observaciones son gaps de cobertura de AC no automatizables limpiamente en E2E, no defectos de calidad.

## Estándares TEA (todos OK)

| Estándar | Resultado |
|---|---|
| Given-When-Then | OK — estructura comentada en los 7 tests |
| Sin hard waits | OK — solo auto-wait (`toBeVisible/toHaveValue/toContainText/toHaveCount`), ningún `sleep`/`waitForTimeout` |
| Auto-cleanup / sin estado compartido | OK — read-only sobre form state (no guarda conceptos); contexto Playwright nuevo por test ⇒ sessionStorage vacío ⇒ mock rehidrata desde semilla. Aislamiento sólido (pasa en paralelo, sin dependencia de orden) |
| Selectores `data-testid` | OK — `concepto-equivalencias-tab/-panel`, `equiv-row/account/credit/accrual-{key}`; roles (`textbox/button/option`) para controles del kit |
| Performance <90s/test | OK — máx. 6.6s |
| Tamaño <300 líneas/archivo | OK — 115 y 142 líneas |
| Atomicidad | OK — cada test cubre una preocupación (las múltiples aserciones de E2E-05/07 son intrínsecas a "no-bleed" y "hidratación de semilla") |

## Anti-patrones

- Esperas fijas: ninguna.
- Locators frágiles: ninguno crítico. Único punto de acoplamiento menor: `getByText('Identificación', { exact: true })` para navegar fuera del panel — depende del texto visible del ítem de menú (el dev renombró el título de la sección de identificación a "Datos de identificación" para evitar colisión). Aceptable (selector por texto visible es fallback recomendado), pero acoplado al label; si el menú cambia de texto, rompe. Severidad: baja.
- Aserciones débiles: ninguna — se afirman valores/labels/counts exactos.
- Acoplamiento entre tests / orden: ninguno.

## Cobertura de AC

| AC | Cubierto | Test |
|---|---|---|
| AC1 — tab/sección propia | Sí | E2E-01 |
| AC2 — carga lazy / mount on-demand | Sí (proxy conductual) | E2E-02 (no en DOM antes de activar) + E2E-06 (unmount al salir, remount al volver) |
| AC3 — MR del kit, sin controles nativos | Parcial | E2E-02 asserta `select` nativo count 0; usa Input/Select del kit |
| AC4 — persiste en form state | Sí (fuerte) | CT-03 (Input), E2E-04 (Select), E2E-05 (independencia filas/columnas), E2E-07 (hidratación semilla) |
| AC5 — payload incluye accounting sin `is_base_mode_0` | **No** | — |
| AC6 — inputs editables bajo reference-lock | **No** | — |
| AC7 — test hooks | Sí (implícito) | usados en todos |

## Observaciones (warnings, no bloqueantes)

1. **AC5 sin cobertura E2E**: ningún test guarda el concepto e inspecciona `buildSubmitPayload`/DTO ni verifica ausencia de `is_base_mode_0` en el payload. Difícil de cubrir en E2E sin save + intercept; la historia lo mantuvo mock-only. Recomendación: cubrir a nivel unit cuando se introduzca Vitest (hoy diferido con `// ponytail:`).
2. **AC6 sin cobertura**: no hay test sobre la ruta de edición de un concepto referenciado (`isReferenced`) que verifique que los inputs de cuentas siguen editables. Gap conocido; agregar cuando exista fixture de concepto referenciado.
3. **AC2 code-split**: los tests verifican el mount on-demand (conductual), no el chunk separado. El code-split real se evidencia solo en el build (`EquivalenciasContables-*.js`, nota de dev-story), no en el test. Aceptable para E2E.
4. **Duplicación menor de helpers** (`tab/panel/gotoEditor/openEquivalencias`) entre los dos specs — cosmético; no justifica util compartido para 2 archivos.

## Issues auto-corregidos

Ninguno. No se detectaron defectos de calidad auto-corregibles. Los gaps AC5/AC6 no se auto-completan porque fabricar esos tests (save+intercept de payload, ruta reference-lock) arriesga tests frágiles/incorrectos fuera del contrato mock-only de la historia.
