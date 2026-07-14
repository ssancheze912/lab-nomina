import { z } from 'zod'
import { MODES, forcedNature } from '../../domain/concepto.enums'

const MODE_VALUES = MODES.map((m) => m.value)

/** Schema zod v4 del concepto. Validaciones condicionales por modo. */
export const conceptoSchema = z
  .object({
    id: z.number().optional(),
    code: z
      .string()
      .min(1, 'El código es requerido')
      .max(10, 'El código no puede exceder 10 caracteres'),
    name: z
      .string()
      .min(1, 'El nombre es requerido')
      .max(250, 'El nombre no puede exceder 250 caracteres'),
    description: z.string().max(2000).optional().or(z.literal('')),
    abbreviation: z.string().max(250).optional().or(z.literal('')),
    natureType: z.enum(['Devengo', 'Deduccion']),
    modeCode: z
      .number({ error: 'El modo de liquidación es requerido' })
      .refine((v) => MODE_VALUES.includes(v), 'Modo de liquidación inválido'),
    isActive: z.boolean(),

    // Por modo (opcionales; no negativos donde aplique)
    baseMode1Percentage: z.number().nonnegative('No puede ser negativo').optional(),
    unitPieceworkAmount: z.number().nonnegative('No puede ser negativo').optional(),
    interestPercentage: z.number().nonnegative('No puede ser negativo').optional(),
    genericInstallmentPercentage: z.number().nonnegative('No puede ser negativo').optional(),
    employerPaidDisabilityPct: z.number().nonnegative('No puede ser negativo').optional(),
    healthModality: z.number().optional(),
    pensionModality: z.number().optional(),
    installmentType: z.number().optional(),
    fixedInstallment: z.number().optional(),
    periodInstallment: z.number().optional(),
    maxCap: z.number().optional(),
    calculationInterest: z.number().optional(),
    timeNotWorkedClass: z.number().optional(),
    flexCompProductType: z.number().optional(),
    flexCompPaymentMethod: z.number().optional(),
    mode3ConceptGroupingId: z.string().nullable().optional(),
    mode6ConceptGroupingId: z.string().nullable().optional(),
    mode16ConceptGroupingId: z.string().nullable().optional(),
    proportionalConceptGroupingId: z.string().nullable().optional(),
    isProportionalGrouping: z.boolean().optional(),
  })
  .superRefine((data, ctx) => {
    // Naturaleza fijada por el modo (AC-004 / AC-005)
    const forced = forcedNature(data.modeCode)
    if (forced && data.natureType !== forced) {
      ctx.addIssue({
        code: 'custom',
        path: ['natureType'],
        message: `El modo seleccionado requiere naturaleza ${forced}`,
      })
    }
    // Modo 3 — agrupación obligatoria (AC-006)
    if (data.modeCode === 3 && !data.mode3ConceptGroupingId) {
      ctx.addIssue({
        code: 'custom',
        path: ['mode3ConceptGroupingId'],
        message: 'La agrupación es obligatoria para el modo Subsidio de transporte',
      })
    }
    // Modo 7 — consistencia agrupación proporcional (AC-017)
    if (data.modeCode === 7) {
      const on = !!data.isProportionalGrouping
      const has = !!data.proportionalConceptGroupingId
      if (on !== has) {
        ctx.addIssue({
          code: 'custom',
          path: ['proportionalConceptGroupingId'],
          message: 'La agrupación proporcional debe coincidir con el indicador de agrupación proporcional',
        })
      }
    }
  })

export type ConceptoFormValues = z.infer<typeof conceptoSchema>
