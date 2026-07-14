import type { Naturaleza, Estado, ModoLiquidacion } from './concepto.enums'

export interface Concepto {
  id: string
  codigo: string
  nombre: string
  abreviatura?: string
  descripcion?: string
  naturaleza: Naturaleza
  modoLiquidacion: ModoLiquidacion
  estado: Estado
}

// Estadísticas del catálogo global (alimentan el resumen del editor).
export interface CatalogoStats {
  total: number
  devengos: number
  deducciones: number
  porModo: { label: string; count: number }[]
}
