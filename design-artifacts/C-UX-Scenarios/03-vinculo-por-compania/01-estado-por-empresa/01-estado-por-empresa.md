← | →

![01 Estado por empresa](sketches/01-estado-por-empresa-real.png)

← | →

---

# 01 Estado por empresa

## Page Metadata

| Property | Value |
|----------|-------|
| Scenario | 03 Vínculo por Compañía |
| Page Number | 01 |
| Platform | Web |
| Page Type | Panel de gestión (dentro del formulario de concepto) |
| Viewport | Desktop ≥1280px (responsive a lista apilada en móvil) |
| Interaction | Toggle de activación por empresa + acciones masivas |
| Visibility | Authenticated |

[Source: Épica 1-4 (Per-Company IsActive Overrides) — Historias 1-4.02 (activar), 1-4.03 (desactivar, NULL hereda base), 1-4.04 (resolución override-then-base)]

---

## Overview

| Property | Value |
|----------|-------|
| Purpose | Permitir que un usuario con contexto de compañía active o desactive un concepto para su empresa mediante el override `IsActive`, sin tocar la definición global. |
| User Situation | Un usuario con `payroll.concepts.assign` gestiona qué conceptos están activos para su(s) empresa(s) a través del panel "Vínculo por compañía". |
| Success Criteria | Activar/desactivar escribe `concepts_overrides(concepts_id, company_id, is_active)` afectando solo esa empresa; un override `NULL` hereda el base global; las filas con override no nulo se distinguen de las heredadas; el estado se resuelve override-then-base. |
| Entry Points | Panel "Vínculo por compañía" dentro del formulario del concepto (`/conceptos/$id`). |
| Exit Points | Regresa al formulario del concepto / a la lista. |

### Success Criteria (de los AC de la historia)

- **AC-E1-4.1 / AC-013 (FR18):** el usuario activa el concepto para su empresa y queda activo solo para ella.
- **AC-E1-4.2 / AC-014 (FR19):** desactiva el concepto para su empresa sin afectar a otras.
- **AC-E1-4.3 (FR20):** sin override propio se ve el estado base global; con override, su propio valor (`NULL` hereda base).
- **AC-E1-4.4 / AC-015 (FR22):** el estado se resuelve por compañía (override ?? base) y las filas con override son distinguibles.

---

## Reference Materials

- Screenshot real de la app: `sketches/01-estado-por-empresa-real.png` (panel "Vínculo por compañía" del editor)
- App interactiva: `/conceptos/$id` (kit-playground :3010) · App autocontenida: `propuesta-app.html`
- UX spec §4.7 (Per-company override management); Épica 1-4

---

## Layout Structure

```
+---------------------------+
|         Header            |
+---------------------------+
|                           |
|         Content           |
|                           |
+---------------------------+
|         Footer            |
+---------------------------+
```

---

## Spacing

| Token | Direction | Type | Size | Reason |
|-------|-----------|------|------|--------|
| `01-estado-por-empresa-v-space-md` | Vertical | space | md | — |

#### ↕ `estado-por-empresa-v-separator-md` — Divisor entre filas de empresa en el panel de vínculo

---

## Typography

| Element | Semantic | Size | Weight | Typeface |
|---------|----------|------|--------|----------|
| Page title | H1 | — | — | — |

---

## Page Sections

### Section: Main

<!-- Objects go here. Use wds-add-object.js to append. -->


### Section: Vínculo por Compañía

#### Panel Vínculo por compañía

**OBJECT ID:** `estado-por-empresa-vinculo-por-compania-panel-vinculo-por-compania`

| Property | Value |
|----------|-------|
| Component | CompanyLinkPanel (custom) |
| Translation Key | `estado.por.empresa.vinculo.por.compania.panel.vinculo.por.compania` |
| SE | "Vínculo por compañía" |
| EN | "Company link" |
| Behavior | Lista de empresas del tenant con su estado resuelto (override ?? base) |


#### Switch por empresa

**OBJECT ID:** `estado-por-empresa-vinculo-por-compania-switch-por-empresa`

| Property | Value |
|----------|-------|
| Component | Switch (kit) |
| Translation Key | `estado.por.empresa.vinculo.por.compania.switch.por.empresa` |
| SE | "Activo para la empresa" |
| EN | "Active for company" |
| Behavior | Escribe concepts_overrides(concepts_id, company_id, is_active); solo afecta esa empresa (AC-013/AC-014) |


#### Badge estado empresa

**OBJECT ID:** `estado-por-empresa-vinculo-por-compania-badge-estado-empresa`

| Property | Value |
|----------|-------|
| Component | Badge (kit) |
| Translation Key | `estado.por.empresa.vinculo.por.compania.badge.estado.empresa` |
| SE | "Activo / Inactivo / Heredado" |
| EN | "Active / Inactive / Inherited" |
| Behavior | Verde Activo / slate Inactivo; Heredado cuando override es NULL |


#### Indicador Override

**OBJECT ID:** `estado-por-empresa-vinculo-por-compania-indicador-override`

| Property | Value |
|----------|-------|
| Component | Info / Badge (kit) |
| Translation Key | `estado.por.empresa.vinculo.por.compania.indicador.override` |
| SE | "Override de empresa" |
| EN | "Company override" |
| Behavior | Distingue filas con override no nulo de las heredadas del base (FR20) |


#### Botón Vincular todas

**OBJECT ID:** `estado-por-empresa-vinculo-por-compania-boton-vincular-todas`

| Property | Value |
|----------|-------|
| Component | Button (kit) |
| Translation Key | `estado.por.empresa.vinculo.por.compania.boton.vincular.todas` |
| SE | "Vincular todas" |
| EN | "Link all" |
| Behavior | Activa el concepto para todas las empresas del tenant |


#### Botón Desvincular todas

**OBJECT ID:** `estado-por-empresa-vinculo-por-compania-boton-desvincular-todas`

| Property | Value |
|----------|-------|
| Component | Button (kit) |
| Translation Key | `estado.por.empresa.vinculo.por.compania.boton.desvincular.todas` |
| SE | "Desvincular todas" |
| EN | "Unlink all" |
| Behavior | Desactiva el concepto en todas las empresas; pide confirmación |

---

## Page States

| State | When | Appearance | Actions |
|-------|------|------------|---------|
| Heredado | Sin override para la empresa (`NULL`) | Badge "Heredado"; switch refleja el base global | Activar/Desactivar |
| Override activo | `concepts_overrides.is_active = true` | Badge verde "Activo" + indicador "Override de empresa" | Desactivar |
| Override inactivo | `concepts_overrides.is_active = false` | Badge slate "Inactivo" + indicador "Override de empresa" | Activar |
| Confirmación | Desvincular todas / desactivar | Diálogo "¿Desactivar este concepto para tu empresa?" con texto de consecuencia | Confirmar / Cancelar |

---

## Open Questions

- ¿"Vincular/Desvincular todas" aplica a todas las empresas del tenant o solo a las visibles/seleccionadas por el usuario?
- ¿El panel se muestra siempre o solo cuando el usuario tiene el permiso `payroll.concepts.assign`?

---

## Checklist

- [ ] Navigation links updated
- [ ] Sketch added
- [ ] All objects have SE + EN content
- [ ] All Object IDs use correct prefix
- [ ] Page States defined
- [ ] Spacing tokens defined

← | →
