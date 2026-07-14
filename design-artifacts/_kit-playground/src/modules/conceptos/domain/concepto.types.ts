import type { Naturaleza, Estado, ModoLiquidacion } from './concepto.enums'

export interface Concepto {
  id: number
  codigo: string
  nombre: string
  abreviatura?: string
  descripcion?: string
  naturaleza: Naturaleza
  modoLiquidacion: ModoLiquidacion
  estado: Estado
  /** Si la sección "Personalización del concepto" es visible en el editor. */
  personalizacionVisible: boolean
}

export interface ConceptoStats {
  total: number
  devengos: number
  deducciones: number
  /** Conteo por modo de liquidación, ordenado desc, para la tarjeta "Conceptos existentes". */
  porModo: { modo: string; count: number }[]
}
