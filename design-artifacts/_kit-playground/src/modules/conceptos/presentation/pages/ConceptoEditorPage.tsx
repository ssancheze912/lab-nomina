import { useMemo, useState, type ReactNode, type CSSProperties } from 'react'
import { useNavigate } from '@tanstack/react-router'
import {
  ArrowLeftIcon, DocumentTextIcon, AdjustmentsHorizontalIcon, CurrencyDollarIcon, HashtagIcon,
  ClockIcon, CheckIcon, EyeSlashIcon, ChevronUpIcon, ChevronDownIcon, XMarkIcon, CheckCircleIcon,
  BuildingOffice2Icon, MapPinIcon,
} from '@heroicons/react/20/solid'
import { PanelCompany } from 'siesa-ui-kit'
import { Breadcrumb } from '../components/Breadcrumb'
import { Card, AmbitoPill, NaturalezaPill, PendienteBadge, CompletoBadge, useConceptoStats } from '../components/shared'
import { Donut } from '../components/Donut'
import { NATURALEZAS, MODOS_LIQUIDACION, type Naturaleza, type ModoLiquidacion, type Estado } from '../../domain/concepto.enums'
import { createConcepto, updateConcepto, getConcepto, COMPANIA_EN_CURSO } from '@/lib/mock/conceptos.mock'

interface Props { conceptoId?: number }

