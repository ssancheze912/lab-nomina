import type { CSSProperties, ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  /** Estilo de tarjeta específica (borde ámbar). */
  spec?: boolean
  padded?: boolean
  style?: CSSProperties
}

/**
 * Tarjeta simple con tokens Siesa (gap del kit: no existe `Card` en siesa-ui-kit).
 * fondo --surface-card, borde --border-subtle, radio --radius-xl, sombra --shadow-xs.
 */
export function Card({ children, spec = false, padded = true, style }: CardProps) {
  return (
    <div
      style={{
        background: 'var(--surface-card)',
        border: `1px solid ${spec ? 'var(--tertiary-300)' : 'var(--border-subtle)'}`,
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-xs)',
        overflow: 'hidden',
        padding: padded ? 'var(--space-6)' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
