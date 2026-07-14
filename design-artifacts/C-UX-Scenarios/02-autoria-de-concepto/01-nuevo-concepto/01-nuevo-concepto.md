← | [02 Editar Concepto →](../02-editar-concepto/02-editar-concepto.md)

![01 Nuevo Concepto](sketches/01-nuevo-concepto-concept.jpg)

← | [02 Editar Concepto →](../02-editar-concepto/02-editar-concepto.md)

---

# 01 Nuevo Concepto

## Page Metadata

| Property | Value |
|----------|-------|
| Scenario | 02 Autoría de Concepto |
| Page Number | 01 |
| Platform | Web |
| Page Type | Formulario de creación (MasterCrud, navigationType page) |
| Viewport | Desktop ≥1280px (responsive: 1 columna en tablet, acordeones en móvil) |
| Interaction | Completar campos, cambiar modo/naturaleza (re-render dinámico), adjuntar, guardar/descartar |
| Visibility | Authenticated |

---

## Overview

| Property | Value |
|----------|-------|
| Purpose | Autorar un nuevo concepto global con un formulario dinámico consciente del modo, correcto-por-construcción. |
| User Situation | Andrés (admin global) crea un concepto para el catálogo del tenant. |
| Success Criteria | Al abrir, "Datos Generales/Identificación" siempre visible y "Configuración por Modo" muestra solo los campos del mode_code/nature_type actual (defaults mode 0 / Devengo), recomputando al cambiar; naturaleza auto-set+disabled en modos restringidos; is_base_mode_0 nunca se renderiza; guardar válido devuelve HTTP 201 y toast de éxito; código único (AC-002). |
| Entry Points | Botón "Crear concepto" en la Lista de Conceptos. |
| Exit Points | "Guardar concepto" → Lista; "Descartar"/Cancelar → Lista (confirm si sucio). |

---

## Reference Materials

- [Source: Épica 1-5 / Historias 1-5.03, 1-5.04, 1-5.05, 1-5.06 / FR24, FR25, FR26; Épica 1-1 / Historia 1-1.03 / FR1, FR4 / AC-001, AC-016]
- Mockup de referencia: `_design-ref/mockup-editor.png`
- UX spec: `ux-design-specification.md` §4.1, §4.3, §4.5, §4.6, §4.9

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

#### ↕ `nuevo-concepto-v-space-lg` — Separación entre el stepper de modo y el cuerpo del formulario

#### ↕ `nuevo-concepto-h-space-lg` — Separación entre nav de secciones, formulario y panel de resumen (3 columnas)

#### ↕ `nuevo-concepto-v-space-md` — Ritmo entre campos dentro de cada card de sección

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

#### Titulo del formulario

**OBJECT ID:** `nuevo-concepto-encabezado-titulo-del-formulario`

| Property | Value |
|----------|-------|
| Component | LayoutContent |
| Translation Key | `nuevo.concepto.encabezado.titulo.del.formulario` |
| SE | "Nuevo concepto de nómina" |
| EN | "New payroll concept" |
| Behavior | Título de la página + stepper de modo (Catálogo · Modo de liquidación · Naturaleza · Código) |


#### Indicador catalogo global

**OBJECT ID:** `nuevo-concepto-encabezado-indicador-catalogo-global`

| Property | Value |
|----------|-------|
| Component | Badge |
| Translation Key | `nuevo.concepto.encabezado.indicador.catalogo.global` |
| SE | "Catálogo global" |
| EN | "Global catalog" |
| Behavior | Alcance de autoría: definición global del tenant |


#### Contador de obligatorios

**OBJECT ID:** `nuevo-concepto-encabezado-contador-de-obligatorios`

| Property | Value |
|----------|-------|
| Component | Badge |
| Translation Key | `nuevo.concepto.encabezado.contador.de.obligatorios` |
| SE | "Obligatorios: 2 de 4" |
| EN | "Required: 2 of 4" |
| Behavior | Progreso de campos obligatorios |


#### Boton descartar

**OBJECT ID:** `nuevo-concepto-encabezado-boton-descartar`

