import { useMemo, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { PanelCompany } from 'siesa-ui-kit'
import {
  MagnifyingGlassIcon, BuildingOffice2Icon, MapPinIcon, DocumentTextIcon, GlobeAltIcon,
} from '@heroicons/react/20/solid'
import { useConceptos, useOverrides, NaturalezaPill, EstadoPill, Card } from '../components/shared'
import { Breadcrumb } from '../components/Breadcrumb'
import {
  COMPANIA_EN_CURSO, estadoResuelto, tieneOverride, setOverride, clearOverride,
} from '@/lib/mock/conceptos.mock'
import type { Concepto } from '../../domain/concepto.types'

const COLS: { key: string; label: string; width?: string }[] = [
  { key: 'codigo', label: 'Código', width: '110px' },
  { key: 'nombre', label: 'Nombre' },
  { key: 'naturaleza', label: 'Naturaleza', width: '150px' },
  { key: 'estado', label: 'Estado en la compañía', width: '230px' },
  { key: 'accion', label: 'Activación', width: '220px' },
]

const th: React.CSSProperties = {
  textAlign: 'left', padding: '12px 20px', fontSize: 'var(--text-xs)', fontWeight: 700,
  letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-muted)',
  background: 'var(--surface-sunken)', borderBottom: '1px solid var(--border-subtle)', whiteSpace: 'nowrap',
}
const td: React.CSSProperties = { padding: '14px 20px', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-subtle)' }

export function EstadoPorEmpresaPage() {
  const navigate = useNavigate()
  const conceptos = useConceptos()
  useOverrides() // re-render al cambiar overrides
  const [q, setQ] = useState('')

  const rows = useMemo(() => {
    const lq = q.trim().toLowerCase()
    if (!lq) return conceptos
    return conceptos.filter((c) => c.codigo.toLowerCase().includes(lq) || c.nombre.toLowerCase().includes(lq))
  }, [conceptos, q])

  const c = COMPANIA_EN_CURSO

  return (
    <div style={{ padding: '24px 40px 48px' }}>
      <Breadcrumb items={[{ label: 'Nómina' }, { label: 'Maestros' }, { label: 'Conceptos' }, { label: 'Estado por empresa', current: true }]} />

      {/* Encabezado de compañía en curso — siesa-ui-kit PanelCompany (FR28 · Story 1-5.07 · AC-E1-5.5) */}
      <div style={{ marginTop: 12, marginBottom: 20 }}>
        <PanelCompany
          companyName={c.companyName}
          companyId={c.companyId}
          fields={[
            { label: 'Centro de operación', value: c.centroOperacion, icon: <BuildingOffice2Icon style={{ width: 18, height: 18 }} /> },
            { label: 'Sucursal', value: c.sucursal, icon: <MapPinIcon style={{ width: 18, height: 18 }} /> },
            { label: 'Documento de contexto', value: c.documento, icon: <DocumentTextIcon style={{ width: 18, height: 18 }} />, isDocument: true },
          ]}
        />
      </div>

      {/* Título + alcance + búsqueda */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
        <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: 'var(--tracking-tight)', margin: 0 }}>
          Estado por empresa
        </h1>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px', borderRadius: 'var(--radius-full)',
          fontSize: 'var(--text-xs)', fontWeight: 600, background: 'var(--info-100)', color: 'var(--info-700)',
        }}>Contexto de compañía</span>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate({ to: '/conceptos' })} style={ghostBtn}>
            <GlobeAltIcon style={{ width: 16, height: 16 }} /> Catálogo global
          </button>
          <SearchBox value={q} onChange={setQ} />
        </div>
      </div>

      <p style={{ margin: '0 0 16px', fontSize: 'var(--text-sm)', color: 'var(--text-muted)', maxWidth: 760 }}>
        Activa o inactiva cada concepto <strong>solo para esta compañía</strong>. No modifica la definición global ni afecta a otras compañías.
        Sin override, el estado se hereda del catálogo global.
      </p>

      {/* Tabla de resolución override-then-base */}
      <Card style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>{COLS.map((col) => <th key={col.key} style={{ ...th, width: col.width }}>{col.label}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row) => <OverrideRow key={row.id} concepto={row} />)}
            {rows.length === 0 && (
              <tr><td style={{ ...td, textAlign: 'center', color: 'var(--text-muted)' }} colSpan={COLS.length}>Sin resultados para “{q}”.</td></tr>
            )}
          </tbody>
        </table>
        <div style={{ padding: '14px 20px', fontSize: 'var(--text-sm)', color: 'var(--text-muted)' }}>
          Mostrando {rows.length} de {conceptos.length} conceptos · resueltos para {c.companyName}
        </div>
      </Card>
    </div>
  )
}

