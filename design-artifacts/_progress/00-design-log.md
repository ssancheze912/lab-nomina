# WDS Design Log — Dev (Maestro de Conceptos de Nómina)

Project-wide progress. Source: `siesa-planning-bridge` (WDS v6). Updated each session.

## Current

| Field | Value |
|---|---|
| **Phase** | 3 & 4 complete — UX Scenarios + Page Specs (WDS steps 03/04/06) |
| **Status** | Complete — `wds-validate --all` = 0 errores; índice y handoff generados |
| **Next action** | Handoff a diseño: revisar en :3010 / `propuesta-app.html` e iterar page-specs con feedback |
| **Owner** | Freya |
| **Model** | Opus (headless sub-agent) |

## Phase history

| Phase | Name | Status | Artifacts |
|---|---|---|---|
| 1 | Product Brief | complete | `A-Product-Brief/product-brief.md`, `A-Product-Brief/visual-direction.md` |
| 2 | Trigger Map | complete | `B-Trigger-Map/trigger-map.md`, `01-persona-andres-el-administrador-de-nomina.md`, `02-persona-camila-con-contexto-de-compania.md`, `feature-impact.md` |
| 3 | UX Scenarios | complete | `C-UX-Scenarios/` — 3 escenarios, 4 páginas (scaffold WDS) |
| 4 | UX Design | complete | Page-specs con objetos mapeados a siesa-ui-kit + `proposal-index.md` |

## Sesión 2026-07-13 — WDS steps 03 / 04 / 06 (headless)

**Qué se renderizó** (escenarios/páginas generados solo con scripts scaffold WDS, `--output design-artifacts`):

| Escenario | Página | Ruta app | Origen |
|---|---|---|---|
| 01 Catálogo de Conceptos | 01 Lista de conceptos | `/conceptos` | Épica 1-5 / 1-4 |
| 02 Autoría de Concepto | 01 Nuevo concepto | `/conceptos/nuevo` | Épica 1-1 / 1-2 / 1-5 |
| 02 Autoría de Concepto | 02 Editar concepto | `/conceptos/$id` | Épica 1-1 / 1-3 / 1-5 |
| 03 Vínculo por Compañía | 01 Estado por empresa | `/conceptos/$id` (panel) | Épica 1-4 |

- Screenshots reales copiados a `sketches/<page-slug>-real.png` de cada página; referencias `![]` actualizadas.
- Trazabilidad `[Source: Épica X / Historia Y]` y Success Criteria (de los AC) añadidos a cada page-spec.
- Navegación cableada (`wds-nav --all`); spacing clave añadido por página.
- `proposal-index.md` creado desde plantilla (enlaces a :3010 y `propuesta-app.html`, miniaturas, componentes, trazabilidad, preguntas abiertas).
- **`wds-validate --all` = 0 errores, 0 warnings.**

**Componentes custom creados (gaps de siesa-ui-kit):** `Card`, `NaturalezaSegmented`, `DynamicModeSection`, `ReferenceLockBanner`, `CompanyLinkPanel`. Todo lo demás mapea a componentes reales del kit (`MasterCrud`, `Input`, `Select`, `Switch`, `Textarea`, `LookupField`, `Badge`, `Info`, `Button`, `Tabs`, `Table`, `Pagination`).

**Épicas sin página (soporte backend):** 1-2 (validación), 1-3 (ref-safe, reflejada en el bloqueo de campos de "Editar concepto"), 1-6 (proyección/eventos).

**Preguntas abiertas:** persistencia del filtro Estado; forma del indicador de override; reuso de `ConceptosPrincipal` (Equivalencias Contables); si `lockedFields` es preventivo o reactivo; alcance de "Vincular/Desvincular todas"; discrepancia de color primary `#2563eb` (mockup) vs `#0e79fd` (base corporativa) — confirmar con brand.

## Sesión 2026-07-13 (cont.) — Fidelity rework al mockup

Feedback del usuario: "la propuesta no se parece al mockup `Maestro de conceptos - Siesa v5.html`". Se renderizó el mockup original (headless Chrome + puppeteer-core) para obtener el diseño real y se reescribió la capa de presentación para replicarlo:

- **Shell:** reemplazado `LayoutBase` (rail lateral) por `AppShell` custom = **barra superior** (☰ + logo Siesa + "Nómina Business" + buscador global + usuario/versión), sin rail — como el mockup.
- **Lista:** reemplazado `MasterCrud` por **tabla custom** (breadcrumb, título + pill "Catálogo global · 128", buscador + "Crear concepto", headers gris mayúscula, pills Naturaleza verde/rojo + Estado azul/gris, footer "Mostrando N de 128").
- **Editor:** añadidos iconos a las 4 tarjetas-contexto, chevrons en secciones y la sección "POR MODO DE LIQUIDACIÓN" (barras) en la card del donut.
- **Causa raíz del "sin estilos":** los 287 `var(--token)` del mockup no estaban definidos en la app → se extrajo el bloque `:root` de tokens del mockup a `src/styles/tokens.css` y se importó en `index.css`.
- Verificado: `tsc -b` + `vite build` exit 0; single-file `propuesta-app.html` regenerado; screenshots (`sketches/`) actualizados a la versión fiel; `wds-validate --all` = 0 errores.
- **Cambio de componente:** la lista ya NO usa `MasterCrud` (tabla custom para fidelidad). Diferencia menor pendiente: el usuario del top bar muestra "Administrador" (auth mock) en vez de "Laura Gómez".

## Notes

- Bridge artifacts derived from existing planning artifacts (`_bmad-output/planning-artifacts/`) — no net-new strategy invented.
- Visual tokens extracted from decoded mockup `template.html` (primary `#2563eb`) and the Siesa corporate base UX spec. ⚠️ Primary-blue value differs from base spec `#0e79fd` — confirm with brand.
- Scope: épicas 1-1..1-6; component system `siesa-ui-kit` first.

_Log initialized 2026-07-13 by the wds-visual-proposals bridge (step-02)._
