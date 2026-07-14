← [01 Nuevo Concepto](../01-nuevo-concepto/01-nuevo-concepto.md) | →

![02 Editar Concepto](sketches/02-editar-concepto-concept.jpg)

← [01 Nuevo Concepto](../01-nuevo-concepto/01-nuevo-concepto.md) | →

---

# 02 Editar Concepto

## Page Metadata

| Property | Value |
|----------|-------|
| Scenario | 02 Autoría de Concepto |
| Page Number | 02 |
| Platform | Web |
| Page Type | Formulario de edición (MasterCrud, navigationType page) |
| Viewport | Desktop ≥1280px (responsive: 1 columna en tablet, acordeones en móvil) |
| Interaction | Editar campos (con bloqueo por referencia), guardar/cancelar; manejo de conflicto de concurrencia |
| Visibility | Authenticated |

---

## Overview

| Property | Value |
|----------|-------|
| Purpose | Editar un concepto existente de forma segura frente a referencias activas y bajo la gobernanza de update_global. |
| User Situation | Andrés (admin global) modifica un concepto; puede estar referenciado por movimientos de nómina activos. |
| Success Criteria | Ediciones no críticas (p. ej. name) guardan sin validación de referencia (AC-010); si el concepto está referenciado, los campos críticos-vigilados se muestran bloqueados con banner y explicación, y cualquier cambio se rechaza con error de referencia específico (AC-011/AC-012); los campos Standard son read-only sin update_global; un guardado con version/xmin obsoleto devuelve 409. |
| Entry Points | Clic en una fila de la Lista de Conceptos. |
| Exit Points | "Guardar cambios" → Lista; "Cancelar" → Lista (confirm si sucio). |

---

## Reference Materials

- [Source: Épica 1-3 / Historias 1-3.01, 1-3.02, 1-3.03 / FR15, FR16, FR17 / AC-010, AC-011, AC-012; Épica 1-1 / Historia 1-1.04 / FR2, FR4 / AC-016; NFR3 (concurrencia xmin)]
- Mockup de referencia: `_design-ref/mockup-editor.png`
- UX spec: `ux-design-specification.md` §4.2, §4.4, §7 (concurrencia)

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
| `02-editar-concepto-v-space-md` | Vertical | space | md | — |

#### ↕ `editar-concepto-v-space-md` — Separación entre el banner de bloqueo por referencia y el formulario

#### ↕ `editar-concepto-v-space-lg` — Separación entre secciones del formulario de edición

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

#### Titulo de edicion

**OBJECT ID:** `editar-concepto-encabezado-titulo-de-edicion`

| Property | Value |
|----------|-------|
| Component | LayoutContent |
| Translation Key | `editar.concepto.encabezado.titulo.de.edicion` |
| SE | "Editar concepto — 0210 Auxilio de transporte" |
| EN | "Edit concept — 0210 Transport subsidy" |
| Behavior | Título con {code} — {name} del concepto en edición |


#### Boton guardar cambios

**OBJECT ID:** `editar-concepto-encabezado-boton-guardar-cambios`

| Property | Value |
|----------|-------|
| Component | Button |
| Translation Key | `editar.concepto.encabezado.boton.guardar.cambios` |
| SE | "Guardar cambios" |
| EN | "Save changes" |
| Behavior | onClick: enviar update; recalcula is_base_mode_0 (AC-016); gated update/update_global |


#### Boton cancelar

**OBJECT ID:** `editar-concepto-encabezado-boton-cancelar`

| Property | Value |
|----------|-------|
| Component | Button |
| Translation Key | `editar.concepto.encabezado.boton.cancelar` |
| SE | "Cancelar" |
| EN | "Cancel" |
| Behavior | onClick: volver a la lista; confirm si sucio |


### Section: Aviso de Referencia

#### Banner de bloqueo por referencia

**OBJECT ID:** `editar-concepto-aviso-de-referencia-banner-de-bloqueo-por-referencia`

| Property | Value |
|----------|-------|
| Component | ReferenceLockBanner (Info) |
| Translation Key | `editar.concepto.aviso.de.referencia.banner.de.bloqueo.por.referencia` |
| SE | "Este concepto está referenciado en movimientos de nómina activos. Los campos críticos de configuración están bloqueados." |
| EN | "This concept is referenced by active payroll movements. Critical configuration fields are locked." |
| Behavior | Visible si el concepto tiene referencias activas; lee lockedFields del chequeo de referencias (AC-011/AC-012) |


### Section: Identificacion

#### Campo Nombre editable

**OBJECT ID:** `editar-concepto-identificacion-campo-nombre-editable`

