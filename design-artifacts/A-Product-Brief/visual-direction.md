---
type: wds-visual-direction
status: bridged-from-planning
source: siesa-planning-bridge
generated_date: "2026-07-13"
source_files:
  - scratchpad/mockup/template.html (decoded high-fidelity mockup — :root token block)
  - _siesa-agents/resources/ux-ui/ux-design-specification.md (Siesa corporate base)
  - _bmad-output/planning-artifacts/ux-design-specification.md §5
---

# Visual Direction — Maestro de Conceptos de Nómina

> Brand tokens extracted verbatim from the decoded mockup `template.html` (`:root`) and the Siesa corporate base UX spec. These are the design tokens Freya inherits into Phase 4; they are not re-derived downstream.

## 1. Color — Brand

### Primary — Siesa Blue (`--primary-600 = #2563eb`, Siesa wordmark blue)

| Token | Value |
|---|---|
| `--primary-50`  | `#eff6ff` |
| `--primary-100` | `#dbeafe` |
| `--primary-200` | `#bfdbfe` |
| `--primary-300` | `#93c5fd` |
| `--primary-400` | `#60a5fa` |
| `--primary-500` | `#3b82f6` |
| `--primary-600` | `#2563eb` |
| `--primary-700` | `#1d4ed8` |
| `--primary-800` | `#1e40af` |
| `--primary-900` | `#1e3a8a` |
| `--primary-950` | `#172554` |

Used for CTAs, links, focus rings, and the active navigation state.

> Reconciliation: the corporate base UX spec cites the primary as `#0e79fd`. The extracted brand token (mockup) is `#2563eb`. This bridge treats `#2563eb` as authoritative (⚠️ confirm with brand).

### Secondary — Neutral / Ink (slate)

`--secondary-50 #f8fafc` · `100 #f1f5f9` · `200 #e2e8f0` · `300 #cbd5e1` · `400 #94a3b8` · `500 #64748b` · `600 #475569` · `700 #334155` · `800 #1e293b` · `900 #0f172a` · `950 #020617`. Drives text, surfaces, and borders. Never used as brand accent.

### Tertiary — Warm accent (Amber)

`--tertiary-50 #fffbeb` · `100 #fef3c7` · `200 #fde68a` · `300 #fcd34d` · `400 #fbbf24` · `500 #f59e0b` · `600 #d97706` · `700 #b45309` · `800 #92400e` · `900 #78350f` · `950 #451a03`. Supporting accent for dashboards / data viz and "modo específico" tags.

### Semantic

- **success** `50 #f0fdf4` · `100 #dcfce7` · `500 #22c55e` · `600 #16a34a` · `700 #15803d` — Activo, Devengo.
- **warning** `50 #fffbeb` · `100 #fef3c7` · `500 #f59e0b` · `600 #d97706` · `700 #b45309` — reference-lock caution.
- **danger** `50 #fef2f2` · `100 #fee2e2` · `500 #ef4444` · `600 #dc2626` · `700 #b91c1c` — validation / destructive.
- **info** `50 #eff6ff` · `100 #dbeafe` · `500 #3b82f6` · `600 #2563eb` · `700 #1d4ed8` — override / informational banners.

## 2. Typography

- **Family:** `--font-sans: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`. Mono: `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace` (used for `code`).
- **Weights — three only:** `--weight-light 300` / `--weight-regular 400` / `--weight-bold 700` (medium/semibold resolve to Bold).
- **Sizes:** `xs 12 · sm 14 · base 16 · lg 18 · xl 20 · 2xl 24 · 3xl 30 · 4xl 36 · 5xl 48` (px). Min body 16px, max line length 75ch.
- **Line height:** tight 1.15 · snug 1.3 · normal 1.5 · relaxed 1.65. **Tracking:** tight -0.02em · normal 0 · wide 0.04em.

## 3. Spacing (4px base)

