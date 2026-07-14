# Trigger Map — Maestro de Conceptos de Nómina

Vincula los disparadores del usuario con los trabajos (jobs) y las pantallas del alcance.

| Disparador (situación) | Trabajo a realizar | Pantalla / Feature | Persona |
|---|---|---|---|
| "Necesito un concepto nuevo para nómina (p. ej. una bonificación)" | Crear un concepto correctamente tipado que aparezca en el catálogo | Editor → Nuevo concepto (`#/conceptos/nuevo`) · FR1 | Andrés |
| "La definición de un concepto cambió (nombre, descripción, modo)" | Editar la definición canónica bajo gobierno (`update_global` para estructurales) | Editor → Editar concepto (`#/conceptos/$id`) · FR2 | Andrés |
| "Este concepto ya no aplica" | Inactivar (nunca borrar) | Editor → sección Estado / lista · FR3 | Andrés |
| "¿Qué conceptos existen y de qué naturaleza?" | Explorar/buscar el catálogo global | Lista (`#/conceptos`) | Andrés / Camila |
| "Mi compañía no usa este concepto" | Activar/inactivar por compañía sin tocar la definición global | Estado por empresa (`IsActive` override) | Camila |
| "¿Estoy configurando bien un concepto tan complejo?" | Ver progreso, obligatorios y contexto del catálogo mientras autora | Resumen del concepto + Conceptos existentes (editor) | Andrés |

## Jobs-to-be-done centrales

1. **Autoría gobernada:** crear/editar conceptos con reglas por construcción (código único, naturaleza/modo válidos, obligatorios).
2. **Control por compañía:** activar el subconjunto correcto por compañía sin duplicar la definición.
3. **Confianza al configurar:** feedback en vivo (obligatorios X/4, secciones completas, estadísticas del catálogo).
