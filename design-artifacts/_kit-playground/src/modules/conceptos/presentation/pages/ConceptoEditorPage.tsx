import { useMemo, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import {
  ArrowLeftIcon, CheckCircleIcon, ClockIcon, EyeSlashIcon,
  DocumentTextIcon, AdjustmentsHorizontalIcon, CurrencyDollarIcon, HashtagIcon,
  ChevronUpIcon,
} from '@heroicons/react/20/solid'
import { CATALOGO_STATS } from '@/lib/mock/conceptos.mock'
import type { Concepto } from '../../domain/concepto.types'
import { Breadcrumb, Pill } from '../components/shared'
import { Donut } from '../components/Donut'

const cardStyle: React.CSSProperties = {
  background: 'var(--surface-card)',
  borderRadius: 'var(--radius-xl)',
  border: '1px solid var(--border-subtle)',
  boxShadow: 'var(--shadow-xs)',
}
const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)',
  letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase',
  color: 'var(--text-secondary)', marginBottom: 'var(--space-2)',
}
const inputStyle: React.CSSProperties = {
  width: '100%', height: 40, borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border-default)', background: 'var(--surface-card)',
  padding: '0 var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)', outline: 'none',
}

function Tile({ icon, label, value, active }: { icon: React.ReactNode; label: string; value: string; active?: boolean }) {
  return (
    <div style={{
      flex: 1, display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
      padding: 'var(--space-4)', borderRadius: 'var(--radius-xl)',
      background: active ? 'var(--primary-600)' : 'var(--surface-card)',
      border: `1px solid ${active ? 'var(--primary-600)' : 'var(--border-subtle)'}`,
      color: active ? '#fff' : 'var(--text-primary)',
      boxShadow: 'var(--shadow-xs)',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: active ? 'rgba(255,255,255,0.18)' : 'var(--secondary-100)',
        color: active ? '#fff' : 'var(--text-secondary)', flexShrink: 0,
      }}>
        {icon}
      </div>
      <div style={{ lineHeight: 1.3, minWidth: 0 }}>
        <div style={{ fontSize: 'var(--text-xs)', color: active ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)' }}>{label}</div>
        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</div>
      </div>
    </div>
  )
}

function SeccionItem({ icon, title, estado, active, iconColor, extra }: {
  icon: React.ReactNode; title: string; estado: string; active?: boolean; iconColor: string; extra?: React.ReactNode
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
      padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)',
      background: active ? 'var(--primary-50)' : 'transparent',
      border: `1px solid ${active ? 'var(--primary-200)' : 'transparent'}`,
    }}>
      <span style={{ color: iconColor, display: 'flex', flexShrink: 0 }}>{icon}</span>
      <div style={{ flex: 1, lineHeight: 1.3 }}>
        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>{title}</div>
        <div style={{ fontSize: 'var(--text-xs)', color: estado === 'Pendiente' ? 'var(--warning-600)' : 'var(--success-600)' }}>{estado}</div>
      </div>
      {extra}
    </div>
  )
}

function ResumenRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-2) 0', borderTop: '1px solid var(--border-subtle)' }}>
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>{children}</span>
    </div>
  )
}

