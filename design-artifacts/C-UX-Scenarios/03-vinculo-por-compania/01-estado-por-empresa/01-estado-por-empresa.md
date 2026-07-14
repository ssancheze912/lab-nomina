# Page Spec — Estado por Empresa

**Ubicación:** sección "Estado por empresa" del editor (`ConceptoEditorPage.tsx`) + pill Estado en la lista.

## Propósito

Expresar la activación por compañía del concepto (override `IsActive`) sin tocar la definición global. Es la única dimensión que una usuaria con contexto de compañía (Camila) puede cambiar.

## Modelo (planning)

- Maestro **Global** con `concepts_overrides` (clave compuesta `(concepts_id, company_id)`).
- `IsActive` = único `IsOverridable`. `NULL` → hereda el global; `true`/`false` → override de la compañía, sin afectar a las demás.
- Todos los demás campos son Standard (globales); estructurales requieren `update_global`.

## Representación en el prototipo

- **Editor:** sección "Estado por empresa" con selector Activo/Inactivo (dot de estado en el stepper).
- **Lista:** columna Estado con pill Activo (azul `--info`) / Inactivo (gris `--secondary`).
- El prototipo standalone modela el estado a nivel del concepto (una compañía demo); la resolución real global-vs-override es backend (`BaseMasterService` override resolution).

## Inventario de componentes

| Elemento | Origen |
|---|---|
| Selector de estado, pill Estado | Custom-composed con tokens |
| Primitivo disponible | `siesa-ui-kit`: `Select`, `Switch`, `Badge` |

**AC:** AC-E1-1.3 (activar/inactivar; nunca borrar) · override `IsActive` por compañía.
