# Pipeline sa-quick-dev — Epic 1: Maestro de Conceptos de Nómina

> Generado: 2026-07-14 | Rama: main
> Alcance de esta ejecución: **solo frontend** sobre el prototipo `design-artifacts/_kit-playground` (Vite + React + siesa-ui-kit). Las historias de backend (Epics 1-1…1-4, 1-6, 22 historias) quedaron `blocked` por no existir proyecto .NET en este repo.

## Resumen
- Historias en alcance (Epic 1-5, UI): **6**
- Procesadas: **6/6**
- Exitosas (full pipeline, PASS con observaciones): **5**
- Con fallos: **1** (1-5.03)
- Quality Gate (Cobertura TEA): **FAIL** — P0 87.5% (7/8, piso 100%); overall 98% (48/49); P1 100%

## Detalle por Historia

| Historia | Create | ATDD | Dev | ATDD-Run | Automate | Test Review | Code Review | Estado |
|----------|--------|------|-----|----------|----------|-------------|-------------|--------|
| 1-5.01 MasterCrud list + override | ✅ | ✅ | ✅ | ⚠️ (2) | ✅ 11/11 | ✅ | ✅ PASS* | Completada |
| 1-5.02 Search & filters | ✅ | ✅ | ✅ | ✅ (1) | ✅ 23/23 | ✅ | ✅ PASS* | Completada |
| 1-5.03 Datos Generales + Config por Modo | ✅ | ✅ | ✅ | ❌ (3/3, 5/6) | ⏭️ | ⏭️ | ⏭️ | **FAIL** |
| 1-5.04 LookupField FK selectors | ✅ | ✅ | ✅ | ⚠️ (2) | ✅ 9/9 | ✅ | ✅ PASS* | Completada |
| 1-5.05 Equivalencias Contables panel | ✅ | ✅ | ✅ | ✅ (1) | ✅ 7/7 | ✅ | ✅ PASS* | Completada |
| 1-5.06 Attachments component | ✅ | ✅ | ✅ | ⚠️ (2) | ✅ 5/5 | ✅ | ✅ PASS* | Completada |

\* PASS **con observaciones** (0 issues críticos; warnings menores y auto-fixes de a11y/estabilidad aplicados en el review).
⚠️ (N) = nº de intentos de atdd-run (hubo reintentos con corrección de dev). ⏭️ = omitido por regla (tras 3 fallos de ATDD no se corren automate/test-review/code-review).

## Quality Gate (TEA)

| Gate | Status | Detalle |
|------|--------|---------|
| Coverage P0 | ❌ FAIL | 87.5% (7/8) — piso 100% no alcanzado |
| Coverage Overall | ✅ | 98% (48/49) |
| Coverage P1 | ✅ | 100% (13/13) |
| Decisión | **FAIL** | 1 escenario P0 con evidencia en rojo (`1.03-E2E-04`) |

Artefactos: `traceability-matrix-epic-1.md`, `gate-epic-1.yaml`, `test-design-epic-1.md`, `automation-summary.md`, `test-review-1-5.0X.md`.

## Historias que requieren atención manual

- **1-5.03 (FAIL / P0):** el test `1.03-E2E-04` (reducción de payload en round-trip de modo 0→7→0) quedó en RED tras 3 intentos de corrección (5/6 green). Causa raíz encontrada y parcialmente mitigada (persistencia mock en sessionStorage + hidratación síncrona del editor), pero el control de Modo aún no refleja el modo guardado al recrear/recargar, lo que bloquea la aserción de "no arrastra claves del modo previo". Riesgo asociado R3 (fuga de campos obsoletos al submit → corrupción de liquidación). **Requiere intervención manual.** Los otros 5 AC de la historia (Datos Generales visible, config dinámica por modo, nature-lock, is_base_mode_0 oculto, reference-lock) sí pasan.

## Observaciones transversales (no bloqueantes)

- Paginación de la lista: `limit:8` sobre 128 sin paginador → footer "Mostrando 8 de 128" puede quedar corto cuando un filtro devuelve >8 (heredado de 1-5.01/1-5.02).
- `sectionCount` ("Secciones visibles") no cuenta Equivalencias ni Adjuntos (subconteo cosmético).
- Compliance siesa-ui-kit: la lista usa una tabla semántica custom (no `MasterCrud`) para lograr el contrato de `data-testid` y la fidelidad al mockup — decisión documentada, pendiente de ratificar.
- Tests: solo nivel E2E (Playwright) — Vitest no instalado, por lo que los escenarios unit/component quedaron diferidos (incl. un P0 unit de 1-5.03).
- Observabilidad: eventos `sa-emit.js` quedaron buffered localmente (sin endpoint OTLP configurado) — no bloqueante.

## Cómo ver el resultado
- App interactiva: `cd design-artifacts/_kit-playground && npm run dev:standalone` (:3010)
- Suite E2E: `cd design-artifacts/_kit-playground && npx playwright test`
- App autocontenida: `design-artifacts/propuesta-app.html`
