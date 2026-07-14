← | →

![01 Lista de Conceptos](sketches/01-lista-de-conceptos-concept.jpg)

← | →

---

# 01 Lista de Conceptos

## Page Metadata

| Property | Value |
|----------|-------|
| Scenario | 01 Catálogo de Conceptos |
| Page Number | 01 |
| Platform | Web |
| Page Type | Lista / Maestro (MasterCrud) |
| Viewport | Desktop ≥1280px (responsive a tablet/móvil) |
| Interaction | Buscar, filtrar, ordenar y navegar a crear/editar |
| Visibility | Authenticated |

---

## Overview

| Property | Value |
|----------|-------|
| Purpose | Explorar y buscar el catálogo global de conceptos de nómina con el estado resuelto por compañía. |
| User Situation | Andrés (admin global) o Camila (contexto de compañía) necesita ubicar/revisar conceptos antes de crear, editar o activar. |
| Success Criteria | La lista muestra Código, Nombre, Naturaleza, Modo de liquidación, Abreviatura y Estado (con indicador de override), ordenada por código asc; permite buscar por código/nombre/abreviatura y filtrar por naturaleza/modo/estado; el estado se resuelve override-luego-base para la compañía activa. |
| Entry Points | NavigationRail → módulo Nómina → "Maestro de Conceptos". |
| Exit Points | "Crear concepto" → Nuevo Concepto; clic en fila → Editar Concepto. |

---

## Reference Materials

- [Source: Épica 1-5 / Historias 1-5.01, 1-5.02 / FR21, FR22, FR23; Épica 1-4 / AC-015]
- Mockup de referencia: `_design-ref/mockup-lista.png`
- UX spec: `ux-design-specification.md` §3 (Lista, búsqueda y filtros)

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

#### ↕ `lista-de-conceptos-v-space-lg` — Separación entre el encabezado con acciones y la tabla

#### ↕ `lista-de-conceptos-h-space-md` — Ritmo horizontal entre los controles de búsqueda y filtros

---

## Typography

| Element | Semantic | Size | Weight | Typeface |
|---------|----------|------|--------|----------|
| Page title | H1 | — | — | — |

---

## Page Sections

### Section: Main

<!-- Objects go here. Use wds-add-object.js to append. -->


### Section: Encabezado

#### Titulo de la pagina

**OBJECT ID:** `lista-de-conceptos-encabezado-titulo-de-la-pagina`

| Property | Value |
|----------|-------|
| Component | LayoutContent |
| Translation Key | `lista.de.conceptos.encabezado.titulo.de.la.pagina` |
| SE | "Conceptos de nómina" |
| EN | "Payroll concepts" |
| Behavior | Título H1 en el toolbar de la vista de contenido |


#### Indicador de catalogo global

**OBJECT ID:** `lista-de-conceptos-encabezado-indicador-de-catalogo-global`

| Property | Value |
|----------|-------|
| Component | Badge |
| Translation Key | `lista.de.conceptos.encabezado.indicador.de.catalogo.global` |
| SE | "Catálogo global · 128" |
| EN | "Global catalog · 128" |
| Behavior | Muestra el alcance global y el conteo total del catálogo |


#### Boton crear concepto

**OBJECT ID:** `lista-de-conceptos-encabezado-boton-crear-concepto`

| Property | Value |
|----------|-------|
| Component | Button |
| Translation Key | `lista.de.conceptos.encabezado.boton.crear.concepto` |
| SE | "Crear concepto" |
| EN | "Create concept" |
| Behavior | onClick: navegar a /nomina/conceptos/nuevo; gated por payroll.concepts.create |


### Section: Busqueda y Filtros

#### Campo de busqueda

**OBJECT ID:** `lista-de-conceptos-busqueda-y-filtros-campo-de-busqueda`

| Property | Value |
|----------|-------|
| Component | Input |
| Translation Key | `lista.de.conceptos.busqueda.y.filtros.campo.de.busqueda` |
| SE | "Buscar por código, nombre o abreviatura" |
| EN | "Search by code, name or abbreviation" |
| Behavior | Debounced; coincidencia parcial en code/name/abbreviation; estado en URL |


#### Filtro Naturaleza

**OBJECT ID:** `lista-de-conceptos-busqueda-y-filtros-filtro-naturaleza`

| Property | Value |
|----------|-------|
| Component | Select |
| Translation Key | `lista.de.conceptos.busqueda.y.filtros.filtro.naturaleza` |
| SE | "Naturaleza: Todas / Devengo / Deducción" |
| EN | "Nature: All / Earning / Deduction" |
| Behavior | Filtra por nature_type |


#### Filtro Modo

**OBJECT ID:** `lista-de-conceptos-busqueda-y-filtros-filtro-modo`

