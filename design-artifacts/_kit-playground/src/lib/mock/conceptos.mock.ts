import type { Concepto } from '@/modules/conceptos/domain/concepto.types'

const seed: Concepto[] = [
  { id: 1, code: '0101', name: 'Salario básico', natureType: 'Devengo', modeCode: 1, abbreviation: 'SAL', isActive: true, description: 'Remuneración ordinaria por tiempo laborado.', baseMode1Percentage: 100 },
  { id: 2, code: '0120', name: 'Horas extras diurnas', natureType: 'Devengo', modeCode: 1, abbreviation: 'HED', isActive: true, baseMode1Percentage: 125 },
  { id: 3, code: '0125', name: 'Horas extras nocturnas', natureType: 'Devengo', modeCode: 1, abbreviation: 'HEN', isActive: true, baseMode1Percentage: 175 },
  { id: 4, code: '0210', name: 'Auxilio de transporte', natureType: 'Devengo', modeCode: 3, abbreviation: 'AUXT', isActive: true, isProportionalTransportSubsidy: true, mode3ConceptGroupingId: 'GRP-002' },
  { id: 5, code: '0215', name: 'Auxilio de conectividad', natureType: 'Devengo', modeCode: 2, abbreviation: 'CONX', isActive: true },
  { id: 6, code: '0305', name: 'Prima legal', natureType: 'Devengo', modeCode: 10, abbreviation: 'PRIMA', isActive: true, description: 'Prima de servicios legal (junio/diciembre).' },
  { id: 7, code: '0310', name: 'Cesantías', natureType: 'Devengo', modeCode: 13, abbreviation: 'CES', isActive: true },
  { id: 8, code: '0410', name: 'Intereses de cesantías', natureType: 'Devengo', modeCode: 14, abbreviation: 'INTC', isActive: true, calculationInterest: 0, interestPercentage: 12 },
  { id: 9, code: '0500', name: 'Vacaciones', natureType: 'Devengo', modeCode: 20, abbreviation: 'VAC', isActive: true },
  { id: 10, code: '0510', name: 'Indemnización', natureType: 'Devengo', modeCode: 19, abbreviation: 'INDEM', isActive: false },
  { id: 11, code: '0520', name: 'Aporte salud EPS', natureType: 'Deduccion', modeCode: 6, abbreviation: 'SALUD', isActive: true, healthModality: 0, mode6ConceptGroupingId: 'GRP-001' },
  { id: 12, code: '0530', name: 'Aporte pensión AFP', natureType: 'Deduccion', modeCode: 16, abbreviation: 'PENS', isActive: true, pensionModality: 0, mode16ConceptGroupingId: 'GRP-001' },
  { id: 13, code: '0540', name: 'Retención en la fuente', natureType: 'Deduccion', modeCode: 4, abbreviation: 'RTEF', isActive: true },
  { id: 14, code: '0640', name: 'Libranza Banco Popular', natureType: 'Deduccion', modeCode: 7, abbreviation: 'LIBR', isActive: false, installmentType: 1, fixedInstallment: 0, periodInstallment: 1, maxCap: 1 },
  { id: 15, code: '0650', name: 'Préstamo empresa', natureType: 'Deduccion', modeCode: 8, abbreviation: 'PREST', isActive: true },
  { id: 16, code: '0700', name: 'Destajo confección', natureType: 'Devengo', modeCode: 5, abbreviation: 'DEST', isActive: true, unitPieceworkAmount: 1500 },
  { id: 17, code: '0800', name: 'Compensación flexible pensión', natureType: 'Devengo', modeCode: 60, abbreviation: 'FLEX', isActive: true, flexCompProductType: 0, flexCompPaymentMethod: 2 },
]

// Base de datos en memoria (mutable para simular CRUD)
export let conceptoDb: Concepto[] = [...seed]

export function resetConceptoDb() {
  conceptoDb = [...seed]
}
