import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Button, Select, Switch, Badge } from 'siesa-ui-kit'
import { Card } from '../components/Card'
import { NaturalezaSegmented } from '../components/NaturalezaSegmented'
import { CompanyLinkPanel } from '../components/CompanyLinkPanel'
import {
  DynamicModeSection,
  FieldGrid,
  SectionStatusBadge,
  getModeSpec,
  isModeSectionComplete,
  type FieldDescriptor,
  type FormApi,
} from '../components/DynamicModeSection'
import { MODES, modeLabel, forcedNature, isNatureLocked } from '../../domain/concepto.enums'
import { conceptoSchema } from '../../application/schemas/concepto.schema'
import type { Concepto, CreateConceptoDto, NatureType } from '../../domain/concepto.types'
import { useConcepto } from '../../application/hooks/useConceptos'
import { useCreateConcepto } from '../../application/hooks/useCreateConcepto'
import { useUpdateConcepto } from '../../application/hooks/useUpdateConcepto'
import { companies, getCompanyLinks, setCompanyLink } from '@/lib/mock/companies.mock'

const IDENT_FIELDS: FieldDescriptor[] = [
  { key: 'code', label: 'Código', kind: 'text', required: true, placeholder: 'p. ej. 0101', help: 'Código de negocio único, máximo 10 caracteres.' },
  { key: 'name', label: 'Nombre', kind: 'text', required: true, placeholder: 'p. ej. Salario básico' },
  { key: 'abbreviation', label: 'Abreviatura', kind: 'text', placeholder: 'p. ej. SAL' },
  { key: 'description', label: 'Descripción', kind: 'textarea', span2: true },
]

const PERS_FIELDS: FieldDescriptor[] = [
  { key: 'isAverageLiquidation', label: 'Liquidar promedio', kind: 'switch' },
  { key: 'timeNotWorked', label: 'Participación en TNL', kind: 'select', enumKey: 'tnl' },
  { key: 'isSaturday', label: 'Incluye sábados', kind: 'switch' },
  { key: 'isDays31', label: 'Incluye días 31', kind: 'switch' },
  { key: 'isValueAbsenteeism', label: 'Valorizar ausentismo', kind: 'switch' },
  { key: 'isZeroMovements', label: 'Movimientos en cero', kind: 'switch' },
]

// Distribución del catálogo por modo (dato demo del mockup). Máx de la barra = 34.
const MODE_CHART = [
  { label: 'Tiempo laborado', n: 34 },
  { label: 'Cuotas y libranzas', n: 22 },
  { label: 'Tiempo no laborado', n: 18 },
  { label: 'Salud y pensión', n: 12 },
  { label: 'Cesantías y prima', n: 11 },
  { label: 'Retención en la fu…', n: 0 },
  { label: 'Otros modos', n: 31 },
]

const defaultForm: Record<string, unknown> = {
  code: '', name: '', abbreviation: '', description: '',
  modeCode: 1, natureType: 'Devengo', isActive: true,
}

function SectionCard({ id, title, help, done, children }: { id: string; title: string; help?: string; done: boolean; children: ReactNode }) {
  return (
    <div id={id}>
      <Card padded={false}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-4) var(--space-6)' }}>
          <div style={{ minWidth: 0 }}>
            <h3 style={{ margin: 0, fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)' }}>{title}</h3>
            {help && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 2 }}>{help}</div>}
          </div>
          <div style={{ flex: 1 }} />
          <SectionStatusBadge done={done} />
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--secondary-500)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}><polyline points="18 15 12 9 6 15" /></svg>
        </div>
        <div style={{ padding: 'var(--space-2) var(--space-6) var(--space-6)' }}>{children}</div>
      </Card>
    </div>
  )
}

