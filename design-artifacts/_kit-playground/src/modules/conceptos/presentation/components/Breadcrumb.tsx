import { Link } from '@tanstack/react-router'
import { Fragment } from 'react'

export interface Crumb {
  label: string
  to?: string
  current?: boolean
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--text-sm)', fontWeight: 500 }}>
      {items.map((it, i) => (
        <Fragment key={i}>
          {i > 0 && <span style={{ color: 'var(--border-default)' }}>/</span>}
          {it.current ? (
            <span style={{ color: 'var(--text-muted)' }}>{it.label}</span>
          ) : it.to ? (
            <Link to={it.to} style={{ color: 'var(--text-link)', textDecoration: 'none' }}>{it.label}</Link>
          ) : (
            <span style={{ color: 'var(--text-link)' }}>{it.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  )
}
