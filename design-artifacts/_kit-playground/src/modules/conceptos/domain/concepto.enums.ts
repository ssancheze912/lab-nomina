// Enumeraciones de dominio del Maestro de Conceptos de Nómina.
// Identificadores de negocio verbatim (no traducir los valores DB).

export const Naturaleza = {
  Devengo: 'Devengo',
  Deduccion: 'Deducción',
} as const
export type Naturaleza = (typeof Naturaleza)[keyof typeof Naturaleza]

export const Estado = {
  Activo: 'Activo',
  Inactivo: 'Inactivo',
} as const
export type Estado = (typeof Estado)[keyof typeof Estado]

// Modos de liquidación disponibles en el catálogo.
export const MODOS_LIQUIDACION = [
  'Tiempo laborado',
  'Tiempo no laborado',
  'Subsidio de transporte',
  'Prima legal',
  'Intereses de cesantías',
  'Aportes a salud (EPS)',
  'Aportes a pensión (AFP)',
  'Cuotas / deducciones periódicas',
  'Retención en la fuente',
] as const
export type ModoLiquidacion = (typeof MODOS_LIQUIDACION)[number]