| Property | Value |
|----------|-------|
| Component | Input |
| Translation Key | `editar.concepto.identificacion.campo.nombre.editable` |
| SE | "Nombre" |
| EN | "Name" |
| Behavior | Edición no crítica; guarda sin validación de referencia (AC-010) |


#### Campo Abreviatura

**OBJECT ID:** `editar-concepto-identificacion-campo-abreviatura`

| Property | Value |
|----------|-------|
| Component | Input |
| Translation Key | `editar.concepto.identificacion.campo.abreviatura` |
| SE | "Abreviatura" |
| EN | "Abbreviation" |
| Behavior | Edición no crítica |


### Section: Clasificacion y Liquidacion

#### Selector de Modo bloqueable

**OBJECT ID:** `editar-concepto-clasificacion-y-liquidacion-selector-de-modo-bloqueable`

| Property | Value |
|----------|-------|
| Component | Select |
| Translation Key | `editar.concepto.clasificacion.y.liquidacion.selector.de.modo.bloqueable` |
| SE | "Modo de liquidación" |
| EN | "Settlement mode" |
| Behavior | Campo crítico; disabled + candado si el concepto está referenciado (AC-011) |


#### Selector de Naturaleza bloqueable

**OBJECT ID:** `editar-concepto-clasificacion-y-liquidacion-selector-de-naturaleza-bloqueable`

| Property | Value |
|----------|-------|
| Component | NaturalezaSelectBar (ButtonGroup) |
| Translation Key | `editar.concepto.clasificacion.y.liquidacion.selector.de.naturaleza.bloqueable` |
| SE | "Devengo / Deducción" |
| EN | "Earning / Deduction" |
| Behavior | Campo crítico; bloqueado si referenciado |


#### Configuracion por modo

**OBJECT ID:** `editar-concepto-clasificacion-y-liquidacion-configuracion-por-modo`

| Property | Value |
|----------|-------|
| Component | DynamicModeConfigSection |
| Translation Key | `editar.concepto.clasificacion.y.liquidacion.configuracion.por.modo` |
| SE | "Configuración por modo" |
| EN | "Mode configuration" |
| Behavior | Se adapta al mode_code actual; campos crítico-vigilados con candado si hay referencia |


#### Campo bloqueado con candado

**OBJECT ID:** `editar-concepto-clasificacion-y-liquidacion-campo-bloqueado-con-candado`

| Property | Value |
|----------|-------|
| Component | Info |
| Translation Key | `editar.concepto.clasificacion.y.liquidacion.campo.bloqueado.con.candado` |
| SE | "Campo bloqueado por referencia activa" |
| EN | "Field locked by active reference" |
| Behavior | Icono de candado + tooltip aria-describedby explicando la restricción |


### Section: Permisos

#### Aviso sin permiso update global

**OBJECT ID:** `editar-concepto-permisos-aviso-sin-permiso-update-global`

| Property | Value |
|----------|-------|
| Component | Info |
| Translation Key | `editar.concepto.permisos.aviso.sin.permiso.update.global` |
| SE | "No tienes permiso para editar los campos estructurales (update_global)." |
| EN | "You lack permission to edit structural fields (update_global)." |
| Behavior | Campos Standard read-only si falta payroll.concepts.update_global (FR2) |


### Section: Retroalimentacion

#### Toast de error por referencia

**OBJECT ID:** `editar-concepto-retroalimentacion-toast-de-error-por-referencia`

| Property | Value |
|----------|-------|
| Component | Toast |
| Translation Key | `editar.concepto.retroalimentacion.toast.de.error.por.referencia` |
| SE | "No se puede cambiar: el concepto está referenciado en ParametrosNomina." |
| EN | "Cannot change: concept referenced in ParametrosNomina." |
| Behavior | Server 409/422 con referencia específica (AC-011) |


#### Mensaje de conflicto de concurrencia

**OBJECT ID:** `editar-concepto-retroalimentacion-mensaje-de-conflicto-de-concurrencia`

| Property | Value |
|----------|-------|
| Component | Info |
| Translation Key | `editar.concepto.retroalimentacion.mensaje.de.conflicto.de.concurrencia` |
| SE | "El registro fue modificado por otro usuario. Recarga e intenta de nuevo." |
| EN | "The record was modified by another user. Reload and try again." |
| Behavior | version/xmin obsoleto → 409 Conflict |


#### Toast de exito

**OBJECT ID:** `editar-concepto-retroalimentacion-toast-de-exito`

| Property | Value |
|----------|-------|
| Component | Toast |
| Translation Key | `editar.concepto.retroalimentacion.toast.de.exito` |
| SE | "Datos guardados correctamente" |
| EN | "Data saved successfully" |
| Behavior | Al guardar con éxito |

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

← [01 Nuevo Concepto](../01-nuevo-concepto/01-nuevo-concepto.md) | →
