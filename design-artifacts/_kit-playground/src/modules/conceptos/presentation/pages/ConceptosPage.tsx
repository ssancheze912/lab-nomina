import { useMemo, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/20/solid'
import { conceptosDB, CATALOGO_STATS } from '@/lib/mock/conceptos.mock'
import { Breadcrumb, NaturalezaPill, EstadoPill } from '../components/shared'

const thStyle: React.CSSProperties = {
  textAlign: 'left',
  padding: '12px 16px',
  fontSize: 'var(--text-xs)',
  fontWeight: 'var(--weight-bold)',
  letterSpacing: 'var(--tracking-wide)',
  textTransform: 'uppercase',
  color: 'var(--text-muted)',
  background: 'var(--secondary-50)',
  borderBottom: '1px solid var(--border-subtle)',
}
const tdStyle: React.CSSProperties = {
  padding: '14px 16px',
  fontSize: 'var(--text-sm)',
  color: 'var(--text-primary)',
  borderBottom: '1px solid var(--border-subtle)',
}

export function ConceptosPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return conceptosDB
    return conceptosDB.filter(
      (c) => c.codigo.toLowerCase().includes(q) || c.nombre.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div>
      <Breadcrumb items={[{ label: 'Nómina', to: '/conceptos' }, { label: 'Maestros', to: '/conceptos' }, { label: 'Conceptos' }]} />

      {/* Encabezado */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)', marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <h1 style={{ margin: 0, fontSize: 'var(--text-3xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)', letterSpacing: 'var(--tracking-tight)' }}>
            Conceptos de nómina
          </h1>
          <span style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 12px', borderRadius: 'var(--radius-full)', background: 'var(--primary-100)', color: 'var(--primary-700)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)' }}>
            Catálogo global · {CATALOGO_STATS.total}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <div style={{ position: 'relative', width: 320 }}>
            <MagnifyingGlassIcon width={18} height={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por código o nombre"
              style={{ width: '100%', height: 40, borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', padding: '0 var(--space-3) 0 38px', fontSize: 'var(--text-sm)', color: 'var(--text-primary)', outline: 'none' }}
            />
          </div>
          <button
            onClick={() => navigate({ to: '/conceptos/nuevo' })}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', height: 40, padding: '0 var(--space-4)', borderRadius: 'var(--radius-lg)', border: 'none', background: 'var(--primary-600)', color: '#fff', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}
          >
            <PlusIcon width={18} height={18} /> Crear concepto
          </button>
        </div>
      </div>

      {/* Tabla */}
      <div style={{ background: 'var(--surface-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-subtle)', overflow: 'hidden', boxShadow: 'var(--shadow-xs)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, width: 120 }}>Código</th>
              <th style={thStyle}>Nombre</th>
              <th style={{ ...thStyle, width: 160 }}>Naturaleza</th>
              <th style={{ ...thStyle, width: 260 }}>Modo de liquidación</th>
              <th style={{ ...thStyle, width: 120 }}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr
                key={c.id}
                onClick={() => navigate({ to: '/conceptos/$id', params: { id: c.id } })}
                style={{ cursor: 'pointer' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--secondary-50)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <td style={{ ...tdStyle, fontWeight: 'var(--weight-bold)' }}>{c.codigo}</td>
                <td style={tdStyle}>{c.nombre}</td>
                <td style={tdStyle}><NaturalezaPill value={c.naturaleza} /></td>
                <td style={{ ...tdStyle, color: 'var(--text-secondary)' }}>{c.modoLiquidacion}</td>
                <td style={tdStyle}><EstadoPill value={c.estado} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
        Mostrando {rows.length} de {CATALOGO_STATS.total} conceptos
      </p>
    </div>
  )
}
