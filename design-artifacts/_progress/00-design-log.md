# Design Log — WDS Visual Proposals · Maestro de Conceptos de Nómina

Fecha: 2026-07-14 · Rama: `planning` (Phase 2).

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
