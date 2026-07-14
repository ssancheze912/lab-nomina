# Design Log — Maestro de Conceptos de Nómina

## Current

| Campo | Valor |
|---|---|
| Fase actual | Phase 4 completa → siguiente: Phase 5 (Kit warm-up step-02b + render de prototipos step-05, loop principal) |
| Última actualización | 2026-07-14 |
| Alcance | feat-1 · pantallas: Lista de conceptos, Nuevo concepto, Editar concepto, Estado por empresa |

## History

- **2026-07-14 — step-02 (Puente estratégico).** Generados desde planning: Product Brief, Trigger Map + 2 personas (Andrés / Camila) + feature-impact, visual-direction, outline. Mockups de referencia copiados a `_design-ref/` y registrados en el outline (`reference_design`).
- **2026-07-14 — step-03 (Escenarios & páginas).** 3 escenarios / 4 páginas creados vía scaffold scripts. Navegación cableada (`wds-nav --all`).
- **2026-07-14 — step-04 (Page specs).** Objetos mapeados a siesa-ui-kit + spacing + trazabilidad a épicas/historias/FR + Success Criteria desde AC. `wds-validate --all` = 0 errores.

## Component decisions

| Necesidad | Decisión | Origen |
|---|---|---|
| CRUD completo (lista, búsqueda, filtros, contenedor de formulario) | `MasterCrud` | kit |
| Selección de FK | `LookupField` | kit |
| Sección de modo dinámica | `DynamicModeConfigSection` | custom (MR siesa-ui-kit) |
| SelectBar de Naturaleza con auto-lock | `NaturalezaSelectBar` | custom (MR) |
| Banner + campos bloqueados por referencia | `ReferenceLockBanner` | custom (MR) |
| Equivalencias Contables | `ConceptosPrincipal` | reuse legacy (o MR si no reutilizable) |

## Notes / Assumptions

- ⚠️ `_kit-playground/kit-grounding.md` (step-02b) aún no existe al ejecutar 02-04; nombres de componente tomados de `ux-design-specification.md §6` + `component-mapping.csv`. Cuando exista el grounding, éste manda (p. ej. `ContentLayout` sobre `LayoutContent`).
- ⚠️ El mockup de referencia refina el naming de secciones del formulario (Identificación / Clasificación y liquidación / Personalización del concepto / Estado por empresa + stepper + panel-resumen) vs. la UX spec (Datos Generales / Configuración por Modo / Equivalencias Contables). El prototipo replica el mockup.
