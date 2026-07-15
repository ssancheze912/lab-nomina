# Page Spec — Estado por Empresa

**Ubicación:** superficie propia `#/conceptos/empresa` (`EstadoPorEmpresaPage.tsx`), encabezada por el componente de kit **`PanelCompany`** (compañía en curso). Accesible desde el botón "Estado por empresa" en la lista. También refleja la activación resuelta en la sección "Estado por empresa" del editor y en la pill Estado de la lista.

## Propósito

Expresar la activación por compañía del concepto (override `IsActive`) sin tocar la definición global. Es la única dimensión que una usuaria con contexto de compañía (Camila) puede cambiar. La superficie deja **inconfundible la compañía en curso** (PanelCompany) antes de cualquier toggle, para no confundir una activación por empresa con una edición estructural global (PRD G2).

## Modelo (planning)

- Maestro **Global** con `concepts_overrides` (clave compuesta `(concepts_id, company_id)`).
- `IsActive` = único `IsOverridable`. `NULL` → hereda el global; `true`/`false` → override de la compañía, sin afectar a las demás.
- Todos los demás campos son Standard (globales); estructurales requieren `update_global`.

## Representación en el prototipo

- **Superficie por empresa (`#/conceptos/empresa`):** encabezado `PanelCompany` (compañía, NIT, y campos de contexto: centro de operación, sucursal, documento) + tabla de conceptos con **estado resuelto para la compañía**, **indicador de override** ("Override de empresa" / "Heredado del global") y toggle Activo/Inactivo por fila con acción **Restablecer** (elimina el override → hereda el base).
- **Editor:** sección "Estado por empresa" con selector Activo/Inactivo (dot de estado en el stepper).
- **Lista:** columna Estado con pill Activo (azul `--info`) / Inactivo (gris `--secondary`).
- El prototipo standalone modela una compañía demo con un mapa de overrides `IsActive` (NULL = hereda; true/false = override); la resolución override-then-base real es backend (`BaseMasterService`). Semilla: `0640` (base Inactivo→override Activo) y `0530` (base Activo→override Inactivo) demuestran la resolución.

## Inventario de componentes

| Elemento | Origen |
|---|---|
| **Encabezado de compañía en curso** | **`siesa-ui-kit` `PanelCompany`** (as-is, kit `@1.0.263`) — FR28 / Story 1-5.07 |
| Tabla, pill Estado, indicador de override, toggle | Custom-composed con tokens |
| Primitivo disponible | `siesa-ui-kit`: `Select`, `Switch`, `Badge` |

**AC:** AC-E1-1.3 (activar/inactivar; nunca borrar) · **AC-E1-5.5** (PanelCompany hace inconfundible la compañía) · override `IsActive` por compañía (Epic 1-4: activar/desactivar/NULL hereda).
