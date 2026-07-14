# Product Brief (WDS) — Maestro de Conceptos de Nómina

**Fuente:** `_bmad-output/planning-artifacts/product-brief-maestro-conceptos.md` + épica `epic-feat-1`.
**Alcance de las propuestas visuales:** Epic 1-1 — Concept CRUD & Global Master Foundation (path de autoría de conceptos).

## Visión

`Concepts` es el catálogo global, versionado y autoritativo del motor de liquidación de Nómina. Cada liquidación (salarios, horas extra, primas legales, aportes salud/pensión, libranzas, cesantías…) resuelve contra un concepto que define su **naturaleza** (Devengo/Deducción), su **modo de liquidación** (`mode_code`) y el conjunto de reglas de cálculo. El maestro es **Global con overrides por compañía**: un administrador global crea/edita la definición canónica una vez; cada compañía activa/inactiva conceptos vía el único campo overridable, `IsActive`.

## Usuarios objetivo

- **Andrés — Administrador de Nómina (global):** autora y mantiene las definiciones de concepto (~90 campos) para todo el tenant. Ver `B-Trigger-Map/01-persona-andres…`.
- **Camila — Usuaria con contexto de compañía:** decide qué conceptos están activos en su compañía sin bifurcar la definición global. Ver `B-Trigger-Map/02-persona-camila…`.

## Problema

Los conceptos codifican lógica de alto impacto: ~90 campos discriminados por ~28 modos. Sin una fuente única de verdad, la semántica de cálculo diverge entre compañías; la activación "todo o nada" no sirve; los edits estructurales sin gobierno corrompen nóminas en curso.

## Solución (lo que estas propuestas visualizan)

Dos pantallas que cubren el path de autoría del Epic 1-1:

1. **Catálogo de conceptos (lista).** Catálogo global navegable con búsqueda, naturaleza y estado a la vista. → `C-UX-Scenarios/01-catalogo-de-conceptos`.
2. **Autoría de concepto (crear/editar).** Formulario **consciente del modo y la naturaleza**, con validación de los 4 campos obligatorios (Código, Nombre, Naturaleza, Modo), resumen en vivo y contexto del catálogo. La activación por compañía (`IsActive`) se expresa en la sección "Estado por empresa". → `C-UX-Scenarios/02-autoria-de-concepto` y `03-vinculo-por-compania`.

## Fuera de alcance de estas propuestas

El motor profundo de reglas (Epic 1-2), la guarda de referencia-segura (Epic 1-3) y los ~90 campos completos por modo. El prototipo muestra la estructura de autoría; los campos por modo se representan como secciones extensibles.
