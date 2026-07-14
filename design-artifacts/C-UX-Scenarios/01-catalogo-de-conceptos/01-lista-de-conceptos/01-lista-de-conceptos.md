← | →

![01 Lista de conceptos](sketches/01-lista-de-conceptos-real.png)

← | →

---

# 01 Lista de conceptos

## Page Metadata

| Property | Value |
|----------|-------|
| Scenario | 01 Catálogo de Conceptos |
| Page Number | 01 |
| Platform | Web |
| Page Type | List / index (MasterCrud) |
| Viewport | Desktop ≥1280px (responsive a tablet/móvil) |
| Interaction | Búsqueda, filtros, paginación, navegación por fila |
| Visibility | Authenticated |

[Source: Épica 1-5 (Dynamic Form, List & Lookups) — Historias 1-5.01, 1-5.02 · Épica 1-4 (Per-Company IsActive Overrides) — Historia 1-4.04]

---

## Overview

| Property | Value |
|----------|-------|
| Purpose | Navegar el catálogo global de conceptos de nómina con búsqueda, filtros y estado resuelto por compañía. |
| User Situation | Un usuario autenticado (Administrador Global o usuario con contexto de compañía) necesita encontrar un concepto o ver el estado del catálogo. |
| Success Criteria | La lista muestra Código, Nombre, Naturaleza, Modo, Abreviatura y Estado ordenados por `code` ascendente; el usuario puede buscar por código/nombre/abreviatura y filtrar por naturaleza, modo y estado; las filas cuyo estado proviene de un override de compañía muestran el indicador "Override de empresa"; las heredadas del base global no muestran indicador. |
| Entry Points | Rail de navegación → módulo "Nómina" → "Maestro de Conceptos" (`/conceptos`). |
| Exit Points | "Crear concepto" → `/conceptos/nuevo`; acción "Editar" de fila → `/conceptos/$id`. |

### Success Criteria (de los AC de la historia)

- **AC-E1-5.1 / FR21:** la lista muestra las seis columnas (Código, Nombre, Naturaleza, Modo, Abreviatura, Estado) ordenadas por `code` ascendente, con indicador de override de empresa.
- **FR23:** búsqueda de texto libre por `code`/`name`/`abbreviation` y filtros por `nature_type`, `mode_code`, `is_active`, con estado en URL params.
- **AC-E1-4.4 / AC-015:** el estado de cada concepto se resuelve por compañía (override si existe, si no el base global); las filas con override son distinguibles de las heredadas.

---

## Reference Materials

- Screenshot real de la app: `sketches/01-lista-de-conceptos-real.png`
- App interactiva: `/conceptos` (kit-playground :3010) · App autocontenida: `propuesta-app.html`
- UX spec §3 (List, Search & Filters); Épicas 1-5, 1-4

---

## Layout Structure

```
+---------------------------+
|         Header            |
+---------------------------+
|                           |
|         Content           |
|                           |
+---------------------------+
|         Footer            |
+---------------------------+
```

---

## Spacing

| Token | Direction | Type | Size | Reason |
|-------|-----------|------|------|--------|
| `01-lista-de-conceptos-v-space-md` | Vertical | space | md | — |

#### ↕ `lista-de-conceptos-v-space-lg` — Separación entre la barra de búsqueda/filtros y la tabla de resultados

#### ↕ `lista-de-conceptos-v-separator-md` — Divisor entre filas de la tabla del catálogo

---

## Typography

| Element | Semantic | Size | Weight | Typeface |
|---------|----------|------|--------|----------|
| Page title | H1 | — | — | — |

---

## Page Sections

### Section: Main

<!-- Objects go here. Use wds-add-object.js to append. -->


### Section: Catálogo

#### MasterCrud Conceptos

**OBJECT ID:** `lista-de-conceptos-catalogo-mastercrud-conceptos`

| Property | Value |
|----------|-------|
| Component | MasterCrud (kit) |
| Translation Key | `lista.de.conceptos.catalogo.mastercrud.conceptos` |
| SE | "Maestro de Conceptos" |
| EN | "Concepts Master" |
| Behavior | Orquesta lista, búsqueda, filtros y paginación; navigationType: page, activeByCompany: true, allowDelete: false |


#### Búsqueda

**OBJECT ID:** `lista-de-conceptos-catalogo-busqueda`

| Property | Value |
|----------|-------|
| Component | Input (kit, dentro de MasterCrud) |
| Translation Key | `lista.de.conceptos.catalogo.busqueda` |
| SE | "Buscar por código, nombre o abreviatura" |
| EN | "Search by code, name or abbreviation" |
| Behavior | Debounced; match parcial en code/name/abbreviation; estado en URL params |


