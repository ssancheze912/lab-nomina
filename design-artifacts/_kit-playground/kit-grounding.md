# Kit Grounding — siesa-ui-kit

Verificación de la librería usada por el prototipo **Maestro de Conceptos de Nómina**.
Fuente de verdad frente al catálogo `llms.txt`: **gana este grounding** (usa el export real).

- **Paquete:** `siesa-ui-kit` · **Versión:** `1.0.109` (fijada por BaseFrontend)
- **Import:** `import { X } from 'siesa-ui-kit'`. Estilos: `import 'siesa-ui-kit/styles.css'`.
- **Build verificado:** `npx vite build` → exit 0 (507 módulos). `npm run dev` render OK en :3010.

## Inventario real (export de `dist/index.d.ts`)
Componentes: Alert, Avatar, Badge, Button, Checkbox, ContactManager, DescriptionList, Divider,
Dropdown, FileUploader, GenericEntities, Info, Input, **LayoutContent**, LookupField, MasterCrud,
Navbar, NavigationRail, Notification, Pagination, Radio, Select, Switch, Table, Tabs, Textarea, Toast.
Views: LayoutBase, ListView, LoginView, ProductsView, RecoverPasswordView, TableLayoutView.

## Contratos de props clave (los que importan para este alcance)
- **Button:** usa `type` (`default|outline|outline-solid|plain`), NO `variant`. Iconos `leftIcon`/`rightIcon`.
- **Badge:** `label` requerido + `color` (paleta tailwind). NO `variant`/`status`.
- **Input/Textarea:** `onChange(e: ChangeEvent)` **event-based**. `label`, `errorMessage`, `helperText`.
- **Select/Tabs:** `onChange(value)` / `onChange(id)` **value-based**; `options`/`items` requeridos.
- **Switch:** `checked` + `onChange(e)` (leer `e.target.checked`).
- **LayoutBase:** `userDropdown` **requiere `avatar`**; `navigationItems[]`; render con rail lateral.
- **MasterCrud<T>:** `service.getAll(params{page,limit,search})→{data,total}`; `fields[]` con `accessorKey/header/type/config`.
- **LookupField:** server-driven, `fetcher(entity,req)→{data,page,pageSize}`, records con `Id` PascalCase.

## Tabla "asumido → real / no existe"
| Asumido | Realidad |
|---|---|
| `Card` en el kit | **No existe** → compuesto custom con tokens del mockup. |
| `ButtonGroup` | **No existe** → control custom. |
| `ContentLayout` | Es **`LayoutContent`**. |
| `Button` con `variant` | Usa `type` + `leftIcon`/`rightIcon`. |
| `Badge` con `text`/`status` | Usa `label` + `color`. |
| `Select/Tabs onChange(e)` | Value-based. |
| `Input/Switch/Textarea onChange(value)` | Event-based. |
| `RadioGroup` | No existe; componer con `name`. |
| zod `required_error`/`invalid_type_error` | zod v4: usar `z.enum`, `.min(1,'msg')`. |

## Decisiones de este prototipo (fidelidad al diseño de referencia manda — §3C)
El diseño de referencia (`Maestro de conceptos - Siesa v5.html`) usa una **barra superior de app sin
rail lateral**, tabla limpia con pills de color, y un editor con tiles de contexto + panel de resumen
con donut. Esto **diverge del look por defecto** de `LayoutBase`/`MasterCrud`, así que:

- **Shell custom** (barra superior en `routes/_app.tsx`) en vez de `LayoutBase` (que impone rail).
- **Tabla, tiles, donut, pills, resumen: compuestos a medida** con los tokens del mockup
  (`src/styles/tokens.css`, copiados verbatim del `:root` del mockup).
- **Primitivos nativos** (input/textarea styled con tokens) donde el kit no añade fidelidad.
- Iconografía: `@heroicons/react` (ya en BaseFrontend).

Registrado en el design log. Todo el texto de UI en español.
