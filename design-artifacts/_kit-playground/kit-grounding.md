# Kit Grounding — siesa-ui-kit (verificado en runtime)

**Estado:** ✅ VERIFICADO EN RUNTIME. Clonado `SiesaTeams/BaseFrontend`, `npm install`, `vite build` exit 0 (509 módulos), render por Chrome headless.

- **Paquete real:** `siesa-ui-kit@^1.0.263` (subido desde el `1.0.109` que fija BaseFrontend, para exportar `PanelCompany` — ver abajo). Stack: Vite 6 · React 19 · TS · Tailwind v4 · TanStack Router (file-based) · TanStack Query · sonner.
- **Estilos del kit:** `import 'siesa-ui-kit/styles.css'` (ya en `main.tsx`). Exports vía `dist/siesa-ui-kit.mjs`.

## Componente de kit usado as-is: `PanelCompany` (FR28 · Story 1-5.07 · AC-E1-5.5)

- **Verificado:** `PanelCompany` **no** existe en `1.0.109` (grep de `dist` vacío) pero **sí** en `1.0.263` (barrel `dist/index.d.ts:169`, runtime `dist/siesa-ui-kit.mjs`). Se subió el paquete y se importa `import { PanelCompany } from 'siesa-ui-kit'`. **Grounding manda** (§3B): la spec/épica lo marcaban catalog-only → confirmado y resuelto vía upgrade.
- **Contrato real** (`PanelCompany.types.d.ts`): `{ companyName: string; companyId: string; fields: PanelCompanyField[]; className?: string }` con `PanelCompanyField = { label: string; value: string; icon: ReactNode; isDocument?: boolean }`. `icon` es **obligatorio** (ReactNode) → se pasan heroicons. Renderiza panel horizontal seccionado (compañía + NIT + campos), incluida su propia estética del kit.
- **Uso:** encabeza la superficie por empresa (`EstadoPorEmpresaPage`, `#/conceptos/empresa`). Es el único componente de vista del kit usado tal cual; el resto sigue compuesto a medida por fidelidad al mockup (§3C).

## Exports reales relevantes (de `dist/index.d.ts`)

| Componente | Existe | Uso en este prototipo |
|---|---|---|
| `Button` | ✅ | Evaluado. Su azul por defecto es `#0e79fd`; el mockup usa `#2563eb` → se compuso botón a medida con tokens (fidelidad §3C). |
| `Input`, `Textarea`, `Select`, `Switch` | ✅ | Primitivos disponibles. La vista es bespoke (labels en mayúsculas, bordes/estados propios del mockup) → campos compuestos a medida con tokens. |
| `Badge` | ✅ | Pills de Naturaleza/Estado compuestas a medida para igualar exactamente los colores del mockup. |
| `LayoutBase` | ✅ | Shell con **rail izquierdo** por defecto. El mockup NO tiene rail (solo barra superior) → shell superior a medida (`routes/_app.tsx`). |
| `MasterCrud` | ✅ | Listado+CRUD data-driven, pero su toolbar/estética difieren del mockup (tabla limpia con pills). → tabla compuesta a medida. |

## Decisión de fidelidad (workflow_ext §3C)

El usuario entregó un diseño de referencia (`Maestro de conceptos - Siesa v5.html`). Renderizado a screenshots (`_design-ref/`) y sus tokens `:root` extraídos con `getComputedStyle` → `src/styles/tokens.css`. Precedencia: **el diseño de referencia manda sobre los defaults del kit**. Los componentes de vista (`LayoutBase`, `MasterCrud`) imponen un look distinto al mockup, por lo que la presentación se **compone a medida** con los tokens de marca; los primitivos del kit quedan disponibles y documentados donde encajarían.

## Gotchas confirmados

- `npm run build` (con `tsc`) puede fallar por drift de tipos del base; **`npx vite build` (esbuild) compila limpio** — es el usado.
- `routeTree.gen.ts` se autogenera por el plugin de TanStack en cada build; no editar a mano.
- Entregable estático: `vite-plugin-singlefile` + **hash history** (`createHashHistory`) → `propuesta-app.html` autocontenido que abre como `file://` sin servidor.
- `QueryClientProvider` ya provisto por `App.tsx` (`config/query-client.ts`).
