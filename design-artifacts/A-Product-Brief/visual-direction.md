# Dirección Visual — Maestro de Conceptos

Derivada del diseño de referencia entregado por el usuario: `Maestro de conceptos - Siesa v5.html` (renderizado en `_design-ref/mockup-lista.png` y `_design-ref/mockup-editor.png`). Su look **manda sobre los defaults del kit** (workflow_ext §3C). Tokens `:root` extraídos del mockup con `getComputedStyle` → `_kit-playground/src/styles/tokens.css`.

## Chrome de la aplicación

- **Barra superior, sin rail izquierdo.** Hamburguesa · marca Siesa · "Nómina Business" · buscador global · chip de usuario ("Laura Gómez · Versión 3.1.0.13"). Contrasta con `LayoutBase` del kit (que trae rail) → shell compuesto a medida.
- **Tipografía:** Inter (fallback system-ui/Segoe UI). Títulos `--text-4xl` bold, tracking apretado.

## Paleta (tokens del mockup)

| Rol | Token | Valor |
|---|---|---|
| Primario (acciones) | `--primary-600` | `#2563eb` |
| Superficie página | `--surface-page` | `#f8fafc` |
| Superficie tarjeta | `--surface-card` | `#ffffff` |
| Superficie hundida | `--surface-sunken` | `#f1f5f9` |
| Devengo (éxito) | `--success-100/700` | `#dcfce7` / `#15803d` |
| Deducción (peligro) | `--danger-100/600` | `#fee2e2` / `#dc2626` |
| Activo (info) | `--info-100/700` | `#dbeafe` / `#1d4ed8` |
| Pendiente (aviso) | `--warning-100/700` | `#fef3c7` / `#b45309` |
| Bordes | `--border-subtle/default` | `#e2e8f0` / `#cbd5e1` |

## Lenguaje de componentes

- **Pills** redondeadas (`--radius-full`) para Naturaleza y Estado.
- **Tiles de contexto** (4) en el editor: ícono en chip + label + valor; el activo va en `--primary-600` sólido con sombra `--shadow-primary`.
- **Stepper "SECCIONES"** con dot de estado (check verde = Completo, reloj ámbar = Pendiente).
- **Tarjetas** blancas, `--radius-2xl`, `--shadow-sm`, borde sutil.
- **Donut** SVG (Devengos azul `--primary-600`, Deducciones ámbar `--tertiary-500`) + barras "por modo".

Primitivos siesa-ui-kit (`Input/Textarea/Select/Switch/Badge/Button`) disponibles; se compuso a medida donde el mockup diverge del default del kit. Detalle en `_kit-playground/kit-grounding.md`.
