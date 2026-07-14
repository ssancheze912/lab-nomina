← | →

![01 Estado por Empresa](sketches/01-estado-por-empresa-concept.jpg)

← | →

---

# 01 Estado por Empresa

## Page Metadata

| Property | Value |
|----------|-------|
| Scenario | 03 Vínculo por Compañía |
| Page Number | 01 |
| Platform | Web |
| Page Type | Lista con acción de activación por compañía (MasterCrud, activeByCompany) |
| Viewport | Desktop ≥1280px (responsive a tablet/móvil) |
| Interaction | Seleccionar compañía, activar/desactivar por fila, confirmar desactivación |
| Visibility | Authenticated |

---

## Overview

| Property | Value |
|----------|-------|
| Purpose | Permitir a la usuaria de compañía activar/desactivar conceptos solo para su empresa, sin tocar la definición global ni otras compañías. |
| User Situation | Camila (contexto de compañía) ajusta el conjunto de conceptos activos de su empresa. |
| Success Criteria | Activar un concepto lo activa solo para esa compañía (AC-013); desactivar no afecta a otras compañías (AC-014); cuando no hay override propio se ve el estado base global, y cuando lo hay, el valor propio (FR20); la lista muestra el estado correctamente resuelto para la compañía con indicador de override (AC-015). |
| Entry Points | NavigationRail → Nómina → "Maestro de Conceptos" (contexto de compañía). |
| Exit Points | Permanece en la vista tras cada toggle; toast de confirmación. |

---

## Reference Materials

- [Source: Épica 1-4 / Historias 1-4.02, 1-4.03, 1-4.04 / FR18, FR19, FR20, FR22 / AC-013, AC-014, AC-015; RBAC payroll.concepts.assign]
- Mockup de referencia: `_design-ref/mockup-lista.png` (estado por fila + indicador de override)
- UX spec: `ux-design-specification.md` §3.1 (indicador de override), §4.7 (gestión por compañía)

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
| `01-estado-por-empresa-v-space-md` | Vertical | space | md | — |

#### ↕ `estado-por-empresa-v-space-md` — Separación entre el selector de compañía y la tabla de conceptos

#### ↕ `estado-por-empresa-h-space-md` — Ritmo horizontal entre el estado y las acciones por fila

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

**OBJECT ID:** `estado-por-empresa-encabezado-titulo-de-la-pagina`

| Property | Value |
|----------|-------|
| Component | LayoutContent |
| Translation Key | `estado.por.empresa.encabezado.titulo.de.la.pagina` |
| SE | "Estado por empresa" |
| EN | "Company status" |
| Behavior | Vista en contexto de una compañía específica |


#### Selector de compania

**OBJECT ID:** `estado-por-empresa-encabezado-selector-de-compania`

| Property | Value |
|----------|-------|
| Component | Select |
| Translation Key | `estado.por.empresa.encabezado.selector.de.compania` |
| SE | "Empresa" |
| EN | "Company" |
| Behavior | MasterCrud activeByCompany; define el scope de compañía que resuelve el estado |


### Section: Lista con Toggle

#### Tabla de conceptos por compania

**OBJECT ID:** `estado-por-empresa-lista-con-toggle-tabla-de-conceptos-por-compania`

| Property | Value |
|----------|-------|
| Component | MasterCrud |
| Translation Key | `estado.por.empresa.lista.con.toggle.tabla.de.conceptos.por.compania` |
| SE | "Conceptos" |
| EN | "Concepts" |
| Behavior | Lista resuelta override-luego-base para la compañía activa (AC-015) |


#### Indicador de override

**OBJECT ID:** `estado-por-empresa-lista-con-toggle-indicador-de-override`

| Property | Value |
|----------|-------|
| Component | Badge |
| Translation Key | `estado.por.empresa.lista.con.toggle.indicador.de.override` |
| SE | "Override de empresa" |
| EN | "Company override" |
| Behavior | Marca en filas cuyo estado viene de un override; heredadas del global sin marca (FR20/FR22) |


#### Toggle de activacion por fila

**OBJECT ID:** `estado-por-empresa-lista-con-toggle-toggle-de-activacion-por-fila`

| Property | Value |
|----------|-------|
| Component | Switch |
| Translation Key | `estado.por.empresa.lista.con.toggle.toggle.de.activacion.por.fila` |
| SE | "Activo / Inactivo" |
| EN | "Active / Inactive" |
| Behavior | Escribe concepts_overrides(concepts_id, company_id, is_active) solo para la compañía activa (AC-013/AC-014) |


#### Acciones por fila

**OBJECT ID:** `estado-por-empresa-lista-con-toggle-acciones-por-fila`

| Property | Value |
|----------|-------|
| Component | Dropdown |
| Translation Key | `estado.por.empresa.lista.con.toggle.acciones.por.fila` |
| SE | "Activar para mi empresa / Desactivar para mi empresa" |
| EN | "Activate for my company / Deactivate for my company" |
| Behavior | MasterCrud extra actions; gated por payroll.concepts.assign |


### Section: Confirmaciones

#### Dialogo confirmar desactivacion

**OBJECT ID:** `estado-por-empresa-confirmaciones-dialogo-confirmar-desactivacion`

| Property | Value |
|----------|-------|
| Component | Alert Dialog |
| Translation Key | `estado.por.empresa.confirmaciones.dialogo.confirmar.desactivacion` |
| SE | "¿Desactivar este concepto para tu empresa?" |
| EN | "Deactivate this concept for your company?" |
| Behavior | Confirm con texto de consecuencia antes de desactivar (AC-014) |


### Section: Retroalimentacion

#### Toast de exito

**OBJECT ID:** `estado-por-empresa-retroalimentacion-toast-de-exito`

| Property | Value |
|----------|-------|
| Component | Toast |
| Translation Key | `estado.por.empresa.retroalimentacion.toast.de.exito` |
| SE | "Estado actualizado para tu empresa." |
| EN | "Status updated for your company." |
| Behavior | Tras activar/desactivar sin afectar a otras compañías |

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
