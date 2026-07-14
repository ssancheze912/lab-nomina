← | [02 Editar Concepto →](../02-editar-concepto/02-editar-concepto.md)

![01 Nuevo concepto](sketches/01-nuevo-concepto-real.png)

← | [02 Editar Concepto →](../02-editar-concepto/02-editar-concepto.md)

---

# 01 Nuevo concepto

## Page Metadata

| Property | Value |
|----------|-------|
| Scenario | 02 Autoría de Concepto |
| Page Number | 01 |
| Platform | Web |
| Page Type | Form / create (página completa) |
| Viewport | Desktop ≥1280px (responsive a stacked accordions en móvil) |
| Interaction | Formulario guiado con disclosure progresivo por modo |
| Visibility | Authenticated |

[Source: Épica 1-1 (Concept CRUD & Global Master Foundation) — Historia 1-1.03 · Épica 1-5 — Historia 1-5.03, 1-5.04 · Épica 1-2 (Business-Rule Validation) — reflejo en UI de 1-2.01, 1-2.03, 1-2.04]

---

## Overview

| Property | Value |
|----------|-------|
| Purpose | Crear la definición canónica global de un concepto de nómina con un formulario guiado y disclosure progresivo por modo. |
| User Situation | El Administrador Global de Nómina (permiso `payroll.concepts.create`) da de alta un concepto nuevo en el catálogo del tenant. |
| Success Criteria | "Datos Generales" siempre visible; "Configuración por Modo" muestra solo los campos del `mode_code`/`nature_type` actual y recomputa al cambiar; los modos earning-only/deduction-only auto-fijan y deshabilitan la Naturaleza; `is_base_mode_0` nunca se renderiza; al guardar retorna HTTP 201 y toast "Datos guardados correctamente". |
| Entry Points | Botón "Crear concepto" en la lista (`/conceptos` → `/conceptos/nuevo`). |
| Exit Points | "Guardar" → vuelve a la lista; "Cancelar" → vuelve a la lista (confirma si está sucio). |

### Success Criteria (de los AC de la historia)

- **AC-E1-1.1 / AC-001 (FR1):** el administrador crea un concepto con `code`, `name`, `mode_code` y `nature_type` y aparece en el catálogo (HTTP 201).
- **AC-E1-1.2 / AC-016 (FR4):** `is_base_mode_0 = (mode_code == 0)` se calcula en el servidor y nunca se muestra ni se edita en el formulario.
- **AC-E1-5.2 / FR24:** "Datos Generales" siempre visible; "Configuración por Modo" muestra solo los campos relevantes y se actualiza de inmediato al cambiar modo o naturaleza.
- **AC-E1-5.3 / FR26:** los FK (agrupaciones y conceptos relacionados) se seleccionan con `LookupField` alimentado por el endpoint `Search` auto-expuesto.
- **UI mirror 1-2.03 (AC-004/AC-005):** los modos earning-only/deduction-only auto-fijan y deshabilitan la Naturaleza (previene el error en el punto de entrada).

---

## Reference Materials

- Screenshot real de la app: `sketches/01-nuevo-concepto-real.png`
- App interactiva: `/conceptos/nuevo` (kit-playground :3010) · App autocontenida: `propuesta-app.html`
- UX spec §4 (Create vs Edit Form), §4.5, §4.6, §4.9; Épicas 1-1, 1-5, 1-2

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
| `01-nuevo-concepto-v-space-md` | Vertical | space | md | — |

#### ↕ `nuevo-concepto-v-space-xl` — Frontera entre Datos Generales y Configuración por Modo

#### ↕ `nuevo-concepto-h-space-lg` — Gutter entre el formulario a 2 columnas y el rail Resumen del concepto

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

**OBJECT ID:** `nuevo-concepto-navegacion-navegador-de-secciones`