| Property | Value |
|----------|-------|
| Component | Button |
| Translation Key | `nuevo.concepto.encabezado.boton.descartar` |
| SE | "Descartar" |
| EN | "Discard" |
| Behavior | onClick: volver a la lista; confirm si el formulario está sucio |


#### Boton guardar concepto

**OBJECT ID:** `nuevo-concepto-encabezado-boton-guardar-concepto`

| Property | Value |
|----------|-------|
| Component | Button |
| Translation Key | `nuevo.concepto.encabezado.boton.guardar.concepto` |
| SE | "Guardar concepto" |
| EN | "Save concept" |
| Behavior | onClick: enviar; HTTP 201 (AC-001); toast éxito; gated payroll.concepts.create |


### Section: Navegacion de Secciones

#### Nav lateral de secciones

**OBJECT ID:** `nuevo-concepto-navegacion-de-secciones-nav-lateral-de-secciones`

| Property | Value |
|----------|-------|
| Component | Tabs |
| Translation Key | `nuevo.concepto.navegacion.de.secciones.nav.lateral.de.secciones` |
| SE | "Identificación · Clasificación y liquidación · Personalización del concepto · Estado por empresa" |
| EN | "Identification · Classification & settlement · Concept customization · Company status" |
| Behavior | Ancla a secciones con estado Pendiente/Completo |


### Section: Identificacion

#### Campo Codigo

**OBJECT ID:** `nuevo-concepto-identificacion-campo-codigo`

| Property | Value |
|----------|-------|
| Component | Input |
| Translation Key | `nuevo.concepto.identificacion.campo.codigo` |
| SE | "Código" |
| EN | "Code" |
| Behavior | maxlength 10; requerido; unicidad code (AC-002) |


#### Campo Nombre

**OBJECT ID:** `nuevo-concepto-identificacion-campo-nombre`

| Property | Value |
|----------|-------|
| Component | Input |
| Translation Key | `nuevo.concepto.identificacion.campo.nombre` |
| SE | "Nombre" |
| EN | "Name" |
| Behavior | maxlength 250; requerido |


#### Campo Abreviatura

**OBJECT ID:** `nuevo-concepto-identificacion-campo-abreviatura`

| Property | Value |
|----------|-------|
| Component | Input |
| Translation Key | `nuevo.concepto.identificacion.campo.abreviatura` |
| SE | "Abreviatura" |
| EN | "Abbreviation" |
| Behavior | Opcional |


#### Campo Descripcion

**OBJECT ID:** `nuevo-concepto-identificacion-campo-descripcion`

| Property | Value |
|----------|-------|
| Component | Textarea |
| Translation Key | `nuevo.concepto.identificacion.campo.descripcion` |
| SE | "Descripción" |
| EN | "Description" |
| Behavior | maxlength 2000 |


### Section: Clasificacion y Liquidacion

#### Selector de Naturaleza

**OBJECT ID:** `nuevo-concepto-clasificacion-y-liquidacion-selector-de-naturaleza`

| Property | Value |
|----------|-------|
| Component | NaturalezaSelectBar (ButtonGroup) |
| Translation Key | `nuevo.concepto.clasificacion.y.liquidacion.selector.de.naturaleza` |
| SE | "Devengo / Deducción" |
| EN | "Earning / Deduction" |
| Behavior | Auto-set y disabled en modos restringidos (previene AC-004/AC-005 en el input) |


#### Selector de Modo

**OBJECT ID:** `nuevo-concepto-clasificacion-y-liquidacion-selector-de-modo`

| Property | Value |
|----------|-------|
| Component | Select |
| Translation Key | `nuevo.concepto.clasificacion.y.liquidacion.selector.de.modo` |
| SE | "Modo de liquidación" |
| EN | "Settlement mode" |
| Behavior | Default TimeNotWorked (0); recalcula la sección dinámica al cambiar |


#### Configuracion por modo

**OBJECT ID:** `nuevo-concepto-clasificacion-y-liquidacion-configuracion-por-modo`

| Property | Value |
|----------|-------|
| Component | DynamicModeConfigSection |
| Translation Key | `nuevo.concepto.clasificacion.y.liquidacion.configuracion.por.modo` |
| SE | "Configuración por modo" |
| EN | "Mode configuration" |
| Behavior | Muestra solo los campos del mode_code/nature_type actual (FR24); is_base_mode_0 nunca se renderiza (AC-016) |


