# Page Spec — Lista de Conceptos

**Ruta:** `#/conceptos` · **Componente:** `modules/conceptos/presentation/pages/ConceptosPage.tsx`
**Referencia:** `_design-ref/mockup-lista.png` · **Build:** `_screenshots/build-lista.png`

## Propósito

Catálogo global navegable. Muestra código, nombre, naturaleza, modo de liquidación y estado de cada concepto; permite buscar y entrar a crear/editar.

## Layout

1. **Shell superior** (persistente, `routes/_app.tsx`): hamburguesa · marca Siesa · "Nómina Business" · buscador global · chip de usuario.
2. **Breadcrumb:** Nómina / Maestros / Conceptos.
3. **Encabezado:** título "Conceptos de nómina" (`--text-4xl` bold) + pill "Catálogo global · N"; a la derecha, buscador local ("Buscar por código o nombre") + botón primario "Crear concepto".
4. **Tabla** (tarjeta blanca, `--radius-2xl`): header en `--surface-sunken`, mayúsculas gris. Columnas: **Código** (bold), **Nombre**, **Naturaleza** (pill Devengo verde / Deducción roja), **Modo de liquidación**, **Estado** (pill Activo azul / Inactivo gris). Fila con hover; clic → editor del concepto.
5. **Pie:** "Mostrando N de M conceptos".

## Inventario de componentes

| Elemento | Origen |
|---|---|
| Shell superior, tabla, pills, buscador, botón primario | **Custom-composed** con tokens del mockup (§3C: el diseño manda sobre `LayoutBase`/`MasterCrud`) |
| Íconos (lupa, +) | `@heroicons/react` (dependencia del base) |
| Primitivos disponibles no usados aquí | `siesa-ui-kit`: `Input`, `Button`, `Badge`, `MasterCrud` |

## Estados

- **Default:** primeras 8 filas "hero" del catálogo; contador total 128.
- **Búsqueda:** filtra por código o nombre; pie refleja el conteo filtrado.
- **Vacío:** "Sin resultados para «…»".

## Interacciones

- Clic en fila → `#/conceptos/$id` (editar).
- "Crear concepto" → `#/conceptos/nuevo`.
- Al crear un concepto, la lista y el contador se actualizan (store en memoria, flujo conectado).

**AC:** AC-E1-1.1 — un concepto creado aparece en el catálogo (verificado: "Mostrando 9 de 129" tras crear).