| Property | Value |
|----------|-------|
| Component | Tabs (kit) |
| Translation Key | `nuevo.concepto.navegacion.navegador.de.secciones` |
| SE | "Datos generales · Configuración por modo · Equivalencias contables" |
| EN | "General data · Mode configuration · Accounting equivalences" |
| Behavior | navigationType: page; secciones ancladas del formulario |


### Section: Datos Generales

#### Tarjeta Datos Generales

**OBJECT ID:** `nuevo-concepto-datos-generales-tarjeta-datos-generales`

| Property | Value |
|----------|-------|
| Component | Card (custom) |
| Translation Key | `nuevo.concepto.datos.generales.tarjeta.datos.generales` |
| SE | "Datos generales" |
| EN | "General data" |
| Behavior | Grid de formulario a 2 columnas |


#### Input Código

**OBJECT ID:** `nuevo-concepto-datos-generales-input-codigo`

| Property | Value |
|----------|-------|
| Component | Input (kit) |
| Translation Key | `nuevo.concepto.datos.generales.input.codigo` |
| SE | "Código" |
| EN | "Code" |
| Behavior | Requerido; maxlength 10; unicidad AC-002 |


#### Input Nombre

**OBJECT ID:** `nuevo-concepto-datos-generales-input-nombre`

| Property | Value |
|----------|-------|
| Component | Input (kit) |
| Translation Key | `nuevo.concepto.datos.generales.input.nombre` |
| SE | "Nombre" |
| EN | "Name" |
| Behavior | Requerido; maxlength 250 |


#### Input Abreviatura

**OBJECT ID:** `nuevo-concepto-datos-generales-input-abreviatura`

| Property | Value |
|----------|-------|
| Component | Input (kit) |
| Translation Key | `nuevo.concepto.datos.generales.input.abreviatura` |
| SE | "Abreviatura" |
| EN | "Abbreviation" |
| Behavior | Opcional |


#### Naturaleza

**OBJECT ID:** `nuevo-concepto-datos-generales-naturaleza`

| Property | Value |
|----------|-------|
| Component | NaturalezaSegmented (custom) |
| Translation Key | `nuevo.concepto.datos.generales.naturaleza` |
| SE | "Devengo / Deducción" |
| EN | "Earning / Deduction" |
| Behavior | Auto-set y disabled en modos earning-only/deduction-only (AC-004/AC-005) |


#### Select Modo de liquidación

**OBJECT ID:** `nuevo-concepto-datos-generales-select-modo-de-liquidacion`

| Property | Value |
|----------|-------|
| Component | Select (kit) |
| Translation Key | `nuevo.concepto.datos.generales.select.modo.de.liquidacion` |
| SE | "Modo de liquidación" |
| EN | "Settlement mode" |
| Behavior | Valores de ConceptsModeCodeEnum; cambia la sección dinámica |


#### Textarea Descripción

**OBJECT ID:** `nuevo-concepto-datos-generales-textarea-descripcion`

| Property | Value |
|----------|-------|
| Component | Textarea (kit) |
| Translation Key | `nuevo.concepto.datos.generales.textarea.descripcion` |
| SE | "Descripción" |
| EN | "Description" |
| Behavior | Opcional; maxlength 2000 |


#### Switch Estado

**OBJECT ID:** `nuevo-concepto-datos-generales-switch-estado`

| Property | Value |
|----------|-------|
| Component | Switch (kit) |
| Translation Key | `nuevo.concepto.datos.generales.switch.estado` |
| SE | "Activo / Inactivo" |
| EN | "Active / Inactive" |
| Behavior | Valor base global; default Activo en creación |


### Section: Configuración por Modo

#### Tarjeta Configuración por Modo

**OBJECT ID:** `nuevo-concepto-configuracion-por-modo-tarjeta-configuracion-por-modo`

| Property | Value |
|----------|-------|
| Component | Card (custom) |
| Translation Key | `nuevo.concepto.configuracion.por.modo.tarjeta.configuracion.por.modo` |
| SE | "Configuración por modo" |
| EN | "Mode configuration" |
| Behavior | Cuerpo intercambiable según mode_code |


