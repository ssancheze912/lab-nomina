# Page Spec — Nuevo Concepto

**Ruta:** `#/conceptos/nuevo` · **Componente:** `modules/conceptos/presentation/pages/ConceptoEditorPage.tsx`
**Referencia:** `_design-ref/mockup-editor.png` · **Build:** `_screenshots/build-editor.png`, `build-editor-filled.png`

## Propósito

Autorar un concepto nuevo con feedback en vivo, consciente del modo y la naturaleza, con los 4 obligatorios controlados.

## Layout

- **Encabezado de compañía en curso — `siesa-ui-kit` `PanelCompany`** (as-is): compañía, NIT y campos de contexto (centro de operación, sucursal, documento). La autoría ocurre dentro del contexto de la compañía; el panel lo hace inconfundible antes de definir el estado por empresa (FR28 · Story 1-5.07 · AC-E1-5.5; UX §4.7 "detalle del concepto en scope de compañía").
- **Breadcrumb** + flecha volver + título "Nuevo concepto de nómina" + pill "Catálogo global".
- **Acciones (derecha):** "Obligatorios: X de 4" · botón "Descartar" · botón "Guardar concepto" (deshabilitado hasta X=4).
- **4 tiles de contexto:** Catálogo (Global · Todas las empresas, activo azul) · Modo de liquidación · Naturaleza · Código. Reflejan el estado en vivo.
- **Columna izquierda — stepper "SECCIONES":** Identificación · Clasificación y liquidación · Personalización del concepto (con ícono ojo-tachado) · Estado por empresa. Cada una con dot de estado (Completo verde / Pendiente ámbar).
- **Columna central — secciones (tarjetas colapsables):**
  - *Identificación:* Código* (máx. 10, helper), Nombre*, Abreviatura, Descripción.
  - *Clasificación y liquidación:* Naturaleza (Devengo/Deducción) · Modo de liquidación (select).
  - *Personalización del concepto:* toggle visible/oculta.
  - *Estado por empresa:* Activo/Inactivo.
- **Columna derecha — sidebar:**
  - *Resumen del concepto:* código/nombre en vivo, pill naturaleza + modo, "Campos obligatorios X de 4" con barra de progreso, Secciones visibles, Personalización, Ámbito.
  - *Conceptos existentes:* donut (128 = Devengos 87 + Deducciones 41) + "POR MODO DE LIQUIDACIÓN" con barras.

## Inventario de componentes

| Elemento | Origen |
|---|---|
| **Encabezado de compañía en curso** | **`siesa-ui-kit` `PanelCompany`** (as-is, kit `@1.0.263`) — FR28 / AC-E1-5.5 |
| Tiles, stepper, tarjetas de sección, campos, toggle, resumen, donut, pills | **Custom-composed** con tokens del mockup (§3C) |
| Íconos | `@heroicons/react` |
| Primitivos disponibles | `siesa-ui-kit`: `Input`, `Textarea`, `Select`, `Switch`, `Button`, `Badge` |

## Reglas / validación (UX)

- Obligatorios = {Código, Nombre, Naturaleza, Modo}. Guardar habilita solo con los 4.
- Defaults: Naturaleza = Devengo, Modo = Tiempo laborado → arranca en "2 de 4" (coincide con el mockup).
- `is_base_mode_0` es calculado en dominio y **no se muestra** (AC-E1-1.2).

## Interacciones (verificadas)

Llenar Código + Nombre → "Obligatorios: 4 de 4", tile Código y Resumen se actualizan, Identificación pasa a Completo, Guardar se habilita → guarda y navega a la lista con el nuevo concepto (AC-E1-1.1).
