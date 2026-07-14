---
type: wds-persona
source: siesa-planning-bridge
generated_date: "2026-07-14"
source_files:
  - _bmad-output/planning-artifacts/PRD.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
---

# Persona: Camila con Contexto de Compañía

**Arquetipo:** Usuaria de nómina con contexto de compañía (Company-context payroll user) — persona primaria.

**Awareness stage:** Product Aware. Conoce el producto y sabe que puede controlar el estado por compañía; su foco es operativo (qué conceptos están activos para *su* compañía), no la definición global.

## Contexto

Opera dentro de una sola compañía. Ve la lista resuelta por el override `IsActive` de su compañía. Posee `payroll.concepts.read` / `assign`. No edita la definición estructural: su superficie de escritura es el toggle de estado resuelto para su compañía.

## Driving Forces

**Fuerzas positivas (deseos, aspiraciones):**
- Activar/desactivar conceptos para su compañía de forma precisa y sin fricción.
- Ver de un vistazo el estado correcto por concepto para su compañía (override si existe, base global si no).
- Distinguir claramente cuándo un estado viene de un override de su compañía vs. heredado del global.

**Fuerzas negativas (miedos, frustraciones):**
- Creer que está editando la definición compartida cuando solo activa/desactiva para su compañía.
- Afectar sin querer el estado de otra compañía o el global.
- No saber si un concepto está activo por override propio o por herencia de la base.

[Source: PRD.md §Target Users; ux-design-specification.md §1.2, §4.7]
