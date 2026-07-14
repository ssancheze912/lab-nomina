---
type: wds-visual-direction
status: bridged-from-planning
source: siesa-planning-bridge
generated_date: "2026-07-14"
source_files:
  - _bmad-output/planning-artifacts/ux-design-specification.md
  - _siesa-agents/resources/ux-ui/ux-design-specification.md
reference_design:
  - _design-ref/mockup-lista.png
  - _design-ref/mockup-editor.png
---

# Visual Direction — Maestro de Conceptos de Nómina

> Semilla visual para mantener la fidelidad de marca en los prototipos (step-05). Tokens heredados verbatim de la UX spec del feature (§5) y la base corporativa Siesa. Sin overrides específicos del proyecto.

## Color

- **Primario:** `--color-primary-600: #0e79fd` — CTAs, links, focus ring, nav activo.
- **Terciario:** `#154ca9`. **Secundario:** `#000000` (solo marca; nunca como neutral/fondo).
- **Neutrales:** escala `slate.*`.
- **Semánticos:** success `green.500` (Activo, Devengo), warning `amber.500` (aviso de bloqueo por referencia), error `red.500` (validación, destructivo), info `cyan.500` (indicador de override / banners informativos).

## Tipografía

- **Familia:** Inter (`Inter_18pt` — Light 300 / Regular 400 / Bold 700; medium/semibold resuelven a Bold).
- **Escala:** H1 `text-4xl font-bold`, labels de formulario `text-sm font-medium`, body `text-base`. Mínimo 16px; longitud máx. de línea 75ch.

## Espaciado & Layout

- App shell `flex h-screen`; contenido principal `p-6`; secciones de página `space-y-6`; cards `rounded-xl border`.
- Grid de formulario: 2 columnas (`MasterCrud formColumns: 2`).

## Modo oscuro

- Estrategia Tailwind `class` sobre `html` + `next-themes`, default `system`.
- Pares claro/oscuro de la base: superficies `bg-white dark:bg-slate-950`, cards `bg-slate-50 dark:bg-slate-900`, bordes `border-slate-200 dark:border-slate-700`, botón primario `bg-primary-600 dark:bg-primary-600`.
- El prototipo y la implementación DEBEN renderizar correctamente en ambos temas.

## Iconografía & Assets

- Heroicons (primario), Font Awesome 6.5+ (fallback). Tamaños `w-4 h-4` … `w-8 h-8`. Icono de candado en campos bloqueados por referencia; punto info para el indicador de override.
- Logo Siesa SVG (azul/blanco); `react-loading-skeleton` para carga; toasts `sonner` abajo-derecha.

## Component strategy (resumen)

- **siesa-ui-kit primero (P1).** Toda la superficie CRUD la orquesta `MasterCrud` (`navigationType: 'page'`, `activeByCompany: true`, `companyRequired: false`, `formColumns: 2`, `allowDelete: false`).
- **Fallback (P2):** shadcn/ui vía registro MCP solo si falta un primitivo (no anticipado).
- **Custom (P3, MRs de siesa-ui-kit):** `DynamicModeConfigSection`, `NaturalezaSelectBar`, `ReferenceLockBanner` + decorador de campo bloqueado; `ConceptosPrincipal` (Equivalencias Contables) reutilizado legacy o MR.

## Referencia visual

El objetivo visual a replicar son los mockups renderizados en `_design-ref/`:
- `mockup-lista.png` — vista de lista (breadcrumb, título "Conceptos de nómina", badge "Catálogo global · N", búsqueda, "Crear concepto", tabla Código/Nombre/Naturaleza/Modo de liquidación/Estado con badges Devengo/Deducción y Activo/Inactivo).
- `mockup-editor.png` — formulario de autoría (stepper de modo, nav lateral de secciones, card Identificación, panel-resumen a la derecha con estadísticas del catálogo).

[Source: ux-design-specification.md §5, §6; _design-ref/mockup-lista.png; _design-ref/mockup-editor.png]
