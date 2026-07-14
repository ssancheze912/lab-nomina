# Persona — Andrés, el Administrador de Nómina (global)

**Rol:** Administrador global de Nómina del tenant. Tiene `payroll.concepts.create/update/update_global/…`.

## Contexto

Andrés es responsable de que el catálogo de conceptos sea correcto para **todas** las compañías del tenant. Cada concepto que crea o edita repercute en cómo se liquidan salarios, primas, aportes y deducciones. Sabe que un `mode_code` mal puesto o una naturaleza equivocada produce pagos incorrectos y problemas de cumplimiento.

## Objetivos

- Crear conceptos nuevos rápido pero **sin errores** (código único, naturaleza y modo correctos).
- Editar definiciones canónicas con trazabilidad y bajo permisos.
- Nunca borrar: inactivar cuando algo deja de aplicar.
- Entender de un vistazo el estado del catálogo (cuántos devengos/deducciones, por modo).

## Frustraciones

- Formularios genéricos que permiten combinaciones inválidas.
- No saber cuántos campos obligatorios faltan ni si una sección quedó incompleta.
- Perder el contexto del catálogo mientras configura un concepto complejo.

## Cómo lo ayudan las propuestas

- Editor **consciente del modo/naturaleza** con 4 obligatorios claros ("Obligatorios: X de 4") y botón Guardar deshabilitado hasta completarlos.
- Stepper "SECCIONES" con estado Pendiente/Completo por sección.
- Panel "Resumen del concepto" + "Conceptos existentes" (donut y por modo) siempre visible.
