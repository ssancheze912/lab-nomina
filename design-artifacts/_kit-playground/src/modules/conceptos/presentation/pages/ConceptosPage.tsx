import { useMemo, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { MagnifyingGlassIcon, PlusIcon, BuildingOffice2Icon } from '@heroicons/react/20/solid'
import { useConceptos, useConceptoStats, NaturalezaPill, EstadoPill, AmbitoPill, Card } from '../components/shared'
import { Breadcrumb } from '../components/Breadcrumb'

const COLS: { key: string; label: string; width?: string }[] = [
  { key: 'codigo', label: 'Código', width: '110px' },
  { key: 'nombre', label: 'Nombre' },
  { key: 'naturaleza', label: 'Naturaleza', width: '150px' },
  { key: 'modo', label: 'Modo de liquidación', width: '260px' },
  { key: 'estado', label: 'Estado', width: '120px' },
]

const th: React.CSSProperties = {
  textAlign: 'left', padding: '12px 20px', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-muted)',
  background: 'var(--surface-sunken)', borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'nowrap',
}
const td: React.CSSProperties = { padding: '16px 20px', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }

export function ConceptosPage() {
  const navigate = useNavigate()
  const conceptos = useConceptos()
  const stats = useConceptoStats()
  const [q, setQ] = useState('')

  const rows = useMemo(() => {
    const lq = q.trim().toLowerCase()
    if (!lq) return conceptos
    return conceptos.filter((c) => c.codigo.toLowerCase().includes(lq) || c.nombre.toLowerCase().includes(lq))
  }, [conceptos, q])

  return (
    <div style={{ padding: '24px 40px 48px' }}>
      <Breadcrumb items={[{ label: 'Nómina' }, { label: 'Maestros' }, { label: 'Conceptos', current: true }]} />

      {/* Título + acciones */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, marginBottom: 20 }}>
        <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: 'var(--tracking-tight)', margin: 0 }}>
          Conceptos de nómina
        </h1>
        <AmbitoPill>{`Catálogo global · ${stats.total}`}</AmbitoPill>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate({ to: '/conceptos/empresa' })} style={ghostBtn} title="Ver y activar conceptos para la compañía en curso">
            <BuildingOffice2Icon style={{ width: 16, height: 16 }} /> Estado por empresa
          </button>
          <SearchBox value={q} onChange={setQ} />
          <button onClick={() => navigate({ to: '/conceptos/nuevo' })} style={primaryBtn}>
            <PlusIcon style={{ width: 16, height: 16 }} /> Crear concepto
          </button>
        </div>
      </div>

      {/* Tabla */}
      <Card style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>{COLS.map((c) => <th key={c.key} style={{ ...th, width: c.width }}>{c.label}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}
                onClick={() => navigate({ to: '/conceptos/$id', params: { id: String(c.id) } })}
                style={{ cursor: 'pointer' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--secondary-50)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
                <td style={{ ...td, fontWeight: 700, color: 'var(--text-primary)' }}>{c.codigo}</td>
                <td style={{ ...td, color: 'var(--text-primary)' }}>{c.nombre}</td>
                <td style={td}><NaturalezaPill value={c.naturaleza} /></td>
                <td style={td}>{c.modoLiquidacion}</td>
                <td style={td}><EstadoPill value={c.estado} /></td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td style={{ ...td, textAlign: 'center', color: 'var(--text-muted)' }} colSpan={COLS.length}>Sin resultados para “{q}”.</td></tr>
            )}
          </tbody>
        </table>
        <div style={{ padding: '14px 20px', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
          Mostrando {rows.length} de {stats.total} conceptos
        </div>
      </Card>
    </div>
  )
}

function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ position: 'relative', width: 320 }}>
      <MagnifyingGlassIcon style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'var(--text-muted)' }} />
      <input
        value={value} onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar por código o nombre"
        style={{
          width: '100%', height: 40, padding: '0 12px 0 36px', fontSize: 'var(--text-sm)',
          border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)',
          background: 'var(--surface-card)', color: 'var(--text-primary)', outline: 'none',
        }}
      />
    </div>
  )
}

const primaryBtn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 8, height: 40, padding: '0 16px',
  background: 'var(--primary-600)', color: 'var(--text-inverse)', border: 'none',
  borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-sm)', fontWeight: 600,
  cursor: 'pointer', boxShadow: 'var(--shadow-primary)', whiteSpace: 'nowrap',
}
const ghostBtn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 8, height: 40, padding: '0 14px',
  background: 'var(--surface-card)', color: 'var(--text-secondary)', border: '1px solid var(--border-default)',
  borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-sm)', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
}
