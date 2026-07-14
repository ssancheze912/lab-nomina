# ATDD Checklist — Story 1-5.06: Adjuntos (attachments) component

- **Workflow:** testarch-atdd (TEA) · modo RED-first
- **Generado:** 2026-07-14
- **Historia:** `_bmad-output/implementation-artifacts/1-5.06-attachments-component.md`
- **Épica:** 1 — Maestro de Conceptos de Nómina
- **Target:** `design-artifacts/_kit-playground` (Vite + React 19 + TS + siesa-ui-kit@1.0.109 + TanStack Router)
- **Runner:** Playwright (`:3010`, `npm run dev:standalone`) — Vitest NO instalado (prohibido 2º framework)
- **Spec generado:** `design-artifacts/_kit-playground/tests/e2e/conceptos-adjuntos.spec.ts`

## Estado: RED (deben fallar hasta dev-story)

Capacidad NET-NEW — nada de esto existe hoy en el prototipo (`grep -i adjunt|attachment` sobre `src/` = 0):
1. No hay sección "Adjuntos" en `ConceptoEditorPage` ⇒ `data-testid="concepto-adjuntos"` ausente ⇒ ambos escenarios fallan al no encontrar la zona.
2. No hay `FileUploader` del kit montado ⇒ no existe el `<input type="file">` del dropzone ⇒ no se puede subir/listar/quitar.
3. No hay estado `attachments` en `form` ni mock `uploadFunction` (`attachments.mock.ts`).

## Escenarios (Given-When-Then) y cobertura AC

| ID | Nivel | Prio | AC cubiertos | Estado |
|----|-------|------|--------------|--------|
| 1.06-E2E-01 | E2E | P1 | AC1, AC2, AC7, AC8 | RED |
| 1.06-E2E-02 | E2E | P2 | AC3, AC8 | RED |

- **1.06-E2E-01** — abre `/conceptos/nuevo`; asegura que la zona `concepto-adjuntos` está presente y contiene el dropzone del kit (`<input type="file">` de react-dropzone), y que **NO** hay `LookupField` (`.lookup-field__trigger`) / `<select>` / `combobox` gobernando los adjuntos (FR26 / riesgo R9).
- **1.06-E2E-02** — sube un archivo con `setInputFiles` sobre el `<input type="file">` oculto del dropzone (mock in-memory, sin red); el nombre aparece listado en la zona; luego se quita con el control de eliminar y desaparece.

## Contrato de test-hooks (dev-story DEBE cumplir — AC2, AC8)

| testid / selector | Nodo | Origen |
|---|---|---|
| `data-testid="concepto-editor"` | contenedor del editor | ya existe (1-5.03) |
| `data-testid="concepto-adjuntos"` | **raíz de la "zona de adjuntos"** (body de la `SectionCard` "Adjuntos") | NUEVO — Task 2 / AC2, AC8 |
| `data-testid="concepto-file-uploader"` | wrapper del `FileUploader` del kit (recomendado; vive DENTRO de `concepto-adjuntos`) | NUEVO — Task 2 / AC8 |
| `input[type="file"]` (dentro de `concepto-adjuntos`) | input oculto del dropzone (react-dropzone) — objetivo de `setInputFiles` | lo renderiza el propio `FileUploader` |
| `button[title="Eliminar"]` / `getByRole('button', {name:/eliminar|quitar/i})` | control de quitar del `FilePreview` | lo renderiza el propio `FileUploader` |

