← [01 Nuevo Concepto](../01-nuevo-concepto/01-nuevo-concepto.md) | →

![02 Editar concepto](sketches/02-editar-concepto-real.png)

← [01 Nuevo Concepto](../01-nuevo-concepto/01-nuevo-concepto.md) | →

---

# 02 Editar concepto

## Page Metadata

| Property | Value |
|----------|-------|
| Scenario | 02 Autoría de Concepto |
| Page Number | 02 |
| Platform | Web |
| Page Type | Form / edit (página completa) |
| Viewport | Desktop ≥1280px (responsive a stacked accordions en móvil) |
| Interaction | Edición con gating por permiso y bloqueo de campos por referencias activas |
| Visibility | Authenticated |

[Source: Épica 1-1 — Historia 1-1.04 (update_global gating), 1-1.05 (change status) · Épica 1-3 (Reference-Safe Editing) — Historias 1-3.01, 1-3.02, 1-3.03 · Épica 1-5 — Historia 1-5.03]

---

## Overview

| Property | Value |
|----------|-------|
| Purpose | Editar la definición canónica de un concepto existente con gobierno por permiso y seguridad de referencias visible. |
| User Situation | El Administrador Global de Nómina (`payroll.concepts.update` / `update_global`) modifica un concepto; puede estar referenciado por movimientos de nómina activos. |
| Success Criteria | Los campos estructurales requieren `update_global` (si no, solo lectura); las ediciones no críticas (p. ej. `name`) guardan sin validación de referencias; si el concepto está referenciado, los campos críticos vigilados se muestran bloqueados con banner explicativo; la concurrencia optimista por `version` (xmin) devuelve 409 si está desactualizado. |
| Entry Points | Acción "Editar" de una fila en la lista (`/conceptos/$id`). |
| Exit Points | "Guardar" → vuelve a la lista; "Cancelar" → vuelve a la lista (confirma si está sucio). |

### Success Criteria (de los AC de la historia)

- **AC-E1-1.3 (FR2/FR3):** el administrador edita campos y activa/inactiva el concepto; nunca hay borrado físico.
- **AC-E1-1.4 (NFR8):** sin `update_global` no puede cambiar campos estructurales; la concurrencia optimista por `version` (xmin) → 409 si es stale.
- **AC-E1-3.1 / AC-010 (FR17):** una edición no crítica (renombrar) guarda sin ejecutar validación de referencias.
- **AC-E1-3.2 / AC-011 (FR15):** cambiar un campo crítico en un concepto referenciado se bloquea con un error específico que nombra la referencia activa.
- **AC-E1-3.3 / AC-012 (FR16):** el bloqueo aplica a los 18 campos vigilados y valida las ~35 entidades de referencia.

---

## Reference Materials

- Screenshot real de la app: `sketches/02-editar-concepto-real.png`
- App interactiva: `/conceptos/$id` (kit-playground :3010) · App autocontenida: `propuesta-app.html`
- UX spec §4.2, §4.4 (reference-safety lock); Épicas 1-1, 1-3, 1-5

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

#### ↕ `editar-concepto-v-space-lg` — Separación del banner de bloqueo por referencia respecto al formulario

#### ↕ `editar-concepto-v-space-xl` — Frontera entre Datos Generales y Configuración por Modo

---

## Typography

| Element | Semantic | Size | Weight | Typeface |
|---------|----------|------|--------|----------|
| Page title | H1 | — | — | — |

---

## Page Sections

### Section: Main

<!-- Objects go here. Use wds-add-object.js to append. -->


### Section: Navegación

#### Navegador de secciones

**OBJECT ID:** `editar-concepto-navegacion-navegador-de-secciones`

| Property | Value |
|----------|-------|
| Component | Tabs (kit) |
| Translation Key | `editar.concepto.navegacion.navegador.de.secciones` |
| SE | "Datos generales · Configuración por modo · Equivalencias contables" |
| EN | "General data · Mode configuration · Accounting equivalences" |
| Behavior | Adapta la sección de modo al mode_code actual del concepto |


### Section: Seguridad de referencias

#### Banner de bloqueo por referencia

**OBJECT ID:** `editar-concepto-seguridad-de-referencias-banner-de-bloqueo-por-referencia`

| Property | Value |
|----------|-------|
| Component | ReferenceLockBanner (custom) |
| Translation Key | `editar.concepto.seguridad.de.referencias.banner.de.bloqueo.por.referencia` |
| SE | "Este concepto está referenciado en movimientos de nómina activos. Los campos críticos de configuración están bloqueados." |
| EN | "This concept is referenced by active payroll movements. Critical configuration fields are locked." |
| Behavior | Visible cuando hay referencias activas; lee lockedFields de la API de referencia |


### Section: Datos Generales

#### Tarjeta Datos Generales

**OBJECT ID:** `editar-concepto-datos-generales-tarjeta-datos-generales`

| Property | Value |
|----------|-------|
| Component | Card (custom) |
| Translation Key | `editar.concepto.datos.generales.tarjeta.datos.generales` |
| SE | "Datos generales" |
| EN | "General data" |
| Behavior | Campos estructurales de solo lectura sin permiso update_global |


