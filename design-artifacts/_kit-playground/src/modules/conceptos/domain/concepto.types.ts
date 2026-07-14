export type NatureType = 'Devengo' | 'Deduccion'

/**
 * Entidad Concepto de nómina (subconjunto representativo del maestro global).
 * Los campos por-modo son opcionales y solo aplican según `modeCode`.
 */
export interface Concepto {
  id: number
  code: string
  name: string
  description?: string
  abbreviation?: string
  natureType: NatureType
  modeCode: number
  isActive: boolean

  // --- Campos por modo de liquidación (subconjunto) ---
  baseMode1Percentage?: number            // modo 1
  timeNotWorkedClass?: number             // modo 0 / 55
  generalIllnessRecognizedRate?: number   // modo 0
  employerPaidDisabilityPct?: number      // modo 0
  isProportionalTransportSubsidy?: boolean // modo 3
  mode3ConceptGroupingId?: string | null  // modo 3
  unitPieceworkAmount?: number            // modo 5
  healthModality?: number                 // modo 6
  mode6ConceptGroupingId?: string | null  // modo 6
  pensionModality?: number                // modo 16
  mode16ConceptGroupingId?: string | null // modo 16
  calculationInterest?: number            // modo 9 / 14
  interestPercentage?: number             // modo 9 / 14
  installmentType?: number                // modo 7
  fixedInstallment?: number               // modo 7
  periodInstallment?: number              // modo 7
  maxCap?: number                         // modo 7
  genericInstallmentPercentage?: number   // modo 7
  isProportionalGrouping?: boolean        // modo 7
  proportionalConceptGroupingId?: string | null // modo 7
  flexCompProductType?: number            // modo 60
  flexCompPaymentMethod?: number          // modo 60

  // --- Personalización ---
  isAverageLiquidation?: boolean
  timeNotWorked?: number
  isSaturday?: boolean
  isDays31?: boolean
  isValueAbsenteeism?: boolean
  isZeroMovements?: boolean
}

export type CreateConceptoDto = Omit<Concepto, 'id'>
export interface UpdateConceptoDto extends CreateConceptoDto {
  id: number
}