#### Sección dinámica por modo

**OBJECT ID:** `nuevo-concepto-configuracion-por-modo-seccion-dinamica-por-modo`

| Property | Value |
|----------|-------|
| Component | DynamicModeSection (custom) |
| Translation Key | `nuevo.concepto.configuracion.por.modo.seccion.dinamica.por.modo` |
| SE | "Campos del modo seleccionado" |
| EN | "Fields for the selected mode" |
| Behavior | Muestra solo campos del mode_code/nature_type actual; recomputa al cambiar; is_base_mode_0 nunca se renderiza |


#### Campo lookup FK

**OBJECT ID:** `nuevo-concepto-configuracion-por-modo-campo-lookup-fk`

| Property | Value |
|----------|-------|
| Component | LookupField (kit) |
| Translation Key | `nuevo.concepto.configuracion.por.modo.campo.lookup.fk` |
| SE | "Agrupación / concepto relacionado" |
| EN | "Grouping / related concept" |
| Behavior | type: lookup, alimentado por el endpoint Search auto-expuesto; nunca Select para datos de backend |


#### Switch de indicadores

**OBJECT ID:** `nuevo-concepto-configuracion-por-modo-switch-de-indicadores`

| Property | Value |
|----------|-------|
| Component | Switch (kit) |
| Translation Key | `nuevo.concepto.configuracion.por.modo.switch.de.indicadores` |
| SE | "Indicadores del modo" |
| EN | "Mode flags" |
| Behavior | Campos is_* del modo |


### Section: Resumen

#### Rail Resumen del concepto

**OBJECT ID:** `nuevo-concepto-resumen-rail-resumen-del-concepto`

| Property | Value |
|----------|-------|
| Component | Card (custom) |
| Translation Key | `nuevo.concepto.resumen.rail.resumen.del.concepto` |
| SE | "Resumen del concepto" |
| EN | "Concept summary" |
| Behavior | Rail lateral con resumen en vivo del concepto en edición |


#### Botón Guardar

**OBJECT ID:** `nuevo-concepto-resumen-boton-guardar`

| Property | Value |
|----------|-------|
| Component | Button (kit) |
| Translation Key | `nuevo.concepto.resumen.boton.guardar` |
| SE | "Guardar" |
| EN | "Save" |
| Behavior | Submit; HTTP 201; toast Datos guardados correctamente; vuelve a la lista |


#### Botón Cancelar

**OBJECT ID:** `nuevo-concepto-resumen-boton-cancelar`

| Property | Value |
|----------|-------|
| Component | Button (kit) |
| Translation Key | `nuevo.concepto.resumen.boton.cancelar` |
| SE | "Cancelar" |
| EN | "Cancel" |
| Behavior | Vuelve a la lista; confirma si el formulario está sucio |

---

## Page States

| State | When | Appearance | Actions |
|-------|------|------------|---------|
| Default | Al abrir | Datos Generales + Configuración por Modo para mode 0 / Devengo; Estado = Activo | Editar campos |
| Naturaleza bloqueada | Modo earning-only / deduction-only | NaturalezaSegmented auto-fijada y disabled | — |
| Validación | Al guardar | Errores inline por campo (código duplicado, requeridos) + toast.error | Corregir |
| Guardado | Éxito | toast.success "Datos guardados correctamente"; navega a la lista | — |

---

## Open Questions

- ¿La sección "Equivalencias Contables" (`ConceptosPrincipal`) se reusa del legacy o se construye como MR de siesa-ui-kit? (asunción PRD: reusable).
- ¿El rail "Resumen del concepto" es sticky en scroll o solo visible al inicio del formulario?

---

## Checklist

- [ ] Navigation links updated
- [ ] Sketch added
- [ ] All objects have SE + EN content
- [ ] All Object IDs use correct prefix
- [ ] Page States defined
- [ ] Spacing tokens defined

← | [02 Editar Concepto →](../02-editar-concepto/02-editar-concepto.md)
