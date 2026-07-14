# Page Spec — Editar Concepto

**Ruta:** `#/conceptos/$id` · **Componente:** `ConceptoEditorPage.tsx` (mismo, con `conceptoId`)
**Referencia:** deriva de `_design-ref/mockup-editor.png`.

## Propósito

Editar la definición canónica de un concepto existente. Reusa el editor de "Nuevo concepto" cargando el registro por `id`.

## Diferencias respecto a Nuevo

- Título "Editar concepto de nómina"; breadcrumb termina en el nombre del concepto.
- Campos precargados desde el store (`getConcepto(id)`); tiles, resumen y stepper reflejan los valores existentes (típicamente ya "Completo").
- "Guardar concepto" persiste con `updateConcepto(id, …)` y regresa a la lista.

## Gobierno (UX / RBAC)

- Los campos estructurales (Standard) requieren `payroll.concepts.update_global`; en el prototipo standalone todos los permisos están activos (demo). El único campo overridable por compañía es `IsActive` → sección "Estado por empresa" (ver escenario 03).
- Concurrencia optimista (`version`/`xmin`) es lógica de backend (fuera del prototipo).

## Interacciones

Cambiar cualquier campo actualiza el Resumen en vivo; Guardar aplica los cambios y vuelve a `#/conceptos`.

**AC:** AC-E1-1.3 — editar campos y activar/inactivar (nunca borrar).
