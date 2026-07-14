import type { NatureType } from '../../domain/concepto.types'

interface NaturalezaSegmentedProps {
  value: NatureType
  onChange: (v: NatureType) => void
  /** El modo fija la naturaleza (no editable). */
  locked?: boolean
}

const OPTIONS: { v: NatureType; label: string; desc: string; accent: string; bg: string; fg: string }[] = [
  { v: 'Devengo', label: 'Devengos', desc: 'Genera ingresos al empleado', accent: 'var(--success-500)', bg: 'var(--success-50)', fg: 'var(--success-700)' },
  { v: 'Deduccion', label: 'Deducciones', desc: 'Descuenta del pago', accent: 'var(--danger-500)', bg: 'var(--danger-50)', fg: 'var(--danger-700)' },
]

/** Control segmentado Devengos/Deducciones (no existe ButtonGroup en el kit). */
export function NaturalezaSegmented({ value, onChange, locked = false }: NaturalezaSegmentedProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
        {OPTIONS.map((o) => {
          const selected = value === o.v
          const dimmed = locked && !selected
          return (
            <button
              key={o.v}
              type="button"
              onClick={() => { if (!locked) onChange(o.v) }}
              style={{
                flex: 1,
                textAlign: 'left',
                padding: 'var(--space-3) var(--space-4)',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'var(--font-sans)',
                border: `1px solid ${selected ? o.accent : 'var(--border-default)'}`,
                background: selected ? o.bg : 'var(--surface-card)',
                color: selected ? o.fg : 'var(--text-secondary)',
                cursor: dimmed ? 'not-allowed' : 'pointer',
                opacity: dimmed ? 0.45 : 1,
                transition: 'all var(--duration-fast) var(--ease-standard)',
              }}
            >
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)' }}>{o.label}</div>
              <div style={{ fontSize: 'var(--text-xs)', opacity: 0.75, marginTop: 1 }}>{o.desc}</div>
            </button>
          )
        })}
      </div>
      {locked && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--tertiary-700)' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          El modo seleccionado fija la naturaleza
        </div>
      )}
    </div>
  )
}
