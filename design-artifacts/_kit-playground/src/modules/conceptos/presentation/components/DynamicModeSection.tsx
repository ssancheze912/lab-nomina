import type { CSSProperties, ReactNode } from 'react'
import { Input, Select, Switch, Textarea, LookupField } from 'siesa-ui-kit'
import { ENUMS } from '../../domain/concepto.enums'
import { lookupFetcher, type LookupRow } from '@/lib/mock/lookup.mock'
import { Card } from './Card'

export type FieldKind = 'text' | 'textarea' | 'number' | 'select' | 'switch' | 'fk'

export interface FieldDescriptor {
  key: string
  label: string
  kind: FieldKind
  required?: boolean
  help?: string
  placeholder?: string
  unit?: string
  enumKey?: keyof typeof ENUMS
  span2?: boolean
  entity?: string
  /** Solo visible si este switch (por key) está activo. */
  dependsOn?: string
}

export interface FormApi {
  get: (key: string) => unknown
  set: (key: string, value: unknown) => void
}

const labelStyle: CSSProperties = {
  fontSize: 'var(--text-xs)',
  fontWeight: 'var(--weight-bold)',
  letterSpacing: 'var(--tracking-wide)',
  textTransform: 'uppercase',
  color: 'var(--text-secondary)',
}
const helpStyle: CSSProperties = { fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }

