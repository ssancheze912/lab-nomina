# Kit Grounding — siesa-ui-kit

Documento de verificación de la librería usada para el prototipo **Maestro de Conceptos de Nómina**.

- **Paquete:** `siesa-ui-kit`
- **Versión:** `1.0.109` (declarada `^1.0.109` en `package.json`)
- **Import:** SIEMPRE `import { X } from 'siesa-ui-kit'`. Estilos: `import 'siesa-ui-kit/styles.css'`.
- **Tipos fuente:** `node_modules/siesa-ui-kit/dist/**/*.d.ts`.

## Inventario real verificado (exportado desde `dist/index.d.ts`)
Componentes: Alert, Avatar, Badge, Button, Checkbox, ContactManager, DescriptionList, Divider,
Dropdown, FileUploader, GenericEntities, Info, Input, **LayoutContent**, LookupField, MasterCrud,
Navbar, NavigationRail, Notification, Pagination, Radio, Select, Switch, Table, Tabs, Textarea, Toast.
Views: LayoutBase, ListView, LoginView, ProductsView, RecoverPasswordView, TableLayoutView.

## Firmas de props de los componentes en uso

### MasterCrud `<T>`
Requeridos: `title`, `entityName`, `fields: MasterCrudField<T>[]`, `service: CrudService<T>`.
- `service.getAll(params, companyData?) => Promise<{ data: T[]; total: number }>` — **método `getAll`** (no `list`); `params: { page /*1-indexed*/, limit, search?, sortBy?, sortDirection?, filters? }`. Ojo: `limit` (no `pageSize`).
- `service.create / update / delete` requeridos. `delete(id, companyData?, operation?)`.
- `fields[]`: `{ accessorKey, header, type: 'text'|'number'|'email'|'date'|'boolean'|'select'|'lookup', config?, options?, lookupConfig?, renderCell?, renderInput? }`.
- `config`: `required` (bool o `(formData)=>bool`), `showInList`, `searchable`, `sortable`, `cardPosition`, `trueLabel`/`falseLabel`, `colSpan`, `columnWidth`, `align`, `placeholder`, `helperText`, etc.
- `permissions`: `{ canRead?, canCreate?, canUpdate?, canDelete?, canChangeStatus?, canOverrideMultiCompany? }`.
- Navegación a editor custom: `showCreateButton={false}` + `showDefaultEditAction={false}` + `globalActions` (botón toolbar) + `actions` (acción por fila). `MasterCrudAction`: `{ id?, name: string|fn, action?: (record, companyData?)=>void, icon?, order?, disabled?, displayType?: 'direct'|'menu' }`.
- `schema` es aceptado (prop real; se pasa el zod schema).

### Button
- Usa **`type`** (`'default'|'outline'|'outline-solid'|'plain'`), NO `variant`.
- Iconos: **`leftIcon`/`rightIcon`** (no `icon`). `onClick(event)`. `size`, `htmlType`, `disabled`, `fullWidth`.

### Badge
- **`label`** requerido. `color` (paleta tailwind: `green|red|blue|primary|...`). NO `variant`/`status`. `leftIcon`, `count`.

### Input / Textarea
- `onChange(e: ChangeEvent)` **basado en evento** (nativo). `label`, `errorMessage`, `error`, `helperText`, `placeholder`, `leftIcon`/`rightIcon`. Textarea añade `rows`, `resize`.

### Select
- **`options: {value,label,disabled?,icon?}[]`** requerido. `onChange(value)` **recibe el valor, NO evento**. `value`, `label`, `placeholder`, `error`, `required`.

### Switch
- `checked` + `onChange(e: ChangeEvent)` **evento** (leer `e.target.checked`). `label`, `description`, `labelPosition`.

### Radio
- Input individual: `value`, `name`, `checked`, `onChange(e)`, `label`. **NO existe `RadioGroup`** — se compone con `name` compartido.

### Tabs
- **`items: {id,label,icon?,badge?,disabled?}[]`** (prop `items`, no `tabs`). `activeId` (no `active`), `onChange(id)`.

### LookupField `<TRecord>`
- Server-driven. `entity`, `displayFields`, `value: string|null`, `onChange(record, prev)` (recibe el **record**), `fetcher(entity, req) => Promise<{ data, page, pageSize }>` (**sin `total`**). Records con **`Id` PascalCase**. `displayTemplate?`, `filters?`, `disabled?`.

### LayoutBase
- `productName`, `siesaLogoPath`, `siesaLogoWidth/Height`.
- **`userDropdown` requiere `avatar` (string URL/dataURI) + `name`** (email opcional).
- `navigationItems: {id,label,icon,isCollapsible?,children?,active?,onClick?}[]`.
- `navigationRailProps` (Partial): `onSearch`, `onItemClick`, `labels`.

### Divider / Alert / DescriptionList
- Divider: `type: 'default'|'soft'` (renderiza `<hr>`). Alert: `title` requerido, `description`, `onConfirm/onCancel`. DescriptionList: `{ term, details }` (una fila clave-valor).

## Tabla "asumido → real / no existe"
| Asumido | Realidad |
|---|---|
| `Card` en el kit | **No existe** → componente custom (`presentation/components/Card.tsx`, tokens del mockup). |
| `ButtonGroup` en el kit | **No existe** → control segmentado custom (`NaturalezaSegmented`, botones/tokens). |
| `ContentLayout` | Es **`LayoutContent`** (usamos `LayoutBase` como shell). |
| `Button` con `variant` | Usa **`type`**; iconos vía `leftIcon`/`rightIcon`. |
| `Badge` con `text`/`status` | Usa **`label`** + `color`. |
| `Select`/`Tabs` `onChange(e)` | **Value-based**: `onChange(value)` / `onChange(id)`. |
| `Input`/`Switch`/`Textarea` `onChange(value)` | **Event-based** (`ChangeEvent`). |
| MasterCrud service `list()` / `pageSize` / `{items,totalCount}` | Es **`getAll`**, param **`limit`**, respuesta **`{data,total}`**. |
| LookupField fetcher `{data,total}` | Es **`{data,page,pageSize}`**; records con **`Id`** PascalCase. |
| `RadioGroup` | **No existe**; componer con `name`. |
| zod `required_error`/`invalid_type_error` | **zod v4**: rompen. Usar `z.enum([...])`, `.min(1,'msg')`, `{ error: 'msg' }`. |
| `LayoutBase.userDropdown` sin avatar | **`avatar` es obligatorio**. |
</content>
