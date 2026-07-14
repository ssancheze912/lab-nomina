import { Link } from '@tanstack/react-router'
import type { Naturaleza, Estado } from '../../domain/concepto.enums'

type Crumb = { label: string; to?: string }

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-3)' }}>
      {items.map((c, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          {c.to ? (
            <Link to={c.to} style={{ color: 'var(--text-link)', textDecoration: 'none' }}>{c.label}</Link>
          ) : (
            <span style={{ color: 'var(--text-muted)' }}>{c.label}</span>
          )}
          {i < items.length - 1 && <span style={{ color: 'var(--text-muted)' }}>/</span>}
        </span>
      ))}
    </nav>
  )
}

export function Pill({ label, bg, color }: { label: string; bg: string; color: string }) {
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center',
        padding: '2px 10px', borderRadius: 'var(--radius-full)',
        fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)',
        background: bg, color,
      }}
    >
      {label}
    </span>
  )
}

export function NaturalezaPill({ value }: { value: Naturaleza }) {
  return value === 'Devengo'
    ? <Pill label="Devengo" bg="var(--success-100)" color="var(--success-700)" />
    : <Pill label="Deducción" bg="var(--danger-100)" color="var(--danger-700)" />
}

export function EstadoPill({ value }: { value: Estado }) {
  return value === 'Activo'
    ? <Pill label="Activo" bg="var(--primary-100)" color="var(--primary-700)" />
    : <Pill label="Inactivo" bg="var(--secondary-200)" color="var(--secondary-600)" />
}