function FieldWrap({ label, required, help, span2, children }: { label: string; required?: boolean; help?: string; span2?: boolean; children: ReactNode }) {
  return (
    <div style={{ gridColumn: span2 ? 'span 2' : undefined, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
      <label style={labelStyle}>{label}{required && <span style={{ color: 'var(--danger-600)' }}> *</span>}</label>
      {children}
      {help && <div style={helpStyle}>{help}</div>}
    </div>
  )
}

export function renderField(f: FieldDescriptor, api: FormApi): ReactNode {
  const { get, set } = api

  if (f.kind === 'switch') {
    return (
      <div key={f.key} style={{ gridColumn: 'span 2' }}>
        <Switch checked={!!get(f.key)} label={f.label} description={f.help} onChange={(e) => set(f.key, e.target.checked)} />
      </div>
    )
  }

  let control: ReactNode = null
  if (f.kind === 'text') {
    control = <Input value={(get(f.key) as string) ?? ''} placeholder={f.placeholder} onChange={(e) => set(f.key, e.target.value)} fullWidth />
  } else if (f.kind === 'textarea') {
    control = <Textarea value={(get(f.key) as string) ?? ''} placeholder={f.placeholder} rows={3} onChange={(e) => set(f.key, e.target.value)} fullWidth />
  } else if (f.kind === 'number') {
    control = (
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <Input type="number" value={(get(f.key) as number | string) ?? ''} placeholder="0" onChange={(e) => set(f.key, e.target.value === '' ? undefined : Number(e.target.value))} fullWidth />
        {f.unit && <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-muted)', fontWeight: 'var(--weight-bold)' }}>{f.unit}</span>}
      </div>
    )
  } else if (f.kind === 'select') {
    const options = (ENUMS[f.enumKey!] ?? []).map((o) => ({ value: o.value, label: o.label }))
    control = <Select options={options} value={get(f.key) as number | undefined} placeholder="Selecciona…" onChange={(v) => set(f.key, typeof v === 'string' ? Number(v) : v)} fullWidth />
  } else if (f.kind === 'fk') {
    control = (
      <LookupField<LookupRow>
        entity={f.entity ?? 'concept_groupings'}
        displayFields={['code', 'name']}
        displayTemplate="{code} · {name}"
        placeholder="Buscar y seleccionar…"
        value={(get(f.key) as string) ?? null}
        // ponytail: fetcher local mock; el genérico del kit no infiere LookupRow
        fetcher={lookupFetcher as never}
        onChange={(rec) => set(f.key, rec?.Id ?? null)}
      />
    )
  }

  return <FieldWrap key={f.key} label={f.label} required={f.required} help={f.help} span2={f.span2}>{control}</FieldWrap>
}

/** Grid de 2 columnas que renderiza una lista de descriptores (respeta dependsOn). */
export function FieldGrid({ fields, api }: { fields: FieldDescriptor[]; api: FormApi }) {
  const visible = fields.filter((f) => !f.dependsOn || !!api.get(f.dependsOn))
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
      {visible.map((f) => renderField(f, api))}
    </div>
  )
}

/** Definición de secciones específicas por modo de liquidación (subconjunto representativo). */
export const MODE_SPECS: Record<number, { name: string; help: string; fields: FieldDescriptor[] }> = {
  0: {
    name: 'Tiempo no laborado', help: 'Ausencias, incapacidades y licencias.',
    fields: [
      { key: 'timeNotWorkedClass', label: 'Clase de TNL', kind: 'select', enumKey: 'tnlClass', required: true },
      { key: 'generalIllnessRecognizedRate', label: 'Tasa reconocida (enf. general)', kind: 'select', enumKey: 'illnessRate' },
      { key: 'employerPaidDisabilityPct', label: '% incapacidad pagada por empresa', kind: 'number', unit: '%', help: 'No puede ser negativo.' },
      { key: 'isBereavementPaternity', label: 'Licencia luto / paternidad', kind: 'switch' },
      { key: 'isParentalLeaveRule', label: 'Decreto 2126 (licencia parental)', kind: 'switch' },
    ],
  },
  3: {
    name: 'Subsidio de transporte', help: 'Auxilio de transporte y sus agrupaciones.',
    fields: [
      { key: 'isProportionalTransportSubsidy', label: 'Auxilio de transporte proporcional', kind: 'switch' },
      { key: 'mode3ConceptGroupingId', label: 'Agrupación (modo 3)', kind: 'fk', entity: 'concept_groupings', required: true },
      { key: 'mode3TimeNotWorkedConceptGroupingId', label: 'Agrupación modo 3 (TNL)', kind: 'fk', entity: 'concept_groupings' },
    ],
  },
  5: {
    name: 'Destajo', help: 'Trabajo por unidad.',
    fields: [{ key: 'unitPieceworkAmount', label: 'Valor unitario de destajo', kind: 'number', unit: '$', required: true, help: 'No puede ser negativo.' }],
  },
  6: {
    name: 'Aportes a salud', help: 'Solo un concepto por modalidad de salud.',
    fields: [
      { key: 'healthModality', label: 'Modalidad de salud', kind: 'select', enumKey: 'healthModality', required: true },
      { key: 'mode6ConceptGroupingId', label: 'Agrupación (modo 6)', kind: 'fk', entity: 'concept_groupings', help: 'Grupo de conceptos que conforman la base.' },
    ],
  },
  7: {
    name: 'Configuración de cuota', help: 'Parámetros de deducciones periódicas (libranzas, sindicatos).',
    fields: [
      { key: 'installmentType', label: 'Tipo de cuota', kind: 'select', enumKey: 'installmentType', required: true },
      { key: 'fixedInstallment', label: 'Cuota fija', kind: 'select', enumKey: 'fixedInstallment' },
      { key: 'periodInstallment', label: 'Periodicidad', kind: 'select', enumKey: 'periodInstallment' },
      { key: 'maxCap', label: 'Tope máximo', kind: 'select', enumKey: 'maxCap' },
      { key: 'genericInstallmentPercentage', label: '% cuota genérica', kind: 'number', unit: '%', help: 'No puede ser negativo.' },
      { key: 'mode7ConceptGroupingId', label: 'Agrupación (modo 7)', kind: 'fk', entity: 'concept_groupings' },
      { key: 'isProportionalGrouping', label: 'Agrupación proporcional activa', kind: 'switch', help: 'Si se activa, debes elegir una agrupación proporcional.' },
      { key: 'proportionalConceptGroupingId', label: 'Agrupación proporcional', kind: 'fk', entity: 'concept_groupings', dependsOn: 'isProportionalGrouping', help: 'Obligatoria cuando la agrupación proporcional está activa.' },
      { key: 'isAdvanceInstallment', label: 'Anticipo de cuota', kind: 'switch' },
    ],
  },
  9: {
    name: 'Intereses', help: 'Intereses sobre cesantías.',
    fields: [
      { key: 'calculationInterest', label: 'Cálculo de intereses', kind: 'select', enumKey: 'calcInterest', required: true },
      { key: 'interestPercentage', label: '% de intereses', kind: 'number', unit: '%' },
      { key: 'interestConceptId', label: 'Concepto de intereses', kind: 'fk', entity: 'concepts', help: 'Referencia a otro concepto.' },
    ],
  },
  14: {
    name: 'Intereses', help: 'Intereses sobre cesantías.',
    fields: [
      { key: 'calculationInterest', label: 'Cálculo de intereses', kind: 'select', enumKey: 'calcInterest', required: true },
      { key: 'interestPercentage', label: '% de intereses', kind: 'number', unit: '%' },
      { key: 'interestConceptId', label: 'Concepto de intereses', kind: 'fk', entity: 'concepts' },
    ],
  },
  16: {
    name: 'Aportes a pensión', help: 'Solo un concepto por modalidad de pensión.',
    fields: [
      { key: 'pensionModality', label: 'Modalidad de pensión', kind: 'select', enumKey: 'pensionModality', required: true },
      { key: 'mode16ConceptGroupingId', label: 'Agrupación (modo 16)', kind: 'fk', entity: 'concept_groupings' },
    ],
  },
  20: {
    name: 'Vacaciones', help: 'Conceptos asociados a la liquidación de vacaciones.',
    fields: [
      { key: 'vacationCompensationConceptId', label: 'Concepto vacaciones compensadas', kind: 'fk', entity: 'concepts' },
      { key: 'nonBusinessDayVacationConceptId', label: 'Concepto vacaciones no hábiles', kind: 'fk', entity: 'concepts' },
      { key: 'vacationAdditionalConceptId', label: 'Concepto vacaciones adicionales', kind: 'fk', entity: 'concepts' },
      { key: 'isAddCompensationInAdditional', label: 'Sumar compensación en adicional', kind: 'switch' },
    ],
  },
  55: {
    name: 'Ausentismo', help: 'Ausentismo distinto a incapacidad.',
    fields: [
      { key: 'timeNotWorkedClass', label: 'Clase de TNL', kind: 'select', enumKey: 'tnlClass', required: true },
      { key: 'isBereavementPaternity', label: 'Licencia luto / paternidad', kind: 'switch' },
    ],
  },
  60: {
    name: 'Compensación flexible', help: 'Algunos productos admiten un solo concepto.',
    fields: [
      { key: 'flexCompProductType', label: 'Tipo de producto', kind: 'select', enumKey: 'flexProduct', required: true },
      { key: 'flexCompPaymentMethod', label: 'Forma de pago', kind: 'select', enumKey: 'flexPayment', required: true },
      { key: 'isFlexCompAffectsInstallment', label: 'Afecta cupo', kind: 'switch' },
      { key: 'isBonusBasket', label: 'Bono canasta', kind: 'switch' },
    ],
  },
}

export const getModeSpec = (modeCode: number) => MODE_SPECS[modeCode] ?? null

/** ¿Los campos requeridos del modo están completos? */
export function isModeSectionComplete(modeCode: number, api: FormApi): boolean {
  const spec = getModeSpec(modeCode)
  if (!spec) return true
  return spec.fields
    .filter((f) => f.required && (!f.dependsOn || !!api.get(f.dependsOn)))
    .every((f) => {
      const v = api.get(f.key)
      return v !== undefined && v !== null && String(v).trim() !== ''
    })
}

/** Tarjeta de la sección específica por modo (borde ámbar, badge "Modo específico"). */
export function DynamicModeSection({ modeCode, api }: { modeCode: number; api: FormApi }) {
  const spec = getModeSpec(modeCode)
  if (!spec) return null
  const done = isModeSectionComplete(modeCode, api)
  return (
    <Card spec padded={false}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-4) var(--space-6)' }}>
        <div style={{ minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            {spec.name}
            <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', padding: 'var(--space-1) var(--space-2)', borderRadius: 'var(--radius-sm)', background: 'var(--tertiary-100)', color: 'var(--tertiary-700)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase' }}>Modo específico</span>
          </h3>
          {spec.help && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 2 }}>{spec.help}</div>}
        </div>
        <div style={{ flex: 1 }} />
        <SectionStatusBadge done={done} />
      </div>
      <div style={{ padding: 'var(--space-2) var(--space-6) var(--space-6)' }}>
        <FieldGrid fields={spec.fields} api={api} />
      </div>
    </Card>
  )
}

export function SectionStatusBadge({ done }: { done: boolean }) {
  return (
    <span style={{
      fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)',
      padding: 'var(--space-1) var(--space-3)', borderRadius: 'var(--radius-full)',
      background: done ? 'var(--success-100)' : 'var(--warning-100)',
      color: done ? 'var(--success-700)' : 'var(--warning-700)',
    }}>{done ? 'Completo' : 'Pendiente'}</span>
  )
}
