# Test Review — Story 1-5.06 (Attachments component)

- Fecha: 2026-07-14
- Alcance: `conceptos-adjuntos.spec.ts` (ATDD, 2 tests) + `conceptos-adjuntos.edge.spec.ts` (automate, 3 tests) — 5 E2E Playwright de la sección "Adjuntos" (FileUploader del kit; upload/list/remove; multi-archivo; persistencia).
- Ejecución: `npx playwright test conceptos-adjuntos` → **5 passed (22.2s)**, 4 workers, `fullyParallel: true`. Sin fallos ni flakes. Máx. por test: 5.3s.

## Veredicto: PASS CON OBSERVACIONES

Los tests cumplen todos los estándares obligatorios del TEA y cubren los escenarios asignados por test-design (1.06-E2E-01/02) más 3 edge cases (multi-archivo + persistencia). Las observaciones son gaps de cobertura de AC no automatizables limpiamente en E2E bajo el contrato mock-only de la historia — no son defectos de calidad.

## Estándares TEA (todos OK)

| Estándar | Resultado |
|---|---|
| Given-When-Then | OK — estructura comentada (Given/When/Then) en los 5 tests |
| Sin hard waits | OK — solo auto-wait (`toBeVisible`/`toHaveCount`); ningún `sleep`/`waitForTimeout` |
| Auto-cleanup / sin estado compartido | OK — read-only sobre form state (nunca guarda conceptos); contexto Playwright nuevo por test ⇒ sessionStorage vacío ⇒ mock rehidrata desde semilla. `URL.createObjectURL` in-memory, sin red. Pasa en paralelo, sin dependencia de orden |
| Selectores `data-testid` | OK — raíz `concepto-adjuntos`, nav `concepto-equivalencias-tab`/`-panel`; roles (`button` para quitar) y texto visible como fallback recomendado |
| Performance <90s/test | OK — máx. 5.3s |
| Tamaño <300 líneas/archivo | OK — 102 y 108 líneas |
| Atomicidad | OK — un concern por test (E2E-02 combina subir+quitar, que es el round-trip natural de AC3; las multi-aserciones de E2E-04/05 son intrínsecas a "no-bleed" y "persistencia") |

## Anti-patrones

- **Esperas fijas:** ninguna.
- **Locators frágiles:** ninguno crítico. Dos puntos de acoplamiento menor:
  1. `getByText('Identificación', { exact: true })` (E2E-05) para navegar fuera del panel — acoplado al texto visible del ítem de menú (misma fragilidad ya señalada en 1-5.05; el dev mantuvo el título de sección distinto como "Datos de identificación" para evitar colisión, así que `exact:true` resuelve a un único elemento). Severidad: baja.
  2. `.lookup-field__trigger` (E2E-01) es una clase CSS interna del kit — pero se usa solo en aserción NEGATIVA (`toHaveCount(0)`); si el kit renombra la clase el peor caso es un falso-positivo, no un falso-fallo. Aceptable. Severidad: baja.
- **Aserciones débiles:** ninguna — counts exactos (`toHaveCount(1/2/3)`), visibilidad y `toHaveCount(0)` en negativos.
- **Acoplamiento entre tests / dependencia de orden:** ninguno (pasa `fullyParallel`).

## Cobertura de AC

| AC | Cubierto | Test |
|---|---|---|
| AC1 — attachment_id vía FileUploader, NO LookupField/Select/combobox | Sí (fuerte) | E2E-01 (afirma `input[type=file]` count 1 + lookup/select/combobox count 0) |
| AC2 — sección "Adjuntos" propia con `data-testid="concepto-adjuntos"` | Sí | E2E-01 |
| AC3 — subir lista el archivo; se puede quitar | Sí | E2E-02 (1 archivo) + E2E-03 (multi) + E2E-04 (borrado selectivo) |
| AC4 — persiste en form state (`api.set('attachments')`) y round-trip `initialFiles` | **Parcial** | E2E-05 prueba que la lista interna del FileUploader sobrevive al re-render — pero NO `form.attachments` (ver Obs. 1) |
| AC5 — attachments en el payload sin filtrar `is_base_mode_0` | **No** | — |
| AC6 — componente editable bajo reference-lock (`isReferenced`) | **No** | — |
| AC7 — UI en español, kit-first | Sí (implícito) | E2E-01 confirma que no hay `<input type=file>` custom fuera del kit / ni select nativo |
| AC8 — test hooks (`concepto-adjuntos`, componente addressable) | Sí | usado en los 5 tests |

## Observaciones (warnings, no bloqueantes)

1. **AC4 solo cubierto por proxy — `form.attachments` nunca se puebla en los tests.** La implementación usa `autoUpload={false}`, así que los archivos seleccionados quedan en `status: 'pending'`; `handleAttachmentsChange` solo mapea a `form.attachments` los archivos `completed`. En consecuencia, durante los 5 tests `form.attachments` permanece `[]`. E2E-05 verifica que la lista sobrevive al cambio de sección, pero esa persistencia vive en el estado INTERNO del FileUploader, no en el `form` compartido. La escritura real vía `api.set('attachments', …)` y el seed de edición vía `initialFiles` (round-trip) NO están ejercitados. Los comentarios del edge spec son honestos sobre esto. Recomendación: cubrir a nivel unit cuando se introduzca Vitest (hoy diferido con `// ponytail:`), o un E2E que fuerce el botón "Subir N pendientes" hasta `completed` y luego inspeccione el payload.
2. **AC5 sin cobertura E2E:** ningún test guarda el concepto e inspecciona el DTO de `buildSubmitPayload` (presencia de `attachments`, ausencia de `is_base_mode_0`). Difícil en E2E sin save + intercept; la historia lo mantuvo mock-only. Igual que en 1-5.05.
3. **AC6 sin cobertura:** no hay test sobre la ruta de edición de un concepto referenciado (`isReferenced`) que verifique que el FileUploader sigue editable (no recibe `disabled`). Gap conocido; agregar cuando exista fixture de concepto referenciado.
4. **Aislamiento por contexto, no por `resetConceptoDb()`:** la historia (Task 4) pedía `resetConceptoDb()` en `beforeEach`; los specs no lo usan y confían en el contexto Playwright nuevo por test (sessionStorage vacío ⇒ rehidratación desde semilla). Como los tests son estrictamente read-only (nunca guardan), el aislamiento es sólido y equivalente. Desviación cosmética respecto a la instrucción, sin impacto funcional.
5. **`data-testid="concepto-file-uploader"` no se usa:** la implementación expone ese hook (recomendado por el contrato ATDD), pero los tests localizan el input vía `zone.locator('input[type="file"]')`. Robusto igual; el hook queda como alternativa disponible.
6. **Duplicación menor de helpers** (`zone/fileInput/gotoEditor`) entre los dos specs — cosmético; no justifica un util compartido para 2 archivos.

## Issues auto-corregidos

Ninguno. No se detectaron defectos de calidad auto-corregibles: los 5 tests pasan, sin hard waits, sin aserciones débiles, sin acoplamiento de orden. Los gaps AC4(parcial)/AC5/AC6 no se auto-completan porque fabricar esos tests (forzar upload a `completed` + inspección de payload, ruta reference-lock) arriesga tests frágiles o incorrectos fuera del contrato mock-only de la historia — decisión consistente con la review de 1-5.05.