`0` · `1 4px` · `2 8px` · `3 12px` · `4 16px` · `5 20px` · `6 24px` · `8 32px` · `10 40px` · `12 48px` · `16 64px` · `20 80px` · `24 96px`. Use `--space-*` tokens for padding, gap, margin — no hard-coded pixels. App shell `flex h-screen`; main content `p-6` (space-6); sections `space-y-6`.

## 4. Radius

`none 0` · `xs 2px` · `sm 4px` · `md 6px` · `lg 8px` · `xl 12px` · `2xl 16px` · `3xl 24px` · `full 9999px`. Cards and buttons default to `md` (6px); cards in the corporate spec use `xl` (12px); badges/tags use `full` (pills).

## 5. Shadow (elevation)

- `xs` `0 1px 2px 0 rgb(15 23 42 / 0.05)` — resting cards
- `sm` `0 1px 3px 0 rgb(15 23 42 / 0.08), 0 1px 2px -1px rgb(15 23 42 / 0.06)`
- `md` `0 4px 6px -1px rgb(15 23 42 / 0.08), 0 2px 4px -2px rgb(15 23 42 / 0.06)` — hover
- `lg` `0 10px 15px -3px rgb(15 23 42 / 0.08), 0 4px 6px -4px rgb(15 23 42 / 0.06)`
- `xl` `0 20px 25px -5px rgb(15 23 42 / 0.10), 0 8px 10px -6px rgb(15 23 42 / 0.06)` — popovers
- `2xl` `0 25px 50px -12px rgb(15 23 42 / 0.20)` — dialogs
- `inner` `inset 0 2px 4px 0 rgb(15 23 42 / 0.05)`
- `primary` `0 10px 30px -10px rgb(37 99 235 / 0.45)` — brand-tinted, hero CTAs only

## 6. Motion

Durations: `instant 80ms · fast 150ms · normal 240ms · slow 360ms`. Easing: `--ease-standard cubic-bezier(0.2, 0.8, 0.2, 1)` (everyday UI), `--ease-spring cubic-bezier(0.34, 1.56, 0.64, 1)` (playful).

## 7. Dark mode (`[data-theme="dark"]` mirrors)

Surface/text/border aliases flip; brand/semantic scales are shared.

| Alias | Light | Dark (`[data-theme="dark"]`) |
|---|---|---|
| `--surface-page` | `secondary-50` | `secondary-950` |
| `--surface-card` | `#ffffff` | `secondary-900` |
| `--surface-sunken` | `secondary-100` | `#000000` |
| `--surface-overlay` | `rgba(15,23,42,0.55)` | `rgba(0,0,0,0.7)` |
| `--text-primary` | `secondary-950` | `secondary-50` |
| `--text-secondary` | `secondary-600` | `secondary-300` |
| `--text-muted` | `secondary-500` | `secondary-400` |
| `--text-inverse` | `#ffffff` | `secondary-950` |
| `--text-link` | `primary-600` | `primary-400` |
| `--border-subtle` | `secondary-200` | `secondary-800` |
| `--border-default` | `secondary-300` | `secondary-700` |
| `--border-strong` | `secondary-400` | `secondary-600` |
| `--border-focus` | `primary-400` | `primary-500` |

The WDS prototype and implementation MUST render correctly in both themes (Tailwind `class` strategy on `html`, `next-themes`, default `system` per base spec; mockup uses `data-theme`).

## 8. Iconography & assets

Heroicons primary, Font Awesome 6.5+ fallback. Sizes `w-4 h-4` inline … `w-8 h-8` feature. Lock icon on reference-locked fields; info dot for override indicator. Siesa SVG logo (blue/white); `react-loading-skeleton` for loading; `sonner` toasts bottom-right.

---

_Provenance: token values extracted verbatim from `scratchpad/mockup/template.html` `:root` / `[data-theme="dark"]` blocks and `_siesa-agents/resources/ux-ui/ux-design-specification.md`. No values invented._
