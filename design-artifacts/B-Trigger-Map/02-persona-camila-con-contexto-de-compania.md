# Persona — Camila, con contexto de compañía

**Rol:** Usuaria de Nómina a nivel de una compañía específica del tenant. No autora la definición global; decide **qué conceptos están activos** en su compañía.

## Contexto

Camila trabaja en una de las compañías del tenant. Comparte el catálogo global que mantiene Andrés, pero su compañía no usa exactamente el mismo subconjunto de conceptos que las demás. Necesita activar o inactivar conceptos **para su compañía** sin afectar a nadie más y sin bifurcar la definición.

## Objetivos

- Activar/inactivar conceptos por compañía (override `IsActive`).
- Confiar en que la definición (naturaleza, modo, reglas) es la global canónica.
- Ver claramente el estado (Activo/Inactivo) de cada concepto en su ámbito.

## Frustraciones

- Modelos "todo o nada" que la obligarían a duplicar definiciones.
- No distinguir si un estado es heredado del global o un override propio.

## Cómo lo ayudan las propuestas

- Sección **"Estado por empresa"** en el editor y pill de Estado en la lista (Activo azul / Inactivo gris).
- El override por compañía se representa sobre el único campo overridable (`IsActive`), sin tocar los campos estructurales (que ella no puede editar). Ver `C-UX-Scenarios/03-vinculo-por-compania`.
