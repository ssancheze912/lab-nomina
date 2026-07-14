import { useState, type CSSProperties } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useConceptos } from '../../application/hooks/useConceptos'
import { modeLabel } from '../../domain/concepto.enums'
import type { Concepto } from '../../domain/concepto.types'

const TOTAL = 128 // Catálogo global (fijo, como en el mockup)

const th: CSSProperties = {
  fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-wide)',
  textTransform: 'uppercase', color: 'var(--text-secondary)',
}
const GRID = '90px 1fr 150px 280px 110px'

function Pill({ bg, fg, children }: { bg: string; fg: string; children: string }) {
  return (
    <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', padding: 'var(--space-1) var(--space-3)', borderRadius: 'var(--radius-full)', background: bg, color: fg }}>
      {children}
    </span>
  )
}

const searchIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
)

export function ConceptosPage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const { data } = useConceptos({ limit: 8, search: search || undefined })
  const rows = (data?.data ?? []) as Concepto[]

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-4)' }}>
        <a href="#" onClick={(e) => e.preventDefault()}>Nómina</a>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <a href="#" onClick={(e) => e.preventDefault()}>Maestros</a>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <span style={{ color: 'var(--text-secondary)' }}>Conceptos</span>
      </div>

      {/* Título + acciones */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
        <h1 style={{ margin: 0, fontSize: 'var(--text-3xl)', fontWeight: 'var(--weight-bold)', lineHeight: 'var(--leading-tight)' }}>Conceptos de nómina</h1>
        <Pill bg="var(--info-100)" fg="var(--info-700)">{`Catálogo global · ${TOTAL}`}</Pill>
        <div style={{ flex: 1 }} />
        <div style={{ position: 'relative', width: 320 }}>
          <span style={{ position: 'absolute', left: 'var(--space-3)', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'grid', placeItems: 'center' }}>{searchIcon}</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por código o nombre"
            style={{ width: '100%', height: 40, boxSizing: 'border-box', padding: '0 var(--space-4) 0 var(--space-8)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', outline: 'none' }}
          />
        </div>
        <button
          onClick={() => navigate({ to: '/conceptos/nuevo' })}
          style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', height: 40, fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', padding: '0 var(--space-5)', border: '1px solid var(--primary-700)', color: 'var(--text-inverse)', background: 'var(--primary-600)', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          Crear concepto
        </button>
      </div>

      {/* Tabla */}
      <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: GRID, gap: 'var(--space-3)', padding: 'var(--space-3) var(--space-6)', background: 'var(--surface-sunken)' }}>
          <div style={th}>Código</div>
          <div style={th}>Nombre</div>
          <div style={th}>Naturaleza</div>
          <div style={th}>Modo de liquidación</div>
          <div style={th}>Estado</div>
        </div>

        {rows.map((r) => (
          <div
            key={r.id}
            onClick={() => navigate({ to: '/conceptos/$id', params: { id: String(r.id) } })}
            style={{ display: 'grid', gridTemplateColumns: GRID, alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3) var(--space-6)', borderTop: '1px solid var(--border-subtle)', cursor: 'pointer' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--secondary-50)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '')}
          >
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', fontVariantNumeric: 'tabular-nums' }}>{r.code}</div>
            <div style={{ fontSize: 'var(--text-sm)' }}>{r.name}</div>
            <div>
              {r.natureType === 'Devengo'
                ? <Pill bg="var(--success-100)" fg="var(--success-700)">Devengo</Pill>
                : <Pill bg="var(--danger-100)" fg="var(--danger-700)">Deducción</Pill>}
            </div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{modeLabel(r.modeCode)}</div>
            <div>
              {r.isActive
                ? <Pill bg="var(--primary-100)" fg="var(--primary-700)">Activo</Pill>
                : <Pill bg="var(--secondary-100)" fg="var(--secondary-600)">Inactivo</Pill>}
            </div>
          </div>
        ))}

        <div style={{ display: 'flex', alignItems: 'center', padding: 'var(--space-3) var(--space-6)', borderTop: '1px solid var(--border-subtle)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
          {`Mostrando ${rows.length} de ${TOTAL} conceptos`}
        </div>
      </div>
    </div>
  )
}