#### Filtro Naturaleza

**OBJECT ID:** `lista-de-conceptos-catalogo-filtro-naturaleza`

| Property | Value |
|----------|-------|
| Component | Select (kit) |
| Translation Key | `lista.de.conceptos.catalogo.filtro.naturaleza` |
| SE | "Naturaleza: Todas / Devengo / Deducción" |
| EN | "Nature: All / Earning / Deduction" |
| Behavior | Filtra por nature_type |


#### Filtro Modo

**OBJECT ID:** `lista-de-conceptos-catalogo-filtro-modo`

| Property | Value |
|----------|-------|
| Component | Select (kit) |
| Translation Key | `lista.de.conceptos.catalogo.filtro.modo` |
| SE | "Modo: Todos + valores de ConceptsModeCodeEnum" |
| EN | "Mode: All + ConceptsModeCodeEnum values" |
| Behavior | Filtra por mode_code |


#### Filtro Estado

**OBJECT ID:** `lista-de-conceptos-catalogo-filtro-estado`

| Property | Value |
|----------|-------|
| Component | Control segmentado (custom) |
| Translation Key | `lista.de.conceptos.catalogo.filtro.estado` |
| SE | "Estado: Activo / Inactivo / Todos" |
| EN | "Status: Active / Inactive / All" |
| Behavior | Filtra por is_active resuelto por compañía |


#### Botón Crear concepto

**OBJECT ID:** `lista-de-conceptos-catalogo-boton-crear-concepto`

| Property | Value |
|----------|-------|
| Component | Button (kit) |
| Translation Key | `lista.de.conceptos.catalogo.boton.crear.concepto` |
| SE | "Crear concepto" |
| EN | "Create concept" |
| Behavior | globalAction de MasterCrud → navega a /conceptos/nuevo |


#### Badge Naturaleza

**OBJECT ID:** `lista-de-conceptos-catalogo-badge-naturaleza`

| Property | Value |
|----------|-------|
| Component | Badge (kit) |
| Translation Key | `lista.de.conceptos.catalogo.badge.naturaleza` |
| SE | "Devengo / Deducción" |
| EN | "Earning / Deduction" |
| Behavior | Color por nature_type |


#### Badge Estado

**OBJECT ID:** `lista-de-conceptos-catalogo-badge-estado`

| Property | Value |
|----------|-------|
| Component | Badge (kit) |
| Translation Key | `lista.de.conceptos.catalogo.badge.estado` |
| SE | "Activo / Inactivo" |
| EN | "Active / Inactive" |
| Behavior | Verde Activo / slate Inactivo |


#### Indicador Override

**OBJECT ID:** `lista-de-conceptos-catalogo-indicador-override`

| Property | Value |
|----------|-------|
| Component | Info / Badge (kit) |
| Translation Key | `lista.de.conceptos.catalogo.indicador.override` |
| SE | "Override de empresa" |
| EN | "Company override" |
| Behavior | Marca filas cuyo estado proviene de concepts_overrides (no del base global) |


#### Acción Editar

**OBJECT ID:** `lista-de-conceptos-catalogo-accion-editar`

| Property | Value |
|----------|-------|
| Component | MasterCrud row action (kit) |
| Translation Key | `lista.de.conceptos.catalogo.accion.editar` |
| SE | "Editar" |
| EN | "Edit" |
| Behavior | Acción por fila → navega a /conceptos/$id |

---

## Page States

| State | When | Appearance | Actions |
|-------|------|------------|---------|
| Loading | Al cargar | Filas skeleton (react-loading-skeleton) | — |
| Default | Con datos | Tabla con 6 columnas ordenada por `code` | Buscar, filtrar, crear, editar |
| Empty | Sin coincidencias | "No hay conceptos que coincidan con los filtros." | Limpiar filtros |
| Con override | Fila con override de compañía | Indicador "Override de empresa" en la celda Estado | Editar |

---

## Open Questions

- ¿El filtro Estado tri-estado debe persistir por usuario (preset con `FormCacheSelector`) o solo en URL params?
- ¿El indicador de override se muestra como dot con tooltip o como tag textual permanente en la celda?

---

## Checklist

- [ ] Navigation links updated
- [ ] Sketch added
- [ ] All objects have SE + EN content
- [ ] All Object IDs use correct prefix
- [ ] Page States defined
- [ ] Spacing tokens defined

← | →
