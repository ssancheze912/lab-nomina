# Feature Impact — Épica ↔ Pantallas ↔ Personas

Mapea las features/FRs del Epic 1-1 a las pantallas propuestas y a las personas.

| FR / AC | Feature | Pantalla propuesta | Persona | Estado en prototipo |
|---|---|---|---|---|
| FR1 · AC-E1-1.1 | Crear concepto (código, nombre, modo, naturaleza) → aparece en catálogo | Editor Nuevo (`#/conceptos/nuevo`) + Lista | Andrés | ✅ Interactivo (crear actualiza lista y contadores) |
| FR2 · AC-E1-1.3 | Editar campos de un concepto | Editor Editar (`#/conceptos/$id`) | Andrés | ✅ Carga y edita registro |
| FR3 · AC-E1-1.3 | Activar/Inactivar (nunca borrar) | Sección Estado por empresa + pill Estado | Andrés / Camila | ✅ Toggle Activo/Inactivo |
| FR4 · AC-E1-1.4 | RBAC (`create`/`update`/`update_global`) | Header/acciones (Guardar) | Andrés | ◑ Representado; en prototipo standalone todos los permisos activos |
| AC-E1-1.2 | `is_base_mode_0` calculado, no visible | — | — | ◑ Regla de dominio; no se muestra en el form (correcto) |
| Override por compañía | `IsActive` overridable por compañía | Estado por empresa | Camila | ◑ Representado como estado del concepto |

Leyenda: ✅ implementado y verificado · ◑ representado a nivel de UX (lógica de backend fuera de alcance de las propuestas).
