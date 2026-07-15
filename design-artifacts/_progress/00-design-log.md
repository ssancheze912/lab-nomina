# Design Log — WDS Visual Proposals · Maestro de Conceptos de Nómina

Fecha: 2026-07-14 · Rama: `planning` (Phase 2).

## Re-run 2026-07-15 — incorporar FR28 (PanelCompany) + superficie por empresa

**Motivo:** tras el run del 14-jul (alcance = Epic 1-1), la planeación añadió FR28, Epic 1-4 (overrides `IsActive` por empresa), Epic 1-5 y la Story 1-5.07 (encabezado `PanelCompany`). El re-run extiende el prototipo existente (no rebuild desde cero — se reusó el harness clonado con su `node_modules`).

1. **Alcance ampliado:** Epics 1-1 + **1-4** + **1-5** (superficie por empresa con PanelCompany). Backend (1-2/1-3/1-6) excluido.
2. **`PanelCompany` real, no compuesto:** la épica/UX lo marcaban *usar as-is* pero no estaba en `1.0.109`. Verificado ausente en `1.0.109` y **presente en `1.0.263`** → se **subió el paquete** e importó `import { PanelCompany } from 'siesa-ui-kit'`. Es el único componente de vista del kit usado tal cual (el resto sigue custom por fidelidad al mockup). Riesgo de upgrade ~nulo: el harness solo consume `styles.css` del kit.
3. **Nueva superficie `#/conceptos/empresa`** (`EstadoPorEmpresaPage`): PanelCompany (compañía en curso) + tabla con estado **resuelto** por compañía, **indicador de override** y toggle Activo/Inactivo + Restablecer. Store `conceptos.mock` extendido con mapa de overrides + resolución override-then-base (semilla 0640/0530). Alcanzable desde botón "Estado por empresa" en la lista.
4. **Verificación:** `npx vite build --config vite.config.singlefile.ts` exit 0 → `propuesta-app.html` (3.56 MB). Screenshots headless: `_screenshots/verify-lista.png` (fidelidad al mockup intacta), `verify-empresa.png` (PanelCompany + overrides), `verify-nuevo.png`. Self-check `conceptos.mock.test.ts` (stats + resolución override) ✅.

## Ajuste 2026-07-15 (feedback usuario) — PanelCompany en la creación de concepto

El usuario indicó que el `PanelCompany` debe ir **en la creación de un nuevo concepto** (el editor), donde no se había usado. Se añadió el `PanelCompany` (compañía en curso) **encabezando `ConceptoEditorPage`** (nuevo y editar), sobre los context tiles y el formulario. Coincide con UX §4.7 ("el detalle del concepto **cuando está en scope de compañía** va encabezado por PanelCompany") y AC-E1-5.5. El concepto se sigue definiendo en el catálogo global (pill/tiles "Catálogo global"); el panel deja inconfundible la compañía en curso antes de definir el "Estado por empresa". Queda también en la superficie `#/conceptos/empresa`. Verificado en `verify-nuevo.png`.

## Decisiones

1. **Rebuild limpio desde cero** (elección del usuario): se ignoró el prototipo committeado y se corrió el workflow WDS completo — clon fresco de `SiesaTeams/BaseFrontend`, warm-up, módulo nuevo, bundle, verificación.
2. **Diseño de referencia entregado** (`Maestro de conceptos - Siesa v5.html`). Renderizado a screenshots con Chrome headless + `puppeteer-core` (clic hacia el editor). Tokens `:root` extraídos con `getComputedStyle` → `_kit-playground/src/styles/tokens.css`. (workflow_ext §3C)
3. **Fidelidad manda sobre defaults del kit (§3C-C):** el mockup usa barra superior sin rail, tabla limpia con pills y editor bespoke (4 tiles + stepper + donut). `LayoutBase` (rail) y `MasterCrud` no se parecen → presentación **custom-composed** con tokens; primitivos `siesa-ui-kit` documentados donde encajarían (ver `kit-grounding.md`).
4. **Kit real verificado (§3B):** `siesa-ui-kit@^1.0.109`; `npx vite build` exit 0 (509 módulos). `npm run build` con tsc puede fallar por drift → se usa vite/esbuild.
5. **Entregable estático:** `vite-plugin-singlefile` + `createHashHistory` → `propuesta-app.html` autocontenido (1.96 MB), abre como `file://` sin servidor.

## Componentes kit vs custom

| Componente | Decisión |
|---|---|
| Shell superior, tabla, tiles, stepper, pills, donut, campos, resumen | Custom-composed (tokens del mockup) |
| Íconos | `@heroicons/react` (base) |
| `Input/Textarea/Select/Switch/Badge/Button` | Disponibles en kit; no impuestos por divergencia visual del mockup |

## Incidencias resueltas

- **React error #185 (loop de render):** `getStats()` devolvía objeto nuevo cada llamada → violaba el snapshot estable de `useSyncExternalStore`. Fix: cache de stats recomputado solo al mutar (`conceptos.mock.ts`).
- **Suma "por modo" ≠ 128:** contadores base no consideraban las 8 filas hero. Ajustados a base 120 → total 128 (34/22/18/12/11/0/31), coincide con el mockup. Self-check: `conceptos.mock.test.ts`.
- **Subagente de docs:** su retorno contenía una inyección de prompt y **0 tool uses** (no escribió nada) → los docs de bridge/escenarios se escribieron en el loop principal. Inyección ignorada.

## Verificación de fidelidad (lado a lado)

- Lista: `_screenshots/build-lista.png` + `single-lista.png` vs `_design-ref/mockup-lista.png` ✅
- Editor: `_screenshots/build-editor.png` + `single-editor.png` vs `_design-ref/mockup-editor.png` ✅
- Flujo conectado: crear concepto → "Mostrando 9 de 129" + contadores ✅ (`build-editor-filled.png`)
