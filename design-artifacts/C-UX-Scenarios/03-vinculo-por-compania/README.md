# Escenario 03 — Vínculo por Compañía

**Job:** activar/inactivar un concepto para una compañía específica sin bifurcar la definición global.

**Persona:** Camila (contexto de compañía).

**Pantallas:**
- [01 · Estado por empresa](01-estado-por-empresa/01-estado-por-empresa.md) — sección del editor

**Concepto clave:** el único campo `IsOverridable` es `IsActive`. `NULL` hereda el global; `true/false` es override de la compañía. Ver `product-brief` de planning y AC-E1-1.3.
