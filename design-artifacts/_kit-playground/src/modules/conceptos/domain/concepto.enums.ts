export const NATURALEZAS = ['Devengo', 'Deducción'] as const
export type Naturaleza = (typeof NATURALEZAS)[number]

export const ESTADOS = ['Activo', 'Inactivo'] as const
export type Estado = (typeof ESTADOS)[number]

/** Modos de liquidación del catálogo de nómina (mockup Siesa v5). */
export const MODOS_LIQUIDACION = [
  'Tiempo laborado',
  'Tiempo no laborado',
  'Subsidio de transporte',
  'Prima legal',
  'Intereses de cesantías',
  'Cesantías y prima',
  'Aportes a salud (EPS)',
  'Aportes a pensión (AFP)',
  'Salud y pensión',
  'Cuotas / deducciones periódicas',
  'Retención en la fuente',
  'Otros modos',
] as const
export type ModoLiquidacion = (typeof MODOS_LIQUIDACION)[number]

export const AMBITO_GLOBAL = 'Catálogo global' as const