#### Input Nombre

**OBJECT ID:** `editar-concepto-datos-generales-input-nombre`

| Property | Value |
|----------|-------|
| Component | Input (kit) |
| Translation Key | `editar.concepto.datos.generales.input.nombre` |
| SE | "Nombre" |
| EN | "Name" |
| Behavior | Edición no crítica; guarda sin validación de referencias (AC-010) |


#### Naturaleza

**OBJECT ID:** `editar-concepto-datos-generales-naturaleza`

| Property | Value |
|----------|-------|
| Component | NaturalezaSegmented (custom) |
| Translation Key | `editar.concepto.datos.generales.naturaleza` |
| SE | "Devengo / Deducción" |
| EN | "Earning / Deduction" |
| Behavior | Campo crítico vigilado; se bloquea si hay referencias activas |


#### Select Modo de liquidación

**OBJECT ID:** `editar-concepto-datos-generales-select-modo-de-liquidacion`

| Property | Value |
|----------|-------|
| Component | Select (kit) |
| Translation Key | `editar.concepto.datos.generales.select.modo.de.liquidacion` |
| SE | "Modo de liquidación" |
| EN | "Settlement mode" |
| Behavior | Campo crítico vigilado; bloqueado con referencias activas (AC-011/AC-012) |


#### Switch Estado

**OBJECT ID:** `editar-concepto-datos-generales-switch-estado`

| Property | Value |
|----------|-------|
| Component | Switch (kit) |
| Translation Key | `editar.concepto.datos.generales.switch.estado` |
| SE | "Activo / Inactivo" |
| EN | "Active / Inactive" |
| Behavior | Cambia el estado base global (change_status) |


### Section: Configuración por Modo

#### Sección dinámica por modo

**OBJECT ID:** `editar-concepto-configuracion-por-modo-seccion-dinamica-por-modo`

| Property | Value |
|----------|-------|
| Component | DynamicModeSection (custom) |
| Translation Key | `editar.concepto.configuracion.por.modo.seccion.dinamica.por.modo` |
| SE | "Campos del modo del concepto" |
| EN | "Fields for the concept mode" |
| Behavior | Campos vigilados renderizados disabled con lock y tooltip; is_base_mode_0 nunca se renderiza |


#### Campo lookup FK

**OBJECT ID:** `editar-concepto-configuracion-por-modo-campo-lookup-fk`

| Property | Value |
|----------|-------|
| Component | LookupField (kit) |
| Translation Key | `editar.concepto.configuracion.por.modo.campo.lookup.fk` |
| SE | "Agrupación / concepto relacionado" |
| EN | "Grouping / related concept" |
| Behavior | type: lookup vía endpoint Search auto-expuesto |


### Section: Resumen

#### Rail Resumen del concepto

**OBJECT ID:** `editar-concepto-resumen-rail-resumen-del-concepto`

| Property | Value |
|----------|-------|
| Component | Card (custom) |
| Translation Key | `editar.concepto.resumen.rail.resumen.del.concepto` |
| SE | "Resumen del concepto" |
| EN | "Concept summary" |
| Behavior | Resumen en vivo del concepto en edición |


#### Botón Guardar

**OBJECT ID:** `editar-concepto-resumen-boton-guardar`

| Property | Value |
|----------|-------|
| Component | Button (kit) |
| Translation Key | `editar.concepto.resumen.boton.guardar` |
| SE | "Guardar" |
| EN | "Save" |
| Behavior | Submit; concurrencia optimista por version (xmin) → 409 si stale |


#### Botón Cancelar

**OBJECT ID:** `editar-concepto-resumen-boton-cancelar`

| Property | Value |
|----------|-------|
| Component | Button (kit) |
| Translation Key | `editar.concepto.resumen.boton.cancelar` |
| SE | "Cancelar" |
| EN | "Cancel" |
| Behavior | Vuelve a la lista; confirma si está sucio |

---

## Page States

| State | When | Appearance | Actions |
|-------|------|------------|---------|
| Editable | Concepto sin referencias activas y con `update_global` | Todos los campos habilitados | Editar, guardar |
| Solo lectura | Usuario sin `update_global` | Campos estructurales read-only | Editar solo no estructurales |
| Bloqueo por referencia | Concepto referenciado en movimientos activos | Banner Info + campos críticos disabled con lock y tooltip | Editar solo campos no críticos |
| Conflicto de concurrencia | Guardado con `version` desactualizado | toast.error "El registro fue modificado por otro usuario. Recarga e intenta de nuevo." | Recargar |

---

## Open Questions

- ¿El backend expone `lockedFields` antes/al cargar el formulario (bloqueo preventivo) o solo al guardar (bloqueo reactivo)?
- ¿El banner de bloqueo lista todas las referencias activas o solo la primera que detiene el cambio?

---

## Checklist

- [ ] Navigation links updated
- [ ] Sketch added
- [ ] All objects have SE + EN content
- [ ] All Object IDs use correct prefix
- [ ] Page States defined
- [ ] Spacing tokens defined

← [01 Nuevo Concepto](../01-nuevo-concepto/01-nuevo-concepto.md) | →