| Property | Value |
|----------|-------|
| Component | Select |
| Translation Key | `lista.de.conceptos.busqueda.y.filtros.filtro.modo` |
| SE | "Modo: Todos + etiquetas de ConceptsModeCodeEnum" |
| EN | "Mode: All + ConceptsModeCodeEnum labels" |
| Behavior | Filtra por mode_code |


#### Filtro Estado

**OBJECT ID:** `lista-de-conceptos-busqueda-y-filtros-filtro-estado`

| Property | Value |
|----------|-------|
| Component | ButtonGroup |
| Translation Key | `lista.de.conceptos.busqueda.y.filtros.filtro.estado` |
| SE | "Estado: Activo / Inactivo / Todos" |
| EN | "Status: Active / Inactive / All" |
| Behavior | Filtra por is_active resuelto por compañía |


### Section: Tabla de Conceptos

#### Tabla CRUD de conceptos

**OBJECT ID:** `lista-de-conceptos-tabla-de-conceptos-tabla-crud-de-conceptos`

| Property | Value |
|----------|-------|
| Component | MasterCrud |
| Translation Key | `lista.de.conceptos.tabla.de.conceptos.tabla.crud.de.conceptos` |
| SE | "Conceptos" |
| EN | "Concepts" |
| Behavior | navigationType page, activeByCompany true, companyRequired false, allowDelete false; orden por code asc; fila onClick abre editar |


#### Columna Codigo

**OBJECT ID:** `lista-de-conceptos-tabla-de-conceptos-columna-codigo`

| Property | Value |
|----------|-------|
| Component | Table |
| Translation Key | `lista.de.conceptos.tabla.de.conceptos.columna.codigo` |
| SE | "Código" |
| EN | "Code" |
| Behavior | Monospace, texto primario |


#### Columna Nombre

**OBJECT ID:** `lista-de-conceptos-tabla-de-conceptos-columna-nombre`

| Property | Value |
|----------|-------|
| Component | Table |
| Translation Key | `lista.de.conceptos.tabla.de.conceptos.columna.nombre` |
| SE | "Nombre" |
| EN | "Name" |
| Behavior | Texto |


#### Chip Naturaleza

**OBJECT ID:** `lista-de-conceptos-tabla-de-conceptos-chip-naturaleza`

| Property | Value |
|----------|-------|
| Component | Badge |
| Translation Key | `lista.de.conceptos.tabla.de.conceptos.chip.naturaleza` |
| SE | "Devengo / Deducción" |
| EN | "Earning / Deduction" |
| Behavior | Badge verde Devengo / rojo Deducción según nature_type |


#### Columna Modo de liquidacion

**OBJECT ID:** `lista-de-conceptos-tabla-de-conceptos-columna-modo-de-liquidacion`

| Property | Value |
|----------|-------|
| Component | Table |
| Translation Key | `lista.de.conceptos.tabla.de.conceptos.columna.modo.de.liquidacion` |
| SE | "Modo de liquidación" |
| EN | "Settlement mode" |
| Behavior | Etiqueta de ConceptsModeCodeEnum |


#### Chip Estado con indicador override

**OBJECT ID:** `lista-de-conceptos-tabla-de-conceptos-chip-estado-con-indicador-override`

| Property | Value |
|----------|-------|
| Component | Badge |
| Translation Key | `lista.de.conceptos.tabla.de.conceptos.chip.estado.con.indicador.override` |
| SE | "Activo / Inactivo · Override de empresa" |
| EN | "Active / Inactive · Company override" |
| Behavior | Badge Activo (verde) / Inactivo (slate); indicador Info en filas con override de compañía (AC-015) |


#### Paginacion

**OBJECT ID:** `lista-de-conceptos-tabla-de-conceptos-paginacion`

| Property | Value |
|----------|-------|
| Component | Pagination |
| Translation Key | `lista.de.conceptos.tabla.de.conceptos.paginacion` |
| SE | "Mostrando 8 de 128 conceptos" |
| EN | "Showing 8 of 128 concepts" |
| Behavior | Paginación provista por MasterCrud |


### Section: Estados

#### Estado vacio

**OBJECT ID:** `lista-de-conceptos-estados-estado-vacio`

| Property | Value |
|----------|-------|
| Component | Info |
| Translation Key | `lista.de.conceptos.estados.estado.vacio` |
| SE | "No hay conceptos que coincidan con los filtros." |
| EN | "No concepts match the filters." |
| Behavior | Se muestra cuando la lista filtrada está vacía |

---

## Page States

| State | When | Appearance | Actions |
|-------|------|------------|---------|
| Default | On load | — | — |

---

## Open Questions

- —

---

## Checklist

- [ ] Navigation links updated
- [ ] Sketch added
- [ ] All objects have SE + EN content
- [ ] All Object IDs use correct prefix
- [ ] Page States defined
- [ ] Spacing tokens defined

← | →