#### Selectores FK

**OBJECT ID:** `nuevo-concepto-clasificacion-y-liquidacion-selectores-fk`

| Property | Value |
|----------|-------|
| Component | LookupField |
| Translation Key | `nuevo.concepto.clasificacion.y.liquidacion.selectores.fk` |
| SE | "Agrupaciones y conceptos relacionados" |
| EN | "Groupings and related concepts" |
| Behavior | type lookup sobre el endpoint Search; columnas code/name; filtros por modo donde aplica (FR26) |


### Section: Personalizacion del Concepto

#### Adjuntos

**OBJECT ID:** `nuevo-concepto-personalizacion-del-concepto-adjuntos`

| Property | Value |
|----------|-------|
| Component | FileUploader |
| Translation Key | `nuevo.concepto.personalizacion.del.concepto.adjuntos` |
| SE | "Adjuntos" |
| EN | "Attachments" |
| Behavior | Gestiona attachment_id; NO usa LookupField (FR26) |


#### Panel Equivalencias Contables

**OBJECT ID:** `nuevo-concepto-personalizacion-del-concepto-panel-equivalencias-contables`

| Property | Value |
|----------|-------|
| Component | ConceptosPrincipal |
| Translation Key | `nuevo.concepto.personalizacion.del.concepto.panel.equivalencias.contables` |
| SE | "Equivalencias Contables" |
| EN | "Accounting equivalences" |
| Behavior | Panel/tab separado, carga lazy; cuentas contables y equivalencias de causación (FR25) |


### Section: Estado por Empresa

#### Switch de estado global

**OBJECT ID:** `nuevo-concepto-estado-por-empresa-switch-de-estado-global`

| Property | Value |
|----------|-------|
| Component | Switch |
| Translation Key | `nuevo.concepto.estado.por.empresa.switch.de.estado.global` |
| SE | "Estado: Activo / Inactivo" |
| EN | "Status: Active / Inactive" |
| Behavior | is_active base global (activación por compañía en Estado por Empresa) |


### Section: Resumen

#### Panel resumen del concepto

**OBJECT ID:** `nuevo-concepto-resumen-panel-resumen-del-concepto`

| Property | Value |
|----------|-------|
| Component | Card |
| Translation Key | `nuevo.concepto.resumen.panel.resumen.del.concepto` |
| SE | "Resumen del concepto" |
| EN | "Concept summary" |
| Behavior | code/name/naturaleza/modo + progreso de obligatorios y secciones visibles |


#### Estadisticas del catalogo

**OBJECT ID:** `nuevo-concepto-resumen-estadisticas-del-catalogo`

| Property | Value |
|----------|-------|
| Component | Card |
| Translation Key | `nuevo.concepto.resumen.estadisticas.del.catalogo` |
| SE | "Conceptos existentes · 128" |
| EN | "Existing concepts · 128" |
| Behavior | Devengos/Deducciones y conteo por modo de liquidación |


### Section: Retroalimentacion

#### Toast de exito

**OBJECT ID:** `nuevo-concepto-retroalimentacion-toast-de-exito`

| Property | Value |
|----------|-------|
| Component | Toast |
| Translation Key | `nuevo.concepto.retroalimentacion.toast.de.exito` |
| SE | "Datos guardados correctamente" |
| EN | "Data saved successfully" |
| Behavior | Al guardar con éxito; navega a la lista |


#### Dialogo cambios sin guardar

**OBJECT ID:** `nuevo-concepto-retroalimentacion-dialogo-cambios-sin-guardar`

| Property | Value |
|----------|-------|
| Component | Alert Dialog |
| Translation Key | `nuevo.concepto.retroalimentacion.dialogo.cambios.sin.guardar` |
| SE | "¿Descartar los cambios sin guardar?" |
| EN | "Discard unsaved changes?" |
| Behavior | Al descartar con formulario sucio |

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

← | [02 Editar Concepto →](../02-editar-concepto/02-editar-concepto.md)