export function ConceptoEditorPage({ concepto }: { concepto?: Concepto }) {
  const navigate = useNavigate()
  const isEdit = !!concepto
  const [codigo, setCodigo] = useState(concepto?.codigo ?? '')
  const [nombre, setNombre] = useState(concepto?.nombre ?? '')
  const [abreviatura, setAbreviatura] = useState(concepto?.abreviatura ?? '')
  const [descripcion, setDescripcion] = useState(concepto?.descripcion ?? '')

  const naturaleza = concepto?.naturaleza ?? 'Devengo'
  const modo = concepto?.modoLiquidacion ?? 'Tiempo laborado'

  // 4 campos obligatorios: código, nombre, naturaleza, modo. Naturaleza y modo
  // están preseleccionados → cuentan como completos.
  const obligatoriosCompletos = useMemo(
    () => [codigo.trim() !== '', nombre.trim() !== '', true, true].filter(Boolean).length,
    [codigo, nombre],
  )
  const totalObligatorios = 4

  return (
    <div>
      <Breadcrumb items={[
        { label: 'Nómina', to: '/conceptos' }, { label: 'Maestros', to: '/conceptos' },
        { label: 'Conceptos', to: '/conceptos' }, { label: isEdit ? 'Editar concepto' : 'Nuevo concepto' },
      ]} />

      {/* Encabezado */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)', marginBottom: 'var(--space-5)', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <button onClick={() => navigate({ to: '/conceptos' })} aria-label="Volver"
            style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-secondary)' }}>
            <ArrowLeftIcon width={18} height={18} />
          </button>
          <h1 style={{ margin: 0, fontSize: 'var(--text-3xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)', letterSpacing: 'var(--tracking-tight)' }}>
            {isEdit ? 'Editar concepto de nómina' : 'Nuevo concepto de nómina'}
          </h1>
          <Pill label="Catálogo global" bg="var(--primary-100)" color="var(--primary-700)" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
            Obligatorios: <strong style={{ color: 'var(--text-primary)' }}>{obligatoriosCompletos} de {totalObligatorios}</strong>
          </span>
          <button onClick={() => navigate({ to: '/conceptos' })}
            style={{ height: 40, padding: '0 var(--space-4)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-default)', background: 'var(--surface-card)', color: 'var(--text-primary)', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', cursor: 'pointer' }}>
            Descartar
          </button>
          <button
            disabled={obligatoriosCompletos < totalObligatorios}
            onClick={() => navigate({ to: '/conceptos' })}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', height: 40, padding: '0 var(--space-4)',
              borderRadius: 'var(--radius-lg)', border: 'none',
              background: obligatoriosCompletos < totalObligatorios ? 'var(--secondary-200)' : 'var(--primary-600)',
              color: obligatoriosCompletos < totalObligatorios ? 'var(--text-muted)' : '#fff',
              fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)',
              cursor: obligatoriosCompletos < totalObligatorios ? 'not-allowed' : 'pointer',
            }}>
            <CheckCircleIcon width={18} height={18} /> Guardar concepto
          </button>
        </div>
      </div>

      {/* Tiles de contexto */}
      <div style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <Tile active icon={<DocumentTextIcon width={20} height={20} />} label="Catálogo" value="Global · Todas las empresas" />
        <Tile icon={<AdjustmentsHorizontalIcon width={20} height={20} />} label="Modo de liquidación" value={modo} />
        <Tile icon={<CurrencyDollarIcon width={20} height={20} />} label="Naturaleza" value={naturaleza} />
        <Tile icon={<HashtagIcon width={20} height={20} />} label="Código" value={codigo || 'Sin código'} />
      </div>

      {/* Cuerpo: 3 columnas */}
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr 320px', gap: 'var(--space-6)', alignItems: 'start' }}>
        {/* SECCIONES */}
        <div>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-3)' }}>Secciones</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
            <SeccionItem active icon={<ClockIcon width={20} height={20} />} iconColor="var(--warning-500)" title="Identificación" estado="Pendiente" />
            <SeccionItem icon={<CheckCircleIcon width={20} height={20} />} iconColor="var(--success-500)" title="Clasificación y liquidación" estado="Completo" />
            <SeccionItem icon={<CheckCircleIcon width={20} height={20} />} iconColor="var(--success-500)" title="Personalización del concepto" estado="Completo" extra={<EyeSlashIcon width={16} height={16} style={{ color: 'var(--text-muted)' }} />} />
            <SeccionItem icon={<CheckCircleIcon width={20} height={20} />} iconColor="var(--success-500)" title="Estado por empresa" estado="Completo" />
          </div>
        </div>

        {/* Identificación */}
        <div style={{ ...cardStyle, padding: 'var(--space-6)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>Identificación</h2>
              <p style={{ margin: '4px 0 0', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Datos que identifican el concepto en el catálogo global.</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <Pill label="Pendiente" bg="var(--warning-100)" color="var(--warning-700)" />
              <ChevronUpIcon width={18} height={18} style={{ color: 'var(--text-muted)' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
            <div>
              <label style={labelStyle}>Código <span style={{ color: 'var(--danger-500)' }}>*</span></label>
              <input value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="p. ej. 0101" maxLength={10} style={inputStyle} />
              <p style={{ margin: '6px 0 0', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Código de negocio único, máximo 10 caracteres.</p>
            </div>
            <div>
              <label style={labelStyle}>Nombre <span style={{ color: 'var(--danger-500)' }}>*</span></label>
              <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="p. ej. Salario básico" style={inputStyle} />
            </div>
          </div>

          <div style={{ marginBottom: 'var(--space-4)' }}>
            <label style={labelStyle}>Abreviatura</label>
            <input value={abreviatura} onChange={(e) => setAbreviatura(e.target.value)} placeholder="p. ej. SAL" style={{ ...inputStyle, maxWidth: 360 }} />
          </div>

          <div>
            <label style={labelStyle}>Descripción</label>
            <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} rows={3}
              style={{ ...inputStyle, height: 'auto', padding: 'var(--space-3)', resize: 'vertical', fontFamily: 'var(--font-sans)' }} />
          </div>
        </div>

        {/* Columna derecha */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Resumen */}
          <div style={{ ...cardStyle, padding: 'var(--space-5)' }}>
            <h3 style={{ margin: '0 0 var(--space-4)', fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>Resumen del concepto</h3>
            <div style={{ background: 'var(--secondary-50)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{codigo || 'Sin código'}</div>
              <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)', margin: '2px 0 var(--space-3)' }}>{nombre || 'Concepto sin nombre'}</div>
              <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                <Pill label={naturaleza} bg="var(--success-100)" color="var(--success-700)" />
                <Pill label={modo} bg="var(--secondary-200)" color="var(--secondary-700)" />
              </div>
            </div>
            <ResumenRow label="Campos obligatorios">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                <span style={{ width: 60, height: 6, borderRadius: 'var(--radius-full)', background: 'var(--secondary-200)', overflow: 'hidden', display: 'inline-block' }}>
                  <span style={{ display: 'block', height: '100%', width: `${(obligatoriosCompletos / totalObligatorios) * 100}%`, background: 'var(--primary-600)' }} />
                </span>
                {obligatoriosCompletos} de {totalObligatorios}
              </span>
            </ResumenRow>
            <ResumenRow label="Secciones visibles">4</ResumenRow>
            <ResumenRow label="Personalización"><span style={{ color: 'var(--success-600)' }}>Visible</span></ResumenRow>
            <ResumenRow label="Ámbito">Catálogo global</ResumenRow>
          </div>

          {/* Conceptos existentes */}
          <div style={{ ...cardStyle, padding: 'var(--space-5)' }}>
            <h3 style={{ margin: 0, fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>Conceptos existentes</h3>
            <p style={{ margin: '2px 0 var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Catálogo global · actualizado hoy</p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-5)' }}>
              <Donut total={CATALOGO_STATS.total} devengos={CATALOGO_STATS.devengos} deducciones={CATALOGO_STATS.deducciones} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <Legend color="var(--primary-600)" label="Devengos" value={CATALOGO_STATS.devengos} />
                <Legend color="var(--tertiary-400)" label="Deducciones" value={CATALOGO_STATS.deducciones} />
              </div>
            </div>

            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 'var(--space-3)' }}>Por modo de liquidación</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {CATALOGO_STATS.porModo.map((m) => {
                const max = Math.max(...CATALOGO_STATS.porModo.map((x) => x.count), 1)
                return (
                  <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    {m.count > 0
                      ? <CheckCircleIcon width={16} height={16} style={{ color: 'var(--success-500)', flexShrink: 0 }} />
                      : <span style={{ width: 16, height: 16, flexShrink: 0, color: 'var(--danger-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>×</span>}
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.label}</span>
                    <span style={{ width: 56, height: 6, borderRadius: 'var(--radius-full)', background: 'var(--secondary-100)', overflow: 'hidden' }}>
                      <span style={{ display: 'block', height: '100%', width: `${(m.count / max) * 100}%`, background: 'var(--primary-500)' }} />
                    </span>
                    <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)', width: 24, textAlign: 'right' }}>{m.count}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Legend({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
      <span style={{ width: 12, height: 12, borderRadius: 3, background: color, display: 'inline-block' }} />
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', minWidth: 90 }}>{label}</span>
      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>{value}</span>
    </div>
  )
}