const uppLabel = { fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase' as const, color: 'var(--text-secondary)' }

export function ConceptoEditorPage({ conceptoId }: { conceptoId?: number }) {
  const navigate = useNavigate()
  const isEdit = conceptoId != null
  const { data: loaded } = useConcepto(conceptoId ?? null)
  const createMut = useCreateConcepto()
  const updateMut = useUpdateConcepto()

  const [form, setForm] = useState<Record<string, unknown>>(defaultForm)
  const [links, setLinks] = useState<Record<string, boolean>>(() => getCompanyLinks(conceptoId ?? null))
  const [hidePers, setHidePers] = useState(false)

  useEffect(() => {
    if (loaded) {
      setForm({ ...defaultForm, ...loaded })
      setLinks(getCompanyLinks(loaded.id))
    }
  }, [loaded])

  const api: FormApi = useMemo(() => ({
    get: (k) => form[k],
    set: (k, v) => setForm((prev) => ({ ...prev, [k]: v })),
  }), [form])

  const modeCode = Number(form.modeCode)
  const natureType = form.natureType as NatureType
  const locked = isNatureLocked(modeCode)
  const spec = getModeSpec(modeCode)

  const onModeChange = (value: string | number) => {
    const m = Number(value)
    const fn = forcedNature(m)
    setForm((prev) => ({ ...prev, modeCode: m, ...(fn ? { natureType: fn } : {}) }))
  }

  // ---- completitud
  const identDone = !!String(form.code ?? '').trim() && !!String(form.name ?? '').trim()
  const modeDone = isModeSectionComplete(modeCode, api)
  const canSave = identDone && modeDone

  const requiredKeys = ['code', 'name', ...(spec?.fields.filter((f) => f.required && (!f.dependsOn || !!form[f.dependsOn])).map((f) => f.key) ?? [])]
  const doneReq = requiredKeys.filter((k) => { const v = form[k]; return v !== undefined && v !== null && String(v).trim() !== '' }).length
  const totalReq = requiredKeys.length + 2 // + modo + naturaleza (siempre completos)
  const doneTotal = doneReq + 2
  const pct = Math.round((doneTotal / totalReq) * 100)

  const sectionCount = 3 + (spec ? 1 : 0) + (hidePers ? 0 : 1) // identidad, clasificacion, estado + spec? + personalizacion?

  const toggleLink = (companyId: string, isActive: boolean) => {
    setLinks((prev) => ({ ...prev, [companyId]: isActive }))
    if (isEdit) setCompanyLink(conceptoId!, companyId, isActive)
  }
  const setAllLinks = (v: boolean) => {
    setLinks(Object.fromEntries(companies.map((c) => [c.id, v])))
    if (isEdit) companies.forEach((c) => setCompanyLink(conceptoId!, c.id, v))
  }

  const goList = () => navigate({ to: '/conceptos' })

  const onSave = async () => {
    if (!canSave) return
    const parsed = conceptoSchema.safeParse(form)
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? 'Revisa los campos del formulario')
      return
    }
    const dto = form as unknown as CreateConceptoDto
    try {
      if (isEdit) {
        await updateMut.mutateAsync({ id: conceptoId!, data: dto as Partial<Concepto> })
        toast.success('Concepto actualizado')
      } else {
        await createMut.mutateAsync(dto)
        toast.success('Concepto creado')
      }
      goList()
    } catch {
      toast.error('No se pudo guardar el concepto')
    }
  }

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const menu: { id: string; name: string; status: 'Completo' | 'Pendiente' | 'Oculta'; hidden?: boolean; eye?: boolean }[] = [
    { id: 'sec-identidad', name: 'Identificación', status: identDone ? 'Completo' : 'Pendiente' },
    { id: 'sec-clasificacion', name: 'Clasificación y liquidación', status: 'Completo' },
    ...(spec ? [{ id: 'sec-modo', name: spec.name, status: (modeDone ? 'Completo' : 'Pendiente') as 'Completo' | 'Pendiente' }] : []),
    { id: 'sec-personalizacion', name: 'Personalización del concepto', status: (hidePers ? 'Oculta' : 'Completo') as 'Completo' | 'Oculta', hidden: hidePers, eye: true },
    { id: 'sec-estado', name: 'Estado por empresa', status: 'Completo' },
  ]

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-4)' }}>
        <a href="#" onClick={(e) => { e.preventDefault(); goList() }}>Nómina</a>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <a href="#" onClick={(e) => { e.preventDefault(); goList() }}>Maestros</a>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <a href="#" onClick={(e) => { e.preventDefault(); goList() }}>Conceptos</a>
        <span style={{ color: 'var(--text-muted)' }}>/</span>
        <span style={{ color: 'var(--text-secondary)' }}>{isEdit ? String(form.code || 'Editar') : 'Nuevo concepto'}</span>
      </div>

      {/* Title + actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-5)' }}>
        <button onClick={goList} title="Volver al listado" style={{ width: 36, height: 36, flex: 'none', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', background: 'var(--surface-card)', display: 'grid', placeItems: 'center', color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
        </button>
        <h1 style={{ margin: 0, fontSize: 'var(--text-3xl)', fontWeight: 'var(--weight-bold)', lineHeight: 'var(--leading-tight)' }}>
          {isEdit ? 'Editar concepto de nómina' : 'Nuevo concepto de nómina'}
        </h1>
        <Badge label="Catálogo global" color="blue" />
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Obligatorios: <span style={{ fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>{doneTotal} de {totalReq}</span></div>
        <div style={{ width: 1, height: 28, background: 'var(--border-subtle)' }} />
        <Button type="outline-solid" onClick={goList}>Descartar</Button>
        <Button type="default" disabled={!canSave} onClick={onSave}>Guardar concepto</Button>
      </div>

      {/* Context tiles */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.3fr 1fr 1fr', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--surface-card)', boxShadow: 'var(--shadow-xs)', marginBottom: 'var(--space-8)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-4)', background: 'var(--primary-600)', color: 'var(--text-inverse)' }}>
          <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-full)', background: 'rgba(255,255,255,.18)', display: 'grid', placeItems: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><line x1="9" y1="7" x2="15" y2="7" /><line x1="9" y1="11" x2="15" y2="11" /><line x1="9" y1="15" x2="12" y2="15" /></svg>
          </div>
          <div>
            <div style={{ fontSize: 'var(--text-xs)', opacity: 0.8 }}>Catálogo</div>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)' }}>Global · Todas las empresas</div>
          </div>
        </div>
        <ContextCell label="Modo de liquidación" value={modeLabel(modeCode)} icon={<><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></>} />
        <ContextCell label="Naturaleza" value={natureType === 'Devengo' ? 'Devengo' : 'Deducción'} icon={<><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>} />
        <ContextCell label="Código" value={String(form.code || 'Sin código')} icon={<><line x1="4" y1="9" x2="20" y2="9" /><line x1="4" y1="15" x2="20" y2="15" /><line x1="10" y1="3" x2="8" y2="21" /><line x1="16" y1="3" x2="14" y2="21" /></>} />
      </div>

      {/* 3-column body */}
      <div style={{ display: 'grid', gridTemplateColumns: '240px minmax(0,1fr) 340px', gap: 'var(--space-5)', alignItems: 'start' }}>
        {/* Left menu */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', position: 'sticky', top: 'var(--space-4)' }}>
          <div style={{ ...uppLabel, color: 'var(--text-muted)', padding: '0 var(--space-2) var(--space-1)' }}>Secciones</div>
          {menu.map((m) => {
            const hidden = m.status === 'Oculta'
            const done = m.status === 'Completo'
            return (
              <div key={m.id} onClick={() => { if (!hidden) scrollTo(m.id) }} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3) var(--space-4)', background: hidden ? 'var(--surface-sunken)' : 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', boxShadow: hidden ? 'none' : 'var(--shadow-xs)', cursor: hidden ? 'default' : 'pointer', opacity: hidden ? 0.7 : 1 }}>
                <div style={{ width: 28, height: 28, flex: 'none', borderRadius: 'var(--radius-full)', display: 'grid', placeItems: 'center', background: hidden ? 'var(--secondary-200)' : (done ? 'var(--success-100)' : 'var(--warning-100)'), color: hidden ? 'var(--secondary-600)' : (done ? 'var(--success-700)' : 'var(--warning-700)') }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{done ? <polyline points="20 6 9 17 4 12" /> : <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>}</svg>
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', lineHeight: 'var(--leading-snug)' }}>{m.name}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: hidden ? 'var(--text-muted)' : (done ? 'var(--success-700)' : 'var(--warning-700)') }}>{m.status}</div>
                </div>
                {m.eye && (
                  <button onClick={(e) => { e.stopPropagation(); setHidePers((h) => !h) }} title={hidden ? 'Mostrar sección' : 'Ocultar sección'} style={{ width: 28, height: 28, flex: 'none', borderRadius: 'var(--radius-md)', display: 'grid', placeItems: 'center', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)', background: 'var(--surface-card)', cursor: 'pointer' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{hidden ? <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></> : <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></>}</svg>
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* Center */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <SectionCard id="sec-identidad" title="Identificación" help="Datos que identifican el concepto en el catálogo global." done={identDone}>
            <FieldGrid fields={IDENT_FIELDS} api={api} />
          </SectionCard>

          <SectionCard id="sec-clasificacion" title="Clasificación y liquidación" help="El modo determina qué secciones específicas aparecen." done>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <label style={uppLabel}>Modo de liquidación<span style={{ color: 'var(--danger-600)' }}> *</span></label>
                <Select options={MODES.map((m) => ({ value: m.value, label: m.label }))} value={modeCode} onChange={onModeChange} fullWidth />
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Determina el algoritmo de cálculo. Al cambiarlo, se ajustan las secciones específicas.</div>
              </div>
              <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <label style={uppLabel}>Naturaleza<span style={{ color: 'var(--danger-600)' }}> *</span></label>
                <NaturalezaSegmented value={natureType} locked={locked} onChange={(v) => api.set('natureType', v)} />
              </div>
            </div>
          </SectionCard>

          {spec && <DynamicModeSection modeCode={modeCode} api={api} />}

          {!hidePers && (
            <SectionCard id="sec-personalizacion" title="Personalización del concepto" help="Ajustes finos de comportamiento en la liquidación." done>
              <FieldGrid fields={PERS_FIELDS} api={api} />
            </SectionCard>
          )}

          <SectionCard id="sec-estado" title="Estado por empresa" help="Vincula o desvincula el concepto por compañía sin afectar a las demás." done>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <Switch checked={!!form.isActive} label="Estado global (activo)" description="Valor base del catálogo. Cada empresa puede sobrescribirlo abajo." onChange={(e) => api.set('isActive', e.target.checked)} />
              <CompanyLinkPanel companies={companies} links={links} onToggle={toggleLink} onLinkAll={() => setAllLinks(true)} onUnlinkAll={() => setAllLinks(false)} />
            </div>
          </SectionCard>
        </div>

        {/* Right rail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', position: 'sticky', top: 'var(--space-4)' }}>
          <Card>
            <h3 style={{ margin: '0 0 var(--space-4)', fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)' }}>Resumen del concepto</h3>
            <div style={{ background: 'var(--primary-50)', border: '1px solid var(--primary-100)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{String(form.code || 'Sin código')}</div>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)', lineHeight: 'var(--leading-snug)' }}>{String(form.name || 'Concepto sin nombre')}</div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-2)' }}>
                <Badge label={natureType === 'Devengo' ? 'Devengo' : 'Deducción'} color={natureType === 'Devengo' ? 'green' : 'red'} />
                <Badge label={modeLabel(modeCode)} color="zinc" />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <SummaryRow label="Campos obligatorios" value={`${doneTotal} de ${totalReq}`} />
              <div style={{ height: 8, borderRadius: 'var(--radius-full)', background: 'var(--secondary-100)', overflow: 'hidden' }}>
                <div style={{ width: `${pct}%`, height: '100%', background: 'var(--primary-600)', borderRadius: 'var(--radius-full)', transition: 'width var(--duration-normal) var(--ease-standard)' }} />
              </div>
              <SummaryRow label="Secciones visibles" value={String(sectionCount)} />
              <SummaryRow label="Personalización" value={hidePers ? 'Oculta' : 'Visible'} valueColor={hidePers ? 'var(--text-muted)' : 'var(--success-700)'} />
              <SummaryRow label="Ámbito" value="Catálogo global" />
            </div>
          </Card>

          <Card>
            <h3 style={{ margin: '0 0 var(--space-1)', fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)' }}>Conceptos existentes</h3>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 'var(--space-4)' }}>Catálogo global · actualizado hoy</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
              <div style={{ position: 'relative', width: 132, height: 132, flex: 'none' }}>
                <svg width="132" height="132" viewBox="0 0 132 132">
                  <circle cx="66" cy="66" r="54" fill="none" stroke="var(--tertiary-400)" strokeWidth="16" />
                  <circle cx="66" cy="66" r="54" fill="none" stroke="var(--primary-600)" strokeWidth="16" strokeDasharray={`${(87 / 128 * 2 * Math.PI * 54).toFixed(1)} ${(2 * Math.PI * 54).toFixed(1)}`} transform="rotate(-90 66 66)" />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--weight-bold)', lineHeight: 1 }}>128</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>conceptos</div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', flex: 1 }}>
                <LegendRow color="var(--primary-600)" label="Devengos" value="87" />
                <LegendRow color="var(--tertiary-400)" label="Deducciones" value="41" />
              </div>
            </div>

            <div style={{ height: 1, background: 'var(--border-subtle)', margin: 'var(--space-4) 0' }} />
            <div style={{ ...uppLabel, color: 'var(--text-muted)', marginBottom: 'var(--space-3)' }}>Por modo de liquidación</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {MODE_CHART.map((c) => (
                <div key={c.label} style={{ display: 'grid', gridTemplateColumns: '16px 114px 1fr 28px', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <div style={{ width: 16, height: 16, display: 'grid', placeItems: 'center' }}>
                    {c.n > 0
                      ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--success-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--danger-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>}
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.label}</div>
                  <div style={{ height: 8, borderRadius: 'var(--radius-full)', background: 'var(--secondary-100)', overflow: 'hidden' }}>
                    <div style={{ width: `${Math.round((c.n / 34) * 100)}%`, height: '100%', background: 'var(--primary-600)', borderRadius: 'var(--radius-full)' }} />
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{c.n}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function ContextCell({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-4)', borderLeft: '1px solid var(--border-subtle)' }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary-600)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flex: 'none' }}>{icon}</svg>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{label}</div>
        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</div>
      </div>
    </div>
  )
}

function SummaryRow({ label, value, valueColor }: { label: string; value: string; valueColor?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)' }}>
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontWeight: 'var(--weight-bold)', color: valueColor }}>{value}</span>
    </div>
  )
}

function LegendRow({ color, label, value }: { color: string; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
      <div style={{ width: 10, height: 10, borderRadius: 'var(--radius-xs)', background: color, flex: 'none' }} />
      <div style={{ flex: 1, fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{label}</div>
      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', fontVariantNumeric: 'tabular-nums' }}>{value}</div>
    </div>
  )
}