function OverrideRow({ concepto }: { concepto: Concepto }) {
  const estado = estadoResuelto(concepto)
  const overridden = tieneOverride(concepto.id)
  const activo = estado === 'Activo'
  return (
    <tr
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--secondary-50)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
      <td style={{ ...td, fontWeight: 700, color: 'var(--text-primary)' }}>{concepto.codigo}</td>
      <td style={{ ...td, color: 'var(--text-primary)' }}>{concepto.nombre}</td>
      <td style={td}><NaturalezaPill value={concepto.naturaleza} /></td>
      <td style={td}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <EstadoPill value={estado} />
          {overridden
            ? <OverrideTag />
            : <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Heredado del global</span>}
        </div>
      </td>
      <td style={td}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Toggle activo={activo} onToggle={() => setOverride(concepto.id, !activo)} />
          {overridden && (
            <button onClick={() => clearOverride(concepto.id)} style={linkBtn} title="Quita el override; el estado vuelve a heredar el catálogo global">
              Restablecer
            </button>
          )}
        </div>
      </td>
    </tr>
  )
}

/** Marcador de override de empresa (dot Info + etiqueta al pasar el mouse). */
function OverrideTag() {
  return (
    <span
      title="El estado proviene de un override específico de esta compañía"
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6, padding: '2px 8px', borderRadius: 'var(--radius-full)',
        fontSize: 'var(--text-xs)', fontWeight: 600, background: 'var(--warning-100)', color: 'var(--warning-700)', cursor: 'default',
      }}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--warning-500, #d97706)' }} />
      Override de empresa
    </span>
  )
}

function Toggle({ activo, onToggle }: { activo: boolean; onToggle: () => void }) {
  return (
    <button
      role="switch" aria-checked={activo} onClick={onToggle}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8, height: 30, padding: '0 4px 0 0',
        border: 'none', background: 'transparent', cursor: 'pointer',
      }}>
      <span style={{
        position: 'relative', width: 38, height: 22, borderRadius: 'var(--radius-full)',
        background: activo ? 'var(--primary-600)' : 'var(--secondary-200, #cbd5e1)', transition: 'background .15s',
      }}>
        <span style={{
          position: 'absolute', top: 3, left: activo ? 19 : 3, width: 16, height: 16, borderRadius: '50%',
          background: '#fff', boxShadow: 'var(--shadow-sm)', transition: 'left .15s',
        }} />
      </span>
      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: activo ? 'var(--primary-700)' : 'var(--text-muted)' }}>
        {activo ? 'Activo' : 'Inactivo'}
      </span>
    </button>
  )
}

function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ position: 'relative', width: 300 }}>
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

const ghostBtn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 8, height: 40, padding: '0 14px',
  background: 'var(--surface-card)', color: 'var(--text-secondary)', border: '1px solid var(--border-default)',
  borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-sm)', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
}
const linkBtn: React.CSSProperties = {
  background: 'transparent', border: 'none', color: 'var(--primary-600)', fontSize: 'var(--text-sm)',
  fontWeight: 600, cursor: 'pointer', padding: 0, whiteSpace: 'nowrap',
}
