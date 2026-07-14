---
type: wds-feature-impact
source: siesa-planning-bridge
generated_date: "2026-07-14"
source_files:
  - _bmad-output/planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md
  - _bmad-output/planning-artifacts/PRD.md
---

# Feature Impact — Maestro de Conceptos de Nómina

> Cruce épica/feature (con UI) × persona × driving force. Solo épicas con frontend proponible. Épicas backend/infra excluidas: 1-1 (dominio/CRUD server), 1-2 (motor de reglas server), 1-3 (guarda de referencias server), 1-6 (proyección/eventos). Sus reglas se reflejan en la UI del feature 1-5.

| Épica / Feature (UI) | Persona | Driving force | Impacto |
|---|---|---|---|
| **1-5 Lista (MasterCrud) con estado + indicador de override** | Andrés | Positiva: catálogo consistente de un vistazo | Vista única y ordenada del catálogo global (Código/Nombre/Naturaleza/Modo/Abreviatura/Estado), ordenada por código |
| **1-5 Lista resuelta por compañía** | Camila | Positiva: ver el estado correcto por compañía; Negativa: no saber si es override o herencia | Estado resuelto override-luego-base + indicador "Override de empresa" en filas overridden (AC-015) |
| **1-5 Búsqueda & filtros** | Andrés, Camila | Positiva: encontrar rápido lo relevante | Búsqueda por `code`/`name`/`abbreviation` + filtros Naturaleza/Modo/Estado, estado en URL |
| **1-5 Formulario dinámico (Datos Generales + Configuración por Modo)** | Andrés | Positiva: guía por modo; Negativa: perderse en ~90 campos | Divulgación progresiva: solo los campos del `mode_code`/`nature_type` actual; naturaleza auto-set+disabled en modos restringidos (previene AC-004/AC-005 en el input) |
| **1-3→1-5 Bloqueo de campos por referencia (ReferenceLockBanner)** | Andrés | Negativa: corromper nómina activa | Banner + campos críticos deshabilitados con explicación cuando el concepto está referenciado (AC-011/AC-012); ediciones no críticas (p. ej. `name`) libres (AC-010) |
| **1-5 LookupField (FK) + adjuntos** | Andrés | Positiva: seleccionar FKs de forma fiable | Selección de agrupaciones/conceptos vía `LookupField` sobre `Search`; adjuntos vía componente especializado |
| **1-5 Equivalencias Contables (ConceptosPrincipal)** | Andrés | Positiva: mapeo contable completo | Panel/tab separado para cuentas y equivalencias de causación |
| **1-4→1-5 Activar/Desactivar por compañía (assign)** | Camila | Positiva: control preciso; Negativa: afectar a otras compañías o el global | Toggle de estado por fila escribe `concepts_overrides` solo para su compañía; confirm al desactivar (AC-013/AC-014) |

## Business Goals ↔ Triggers

| Objetivo de negocio | Trigger del usuario | Persona |
|---|---|---|
| G3 Correcto-por-construcción | "Necesito crear un concepto sin equivocarme en la configuración del modo" | Andrés |
| G4 Evolución segura | "Necesito editar un concepto sin romper nómina en curso" | Andrés |
| G2 Activación por compañía sin deriva | "Necesito que este concepto esté (in)activo solo para mi compañía" | Camila |
| G1 Fuente única de verdad | "Necesito ver y buscar el catálogo global consistente" | Andrés, Camila |

[Source: epic-feat-1-maestro-de-conceptos-de-nomina.md §Epics 1-3, 1-4, 1-5; PRD.md §Goals]