Notas de contrato (verificado contra `node_modules/siesa-ui-kit/dist/.../FileUploader/*` y `dist/siesa-ui-kit.mjs`):
- El `FileUploader` **no emite `data-testid` propio**. El spec localiza el input y el botón de quitar por su rol/atributo dentro de `concepto-adjuntos`; el `data-testid="concepto-file-uploader"` es el wrapper recomendado para scoping (no estrictamente exigido por el spec, que se ancla en `concepto-adjuntos`).
- El dropzone renderiza `<input {...getInputProps()} />` → `<input type="file">` **oculto**; `setInputFiles` funciona sobre inputs ocultos (no requiere visibilidad).
- El botón de quitar del `FilePreview` usa su `title` como **nombre accesible** (`"Eliminar"` por defecto, o `dictionary.remove`); el spec lo matchea con `/eliminar|quitar/i` (evita el botón "Subir N archivos pendientes").

## Alineación con la implementación (crux AC3 — lista visible + quitar)

- **Verificado en el bundle del kit:** la lista de archivos (`FilePreview`: nombre + barra de progreso + botón de quitar) se renderiza **sólo** en la rama `!autoUpload && files.length > 0`. Es decir, **con `autoUpload={true}` (default) el `FileUploader` NO muestra ninguna lista ni botón de quitar**.
- Para que 1.06-E2E-02 pase a GREEN, dev-story debe hacer que el archivo quede **listado y removible**. Camino mínimo recomendado: pasar **`autoUpload={false}`** al `FileUploader` (así el kit renderiza `FilePreview` con nombre + botón "Eliminar" apenas se selecciona el archivo). Alternativa válida: renderizar una lista propia desde `onFilesChange` con su propio control de quitar. El spec sólo exige el **comportamiento observable** (nombre aparece en `concepto-adjuntos`, se puede quitar) ⇒ cualquiera de los dos caminos lo satisface.
- El mock `uploadFunction` resuelve en memoria (`URL.createObjectURL(file)`), sin red; el spec no depende del tiempo de subida (asserta la aparición del nombre y su remoción), evitando `sleep`.

## FR26 (crux AC1 — NO LookupField) — cómo lo fija el spec

- 1.06-E2E-01 asegura, **dentro de `concepto-adjuntos`**: `<input type="file">` presente (count 1) y `.lookup-field__trigger` / `<select>` / `role=combobox` en count 0. Esto bloquea la regresión R9 ("attachments vía `LookupField` viola FR26"). `LookupField` queda reservado para FKs de backend (1-5.04).

## Diferidos (sin Vitest; comportamiento cubierto/verificado fuera de E2E)

- **AC4 (round-trip en `form` vía `api.set('attachments', …)` / `initialFiles`)** — no hay superficie observable estable sin backend ni seed de adjuntos garantizado; se verifica por inspección de código en dev-story (wiring `onFilesChange` → `api.set` y `initialFiles={form.attachments}`). No se añade E2E de persistencia para no acoplar el spec a un seed inexistente.
- **AC5 (`buildSubmitPayload` incluye `attachments`, nunca `is_base_mode_0`)** — no ejecutable sin Vitest; se garantiza por diseño (`DATOS_GENERALES_KEYS += 'attachments'`; `is_base_mode_0` nunca se setea) y se valida en `npx tsc -b` / `npx vite build`.
- **AC6 (reference-lock: el uploader NO se deshabilita con `isReferenced`)** — patrón de campos no-watched ya cubierto por 1.03-E2E-09; dev-story NO debe pasar `disabled={isReferenced}` al `FileUploader`.
- Unit del shape `ConceptoAttachment` y del mock `mockUploadFile` (Task 1) — cubierto observablemente por 1.06-E2E-02 (archivo sube y se lista).

## Notas de aislamiento

- Tests read-only sobre el estado de formulario (suben en memoria, NO guardan/crean conceptos) ⇒ contexto nuevo de Playwright por test ⇒ sessionStorage vacío ⇒ mock rehidratado desde `seed` (equivale a `resetConceptoDb()`); navegación fresca por test aísla.
- Mock in-memory determinista ⇒ auto-wait (`expect(...).toBeVisible()` / `toHaveCount(0)`), sin `sleep`. Selectores por `data-testid` / rol / texto visible (no CSS frágil del kit).
