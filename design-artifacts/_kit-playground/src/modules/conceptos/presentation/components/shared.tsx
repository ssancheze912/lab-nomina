import { useSyncExternalStore, type ReactNode, type CSSProperties } from 'react'
import { subscribeConceptos, getConceptos, getStats, getOverrides } from '@/lib/mock/conceptos.mock'
import type { Naturaleza, Estado } from '../../domain/concepto.enums'

/* ---- store hooks ---- */
export function useConceptos() {
  return useSyncExternalStore(subscribeConceptos, getConceptos, getConceptos)
}
export function useConceptoStats() {
  return useSyncExternalStore(subscribeConceptos, getStats, getStats)
}
export function useOverrides() {
  return useSyncExternalStore(subscribeConceptos, getOverrides, getOverrides)
}

/* ---- pills / badges ---- */
function Pill({ children, bg, color, style }: { children: ReactNode; bg: string; color: string; style?: CSSProperties }) {
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '3px 10px', borderRadius: 'var(--radius-full)',
        fontSize: 'var(--text-xs)', fontWeight: 600, lineHeight: 1.2,
        background: bg, color, whiteSpace: 'nowrap', ...style,
      }}
    >
      {children}
    </span>
  )
}

export function NaturalezaPill({ value }: { value: Naturaleza }) {
  return value === 'Devengo'
    ? <Pill bg="var(--success-100)" color="var(--success-700)">Devengo</Pill>
    : <Pill bg="var(--danger-100)" color="var(--danger-600)">Deducción</Pill>
}

export function EstadoPill({ value }: { value: Estado }) {
  return value === 'Activo'
    ? <Pill bg="var(--info-100)" color="var(--info-700)">Activo</Pill>
    : <Pill bg="var(--secondary-100)" color="var(--secondary-500)">Inactivo</Pill>
}

export function AmbitoPill({ children = 'Catálogo global' }: { children?: ReactNode }) {
  return <Pill bg="var(--primary-100)" color="var(--primary-700)">{children}</Pill>
}

export function PendienteBadge() {
  return <Pill bg="var(--warning-100)" color="var(--warning-700)">Pendiente</Pill>
}
export function CompletoBadge() {
  return <Pill bg="var(--success-100)" color="var(--success-700)">Completo</Pill>
}

/* ---- card genérica (superficie blanca con borde) ---- */
export function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        background: 'var(--surface-card)', border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-sm)', ...style,
      }}
    >
      {children}
    </div>
  )
}