export function ConceptoEditorPage({ conceptoId }: Props) {
  const navigate = useNavigate()
  const existing = conceptoId != null ? getConcepto(conceptoId) : undefined
  const isEdit = !!existing

  const [codigo, setCodigo] = useState(existing?.codigo ?? '')
  const [nombre, setNombre] = useState(existing?.nombre ?? '')
  const [abreviatura, setAbreviatura] = useState(existing?.abreviatura ?? '')
  const [descripcion, setDescripcion] = useState(existing?.descripcion ?? '')
  const [naturaleza, setNaturaleza] = useState<Naturaleza>(existing?.naturaleza ?? 'Devengo')
  const [modo, setModo] = useState<ModoLiquidacion>(existing?.modoLiquidacion ?? 'Tiempo laborado')
  const [estado, setEstado] = useState<Estado>(existing?.estado ?? 'Activo')
  const [personalizacionVisible, setPersonalizacionVisible] = useState(existing?.personalizacionVisible ?? true)

  const requiredFilled = [codigo, nombre, naturaleza, modo].filter((v) => String(v).trim()).length
  const canSave = requiredFilled === 4
  const idOk = !!codigo.trim() && !!nombre.trim()

  const secciones = [
    { id: 'identificacion', label: 'Identificación', done: idOk },
    { id: 'clasificacion', label: 'Clasificación y liquidación', done: !!naturaleza && !!modo },
    { id: 'personalizacion', label: 'Personalización del concepto', done: true, hidden: !personalizacionVisible },
    { id: 'estado', label: 'Estado por empresa', done: !!estado },
  ]
  const seccionesVisibles = secciones.filter((s) => !s.hidden).length

  function guardar() {
    if (!canSave) return
    const data = { codigo, nombre, abreviatura, descripcion, naturaleza, modoLiquidacion: modo, estado, personalizacionVisible }
    if (isEdit && conceptoId != null) updateConcepto(conceptoId, data)
    else createConcepto(data)
    navigate({ to: '/conceptos' })
  }

  return (
    <div style={{ padding: '24px 40px 48px' }}>
      <Breadcrumb items={[
        { label: 'Nómina' }, { label: 'Maestros' }, { label: 'Conceptos', to: '/conceptos' },
        { label: isEdit ? nombre || 'Editar concepto' : 'Nuevo concepto', current: true },
      ]} />

      {/* Encabezado de compañía en curso — siesa-ui-kit PanelCompany (FR28 · Story 1-5.07 · AC-E1-5.5).
          El concepto se define en el catálogo global, pero la autoría ocurre dentro del contexto de la
          compañía en curso; el panel lo hace inconfundible antes de definir el estado por empresa. */}
      <div style={{ marginTop: 12 }}>
        <PanelCompany
          companyName={COMPANIA_EN_CURSO.companyName}
          companyId={COMPANIA_EN_CURSO.companyId}
          fields={[
            { label: 'Centro de operación', value: COMPANIA_EN_CURSO.centroOperacion, icon: <BuildingOffice2Icon style={{ width: 18, height: 18 }} /> },
            { label: 'Sucursal', value: COMPANIA_EN_CURSO.sucursal, icon: <MapPinIcon style={{ width: 18, height: 18 }} /> },
            { label: 'Documento de contexto', value: COMPANIA_EN_CURSO.documento, icon: <DocumentTextIcon style={{ width: 18, height: 18 }} />, isDocument: true },
          ]}
        />
      </div>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, marginBottom: 20 }}>
        <button onClick={() => navigate({ to: '/conceptos' })} style={iconBtn} aria-label="Volver">
          <ArrowLeftIcon style={{ width: 18, height: 18 }} />
        </button>
        <h1 style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, letterSpacing: 'var(--tracking-tight)', margin: 0 }}>
          {isEdit ? 'Editar concepto de nómina' : 'Nuevo concepto de nómina'}
        </h1>
        <AmbitoPill>Catálogo global</AmbitoPill>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
            Obligatorios: <strong style={{ color: canSave ? 'var(--success-600)' : 'var(--text-primary)' }}>{requiredFilled} de 4</strong>
          </span>
          <button onClick={() => navigate({ to: '/conceptos' })} style={secondaryBtn}>Descartar</button>
          <button onClick={guardar} disabled={!canSave} style={{ ...primaryBtn, ...(canSave ? {} : disabledBtn) }}>
            <CheckCircleIcon style={{ width: 16, height: 16 }} /> Guardar concepto
          </button>
        </div>
      </div>

      {/* Context tiles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <Tile active icon={<DocumentTextIcon style={tileIcon} />} label="Catálogo" value="Global · Todas las empresas" />
        <Tile icon={<AdjustmentsHorizontalIcon style={tileIcon} />} label="Modo de liquidación" value={modo} />
        <Tile icon={<CurrencyDollarIcon style={tileIcon} />} label="Naturaleza" value={naturaleza} />
        <Tile icon={<HashtagIcon style={tileIcon} />} label="Código" value={codigo.trim() || 'Sin código'} />
      </div>

      {/* 3-col layout: stepper · form · sidebar */}
      <div style={{ display: 'grid', gridTemplateColumns: '240px minmax(0,1fr) 320px', gap: 24, alignItems: 'start' }}>
        {/* Stepper */}
        <div>
          <div style={sectionLabel}>SECCIONES</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {secciones.filter((s) => !s.hidden).map((s) => (
              <div key={s.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-subtle)',
                background: s.id === 'identificacion' ? 'var(--surface-card)' : 'var(--surface-card)',
                boxShadow: s.id === 'identificacion' ? 'var(--shadow-sm)' : 'none',
              }}>
                <StatusDot done={s.done} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>{s.label}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: s.done ? 'var(--success-600)' : 'var(--warning-600)' }}>
                    {s.done ? 'Completo' : 'Pendiente'}
                  </div>
                </div>
                {s.id === 'personalizacion' && (
                  <EyeSlashIcon style={{ width: 16, height: 16, color: 'var(--text-muted)' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <SectionCard title="Identificación" subtitle="Datos que identifican el concepto en el catálogo global." status={idOk ? 'done' : 'pending'} defaultOpen>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Field label="Código" required helper="Código de negocio único, máximo 10 caracteres.">
                <input value={codigo} maxLength={10} onChange={(e) => setCodigo(e.target.value)} placeholder="p. ej. 0101" style={inputStyle} />
              </Field>
              <Field label="Nombre" required>
                <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="p. ej. Salario básico" style={inputStyle} />
              </Field>
            </div>
            <Field label="Abreviatura">
              <input value={abreviatura} onChange={(e) => setAbreviatura(e.target.value)} placeholder="p. ej. SAL" style={{ ...inputStyle, maxWidth: 420 }} />
            </Field>
            <Field label="Descripción">
              <textarea value={descripcion} onChange={(e) => setDescripcion(e.target.value)} rows={3} style={{ ...inputStyle, resize: 'vertical', paddingTop: 10 }} />
            </Field>
          </SectionCard>

          <SectionCard title="Clasificación y liquidación" subtitle="Naturaleza contable y modo de liquidación del concepto." status="done">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <Field label="Naturaleza" required>
                <select value={naturaleza} onChange={(e) => setNaturaleza(e.target.value as Naturaleza)} style={inputStyle}>
                  {NATURALEZAS.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </Field>
              <Field label="Modo de liquidación" required>
                <select value={modo} onChange={(e) => setModo(e.target.value as ModoLiquidacion)} style={inputStyle}>
                  {MODOS_LIQUIDACION.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </Field>
            </div>
          </SectionCard>

          <SectionCard title="Personalización del concepto" subtitle="Controla si el concepto admite personalización por empresa." status="done">
            <label style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
              <Toggle on={personalizacionVisible} onChange={setPersonalizacionVisible} />
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>
                Sección visible en el editor ({personalizacionVisible ? 'Visible' : 'Oculta'})
              </span>
            </label>
          </SectionCard>

          <SectionCard title="Estado por empresa" subtitle="Disponibilidad del concepto en el catálogo global." status="done">
            <Field label="Estado">
              <select value={estado} onChange={(e) => setEstado(e.target.value as Estado)} style={{ ...inputStyle, maxWidth: 260 }}>
                <option value="Activo">Activo</option>
                <option value="Inactivo">Inactivo</option>
              </select>
            </Field>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <ResumenCard {...{ codigo, nombre, naturaleza, modo, requiredFilled, seccionesVisibles, personalizacionVisible }} />
          <ConceptosExistentesCard />
        </div>
      </div>
    </div>
  )
}

/* ---------- sub-components ---------- */

function Tile({ icon, label, value, active }: { icon: ReactNode; label: string; value: string; active?: boolean }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '16px 18px',
      borderRadius: 'var(--radius-xl)', border: `1px solid ${active ? 'transparent' : 'var(--border-subtle)'}`,
      background: active ? 'var(--primary-600)' : 'var(--surface-card)',
      color: active ? 'var(--text-inverse)' : 'var(--text-primary)',
      boxShadow: active ? 'var(--shadow-primary)' : 'var(--shadow-sm)',
    }}>
      <div style={{
        display: 'grid', placeItems: 'center', width: 38, height: 38, borderRadius: 'var(--radius-lg)',
        background: active ? 'rgba(255,255,255,0.18)' : 'var(--primary-50)', color: active ? '#fff' : 'var(--primary-600)',
      }}>{icon}</div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 'var(--text-xs)', opacity: active ? 0.9 : 1, color: active ? 'rgba(255,255,255,0.9)' : 'var(--text-muted)' }}>{label}</div>
        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</div>
      </div>
    </div>
  )
}

