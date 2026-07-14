import type { Concepto, CatalogoStats } from '@/modules/conceptos/domain/concepto.types'

// BD en memoria del catálogo global de conceptos (mock del prototipo).
// Las 8 filas visibles coinciden con el diseño de referencia; el total del
// catálogo es 128 (ver CATALOGO_STATS).
export const conceptosDB: Concepto[] = [
  { id: '1', codigo: '0101', nombre: 'Salario básico',          naturaleza: 'Devengo',   modoLiquidacion: 'Tiempo laborado',                 estado: 'Activo' },
  { id: '2', codigo: '0120', nombre: 'Horas extras diurnas',    naturaleza: 'Devengo',   modoLiquidacion: 'Tiempo laborado',                 estado: 'Activo' },
  { id: '3', codigo: '0210', nombre: 'Auxilio de transporte',   naturaleza: 'Devengo',   modoLiquidacion: 'Subsidio de transporte',          estado: 'Activo' },
  { id: '4', codigo: '0305', nombre: 'Prima legal',             naturaleza: 'Devengo',   modoLiquidacion: 'Prima legal',                     estado: 'Activo' },
  { id: '5', codigo: '0410', nombre: 'Intereses de cesantías',  naturaleza: 'Devengo',   modoLiquidacion: 'Intereses de cesantías',          estado: 'Activo' },
  { id: '6', codigo: '0520', nombre: 'Aporte salud EPS',        naturaleza: 'Deducción', modoLiquidacion: 'Aportes a salud (EPS)',           estado: 'Activo' },
  { id: '7', codigo: '0530', nombre: 'Aporte pensión AFP',      naturaleza: 'Deducción', modoLiquidacion: 'Aportes a pensión (AFP)',         estado: 'Activo' },
  { id: '8', codigo: '0640', nombre: 'Libranza Banco Popular',  naturaleza: 'Deducción', modoLiquidacion: 'Cuotas / deducciones periódicas', estado: 'Inactivo' },
]

export const CATALOGO_STATS: CatalogoStats = {
  total: 128,
  devengos: 87,
  deducciones: 41,
  porModo: [
    { label: 'Tiempo laborado', count: 34 },
    { label: 'Cuotas y libranzas', count: 22 },
    { label: 'Tiempo no laborado', count: 18 },
    { label: 'Salud y pensión', count: 12 },
    { label: 'Cesantías y prima', count: 11 },
    { label: 'Retención en la fuente', count: 0 },
    { label: 'Otros modos', count: 31 },
  ],
}
