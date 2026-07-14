---
type: wds-trigger-map
status: bridged-from-planning
source: siesa-planning-bridge
generated_date: "2026-07-14"
source_files:
  - _bmad-output/planning-artifacts/PRD.md
  - _bmad-output/planning-artifacts/product-brief-maestro-conceptos.md
  - _bmad-output/planning-artifacts/epics/epic-feat-1-maestro-de-conceptos-de-nomina.md
stepsCompleted:
  - step-02-bridge
---

# Trigger Map — Maestro de Conceptos de Nómina

> Prerequisito de Fase 2 (WDS) generado desde el PRD + épicas. Mapea la psicología del usuario a los objetivos de negocio. Es lo que Freya usa para crear escenarios.

## Personas

| Persona | Arquetipo | Awareness stage | Archivo |
|---|---|---|---|
| Andrés el Administrador de Nómina | Administrador Global de Nómina | Most Aware | B-Trigger-Map/01-persona-andres-el-administrador-de-nomina.md |
| Camila con Contexto de Compañía | Usuaria de nómina con contexto de compañía | Product Aware | B-Trigger-Map/02-persona-camila-con-contexto-de-compania.md |

## Driving Forces (por persona)

### Andrés el Administrador de Nómina

**Fuerzas positivas** (deseos, aspiraciones):
- Autorar el catálogo una vez, canónico y consistente para todo el tenant.
- Un formulario mode-aware que lo guíe e impida combinaciones inválidas.
- Confianza de que sus ediciones son seguras frente a referencias activas.

**Fuerzas negativas** (miedos, frustraciones):
- Corromper silenciosamente nómina activa al cambiar un campo crítico de un concepto referenciado.
- Perderse en ~90 campos y ~28 modos sin guía.
- Deriva/duplicación de definiciones entre compañías.

### Camila con Contexto de Compañía

**Fuerzas positivas** (deseos, aspiraciones):
- Activar/desactivar conceptos para su compañía de forma precisa y sin fricción.
- Ver el estado correcto por concepto para su compañía y distinguir override de herencia.

**Fuerzas negativas** (miedos, frustraciones):
- Creer que edita la definición compartida cuando solo cambia el estado de su compañía.
- Afectar sin querer a otra compañía o al global.

[Source: PRD.md §Problem Statement, §Target Users; product-brief-maestro-conceptos.md §The Problem]

## Business Goals ↔ Triggers

| Objetivo de negocio | Trigger del usuario | Persona |
|---|---|---|
| G3 — Configuración correcta-por-construcción | "Necesito crear/editar un concepto sin equivocarme en la configuración del modo" | Andrés |
| G4 — Evolución segura | "Necesito editar un concepto sin romper nómina en curso" | Andrés |
| G2 — Activación por compañía sin deriva | "Necesito que este concepto esté (in)activo solo para mi compañía" | Camila |
| G1 — Fuente única de verdad | "Necesito ver y buscar un catálogo global consistente" | Andrés, Camila |

[Source: PRD.md §Goals, §Success Metrics]

## Feature Impact

> Detalle completo en `B-Trigger-Map/feature-impact.md` (épica/feature × persona × driving force).

| Épica / Feature | Persona | Driving force | Impacto |
|---|---|---|---|
| 1-5 Formulario dinámico mode-aware | Andrés | Guía por modo / no perderse en ~90 campos | Divulgación progresiva por `mode_code`/`nature_type`; naturaleza auto-lock |
| 1-3→1-5 Bloqueo por referencia | Andrés | No corromper nómina activa | Campos críticos bloqueados con explicación (AC-011/AC-012) |
| 1-4→1-5 Activar/Desactivar por compañía | Camila | Control preciso sin afectar a otras | Toggle escribe `concepts_overrides` solo para su compañía (AC-013/AC-014) |
| 1-5 Lista + indicador de override | Andrés, Camila | Estado correcto de un vistazo | Estado resuelto override-luego-base + indicador (AC-015) |

[Source: epic-feat-1-maestro-de-conceptos-de-nomina.md]

---

_Provenance: derivado de los archivos en `source_files`. Marcar `⚠️ [Asunción — confirmar]` donde el planning no lo especifica._