function StatusDot({ done }: { done: boolean }) {
  return (
    <div style={{
      display: 'grid', placeItems: 'center', width: 26, height: 26, borderRadius: 'var(--radius-full)',
      background: done ? 'var(--success-100)' : 'var(--warning-100)',
      color: done ? 'var(--success-700)' : 'var(--warning-700)', flexShrink: 0,
    }}>
      {done ? <CheckIcon style={{ width: 15, height: 15 }} /> : <ClockIcon style={{ width: 15, height: 15 }} />}
    </div>
  )
}

function SectionCard({ title, subtitle, status, children, defaultOpen }: {
  title: string; subtitle: string; status: 'done' | 'pending'; children: ReactNode; defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen ?? false)
  return (
    <Card style={{ padding: 0 }}>
      <button onClick={() => setOpen((o) => !o)} style={{
        display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '20px 24px',
        background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left',
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--text-primary)' }}>{title}</div>
          <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginTop: 2 }}>{subtitle}</div>
        </div>
        {status === 'done' ? <CompletoBadge /> : <PendienteBadge />}
        {open ? <ChevronUpIcon style={chev} /> : <ChevronDownIcon style={chev} />}
      </button>
      {open && <div style={{ padding: '0 24px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>{children}</div>}
    </Card>
  )
}

function Field({ label, required, helper, children }: { label: string; required?: boolean; helper?: string; children: ReactNode }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
        {label}{required && <span style={{ color: 'var(--danger-600)' }}> *</span>}
      </span>
      {children}
      {helper && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{helper}</span>}
    </label>
  )
}

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" onClick={() => onChange(!on)} aria-pressed={on} style={{
      width: 40, height: 22, borderRadius: 'var(--radius-full)', border: 'none', cursor: 'pointer',
      background: on ? 'var(--primary-600)' : 'var(--secondary-300)', position: 'relative', transition: 'background var(--duration-fast)',
    }}>
      <span style={{
        position: 'absolute', top: 2, left: on ? 20 : 2, width: 18, height: 18, borderRadius: '50%',
        background: '#fff', boxShadow: 'var(--shadow-sm)', transition: 'left var(--duration-fast)',
      }} />
    </button>
  )
}

