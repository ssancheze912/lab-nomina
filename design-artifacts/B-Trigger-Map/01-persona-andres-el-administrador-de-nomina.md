---
type: wds-persona
source: siesa-planning-bridge
generated_date: "2026-07-14"
source_files:
  - _bmad-output/planning-artifacts/PRD.md
  - _bmad-output/planning-artifacts/ux-design-specification.md
---

# Persona: Andrés el Administrador de Nómina

**Arquetipo:** Administrador Global de Nómina (Global Payroll Administrator) — persona primaria.

**Awareness stage:** Most Aware. Conoce el problema, el producto y la solución; opera el maestro a diario y sabe exactamente qué necesita del catálogo.

## Contexto

Opera a nivel de tenant, sin filtro de una sola compañía. Autora y mantiene el catálogo canónico de conceptos para todo el tenant. Posee `payroll.concepts.read` / `create` / `update` / `update_global` / `change_status`. Es responsable de que la semántica de cálculo sea correcta y consistente en todas las compañías.

## Driving Forces

**Fuerzas positivas (deseos, aspiraciones):**
- Autorar el catálogo una vez, de forma canónica, y que sea consistente para todo el tenant.
- Un formulario que lo guíe por la configuración específica de cada modo y le impida combinaciones inválidas (naturaleza correcta por modo, agrupaciones obligatorias, unicidad).
- Confianza de que editar un concepto no corromperá nómina en curso.
- Control total y gobernado de los campos estructurales.

**Fuerzas negativas (miedos, frustraciones):**
- Corromper silenciosamente nómina activa al cambiar un campo crítico (p. ej. `mode_code`) de un concepto referenciado.
- Perderse en una superficie de ~90 campos y ~28 modos sin guía.
- Que las definiciones se dupliquen o deriven entre compañías y sea imposible reconciliarlas.
- Configurar un concepto inválido que rompa el motor de liquidación o incumpla la norma.

[Source: PRD.md §Target Users; ux-design-specification.md §1.2]
