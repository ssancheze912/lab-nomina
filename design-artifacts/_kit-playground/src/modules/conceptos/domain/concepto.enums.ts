/** Catálogo de modos de liquidación (valores DB verbatim). */
export interface EnumOption {
  value: number
  label: string
}

export const MODES: EnumOption[] = [
  { value: 1, label: 'Tiempo laborado' },
  { value: 0, label: 'Tiempo no laborado' },
  { value: 2, label: 'Auxilio de conectividad' },
  { value: 3, label: 'Subsidio de transporte' },
  { value: 4, label: 'Retención en la fuente' },
  { value: 5, label: 'Destajo' },
  { value: 6, label: 'Aportes a salud (EPS)' },
  { value: 7, label: 'Cuotas / deducciones periódicas' },
  { value: 8, label: 'Préstamos' },
  { value: 9, label: 'Intereses' },
  { value: 10, label: 'Prima legal' },
  { value: 13, label: 'Cesantías pagadas' },
  { value: 14, label: 'Intereses de cesantías' },
  { value: 15, label: 'Consignación de cesantías' },
  { value: 16, label: 'Aportes a pensión (AFP)' },
  { value: 19, label: 'Indemnización' },
  { value: 20, label: 'Vacaciones' },
  { value: 55, label: 'Ausentismo' },
  { value: 60, label: 'Compensación flexible' },
  { value: 99, label: 'Otros' },
]

export const modeLabel = (code: number): string =>
  MODES.find((m) => m.value === code)?.label ?? '—'

/** Modos que fijan la naturaleza (naturaleza↔modo). */
export const EARNING_ONLY_MODES = [3, 10, 13, 14, 15, 19, 20, 55]
export const DEDUCTION_ONLY_MODES = [6, 16]

export const isNatureLocked = (code: number): boolean =>
  EARNING_ONLY_MODES.includes(code) || DEDUCTION_ONLY_MODES.includes(code)

/** Naturaleza forzada por el modo, o null si es libre. */
export const forcedNature = (code: number): 'Devengo' | 'Deduccion' | null => {
  if (EARNING_ONLY_MODES.includes(code)) return 'Devengo'
  if (DEDUCTION_ONLY_MODES.includes(code)) return 'Deduccion'
  return null
}

/** Enumeraciones específicas por modo (valores DB verbatim). */
export const ENUMS: Record<string, EnumOption[]> = {
  healthModality: [
    { value: 0, label: 'Obligatoria (EPS)' },
    { value: 1, label: 'Plan complementario' },
  ],
  pensionModality: [
    { value: 0, label: 'Obligatoria' },
    { value: 1, label: 'Fondo de solidaridad' },
    { value: 2, label: 'Aportes voluntarios' },
    { value: 3, label: 'Aportes AFC' },
    { value: 4, label: 'Solidaridad Ley 797' },
    { value: 6, label: 'Fondo privado obligatorio' },
  ],
  installmentType: [
    { value: 0, label: 'Porcentaje sobre grupo de sueldo' },
    { value: 1, label: 'Valor en pesos' },
  ],
  fixedInstallment: [
    { value: 0, label: 'Individual por empleado' },
    { value: 1, label: 'Genérica (igual para todos)' },
  ],
  periodInstallment: [
    { value: 0, label: 'Única por lapso' },
    { value: 1, label: 'Por período de nómina' },
  ],
  maxCap: [
    { value: 0, label: 'Sin tope' },
    { value: 1, label: 'Con tope' },
    { value: 2, label: 'Tope por valor de cuota' },
  ],
  calcInterest: [
    { value: 0, label: 'Base bruta, interés bruto' },
    { value: 1, label: 'Base neta, interés neto' },
    { value: 2, label: 'Base neta, interés bruto' },
  ],
  flexProduct: [
    { value: 0, label: 'Pensión empleado' },
    { value: 1, label: 'Horas extras' },
    { value: 2, label: 'Bonificaciones' },
    { value: 3, label: 'Otros' },
  ],
  flexPayment: [
    { value: 0, label: 'Efectivo' },
    { value: 1, label: 'Cruce' },
    { value: 2, label: 'Ahorro' },
  ],
  tnl: [
    { value: 0, label: 'No participa' },
    { value: 1, label: 'Participa en pago' },
    { value: 2, label: 'Participa en pago promedio' },
    { value: 3, label: 'Solo en promedio' },
  ],
  // ConceptsTimeNotWorkedClassEnum: valores no consecutivos (0 y 2, sin 1)
  tnlClass: [
    { value: 0, label: 'Otros' },
    { value: 2, label: 'Incapacidad EPS' },
  ],
  illnessRate: [
    { value: 0, label: 'Dos terceras partes (66,67%)' },
    { value: 1, label: 'Completo (100%)' },
  ],
}