function ResumenCard({ codigo, nombre, naturaleza, modo, requiredFilled, seccionesVisibles, personalizacionVisible }: {
  codigo: string; nombre: string; naturaleza: Naturaleza; modo: string; requiredFilled: number; seccionesVisibles: number; personalizacionVisible: boolean
}) {
  return (
    <Card style={{ padding: 24 }}>
      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 16 }}>Resumen del concepto</div>
      <div style={{ background: 'var(--surface-sunken)', borderRadius: 'var(--radius-xl)', padding: 16, marginBottom: 20 }}>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{codigo.trim() || 'Sin código'}</div>
        <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>
          {nombre.trim() || 'Concepto sin nombre'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <NaturalezaPill value={naturaleza} />
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{modo}</span>
        </div>
      </div>
      <SummaryRow label="Campos obligatorios" value={`${requiredFilled} de 4`} />
      <div style={{ height: 6, background: 'var(--secondary-100)', borderRadius: 'var(--radius-full)', margin: '8px 0 16px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${(requiredFilled / 4) * 100}%`, background: 'var(--primary-600)', transition: 'width var(--duration-normal)' }} />
      </div>
      <SummaryRow label="Secciones visibles" value={String(seccionesVisibles)} />
      <SummaryRow label="Personalización" value={personalizacionVisible ? 'Visible' : 'Oculta'} valueColor={personalizacionVisible ? 'var(--success-600)' : 'var(--text-muted)'} />
      <SummaryRow label="Ámbito" value="Catálogo global" last />
    </Card>
  )
}

function SummaryRow({ label, value, valueColor, last }: { label: string; value: string; valueColor?: string; last?: boolean }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0',
      borderBottom: last ? 'none' : '1px solid var(--border-subtle)', fontSize: 'var(--text-sm)',
    }}>
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontWeight: 600, color: valueColor ?? 'var(--text-primary)' }}>{value}</span>
    </div>
  )
}

function ConceptosExistentesCard() {
  const stats = useConceptoStats()
  const maxCount = Math.max(1, ...stats.porModo.map((m) => m.count))
  return (
    <Card style={{ padding: 24 }}>
      <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>Conceptos existentes</div>
      <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', marginBottom: 16 }}>Catálogo global · actualizado hoy</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
        <Donut total={stats.total} segments={[
          { value: stats.devengos, color: 'var(--primary-600)' },
          { value: stats.deducciones, color: 'var(--tertiary-500)' },
        ]} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <LegendRow color="var(--primary-600)" label="Devengos" value={stats.devengos} />
          <LegendRow color="var(--tertiary-500)" label="Deducciones" value={stats.deducciones} />
        </div>
      </div>
      <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: 'var(--tracking-wide)', color: 'var(--text-muted)', marginBottom: 12 }}>
        POR MODO DE LIQUIDACIÓN
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {stats.porModo.map((m) => (
          <div key={m.modo} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 'var(--text-sm)' }}>
            {m.count > 0
              ? <CheckIcon style={{ width: 15, height: 15, color: 'var(--success-600)', flexShrink: 0 }} />
              : <XMarkIcon style={{ width: 15, height: 15, color: 'var(--danger-500)', flexShrink: 0 }} />}
            <span style={{ flex: 1, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.modo}</span>
            <div style={{ width: 70, height: 6, background: 'var(--secondary-100)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${(m.count / maxCount) * 100}%`, background: 'var(--primary-500)' }} />
            </div>
            <span style={{ width: 24, textAlign: 'right', fontWeight: 600, color: 'var(--text-primary)' }}>{m.count}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

function LegendRow({ color, label, value }: { color: string; label: string; value: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 'var(--text-sm)' }}>
      <span style={{ width: 10, height: 10, borderRadius: 3, background: color }} />
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <strong style={{ marginLeft: 6, color: 'var(--text-primary)' }}>{value}</strong>
    </div>
  )
}

/* ---------- styles ---------- */
const iconBtn: CSSProperties = { display: 'grid', placeItems: 'center', width: 40, height: 40, borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-default)', background: 'var(--surface-card)', cursor: 'pointer', color: 'var(--text-secondary)' }
const primaryBtn: CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 8, height: 40, padding: '0 16px', background: 'var(--primary-600)', color: 'var(--text-inverse)', border: 'none', borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-sm)', fontWeight: 600, cursor: 'pointer', boxShadow: 'var(--shadow-primary)' }
const disabledBtn: CSSProperties = { background: 'var(--secondary-200)', color: 'var(--text-muted)', cursor: 'not-allowed', boxShadow: 'none' }
const secondaryBtn: CSSProperties = { height: 40, padding: '0 16px', background: 'var(--surface-card)', color: 'var(--text-secondary)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', fontSize: 'var(--text-sm)', fontWeight: 600, cursor: 'pointer' }
const inputStyle: CSSProperties = { width: '100%', minHeight: 40, padding: '0 12px', fontSize: 'var(--text-sm)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', background: 'var(--surface-card)', color: 'var(--text-primary)', outline: 'none', fontFamily: 'inherit' }
const sectionLabel: CSSProperties = { fontSize: 'var(--text-xs)', fontWeight: 700, letterSpacing: 'var(--tracking-wide)', color: 'var(--text-muted)', marginBottom: 12 }
const tileIcon: CSSProperties = { width: 20, height: 20 }
const chev: CSSProperties = { width: 18, height: 18, color: 'var(--text-muted)', marginLeft: 8 }
