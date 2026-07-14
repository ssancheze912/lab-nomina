import type { Concepto, ConceptoStats } from '@/modules/conceptos/domain/concepto.types'

/** Filas "hero" visibles en la tabla del mockup (Siesa v5). El resto del catálogo
 *  (hasta 128) vive como contadores base para alimentar badge + donut sin listar 128 filas. */
const seed: Concepto[] = [
  { id: 1, codigo: '0101', nombre: 'Salario básico', abreviatura: 'SAL', naturaleza: 'Devengo', modoLiquidacion: 'Tiempo laborado', estado: 'Activo', personalizacionVisible: true },
  { id: 2, codigo: '0120', nombre: 'Horas extras diurnas', abreviatura: 'HED', naturaleza: 'Devengo', modoLiquidacion: 'Tiempo laborado', estado: 'Activo', personalizacionVisible: true },
  { id: 3, codigo: '0210', nombre: 'Auxilio de transporte', abreviatura: 'AUX', naturaleza: 'Devengo', modoLiquidacion: 'Subsidio de transporte', estado: 'Activo', personalizacionVisible: true },
  { id: 4, codigo: '0305', nombre: 'Prima legal', abreviatura: 'PRL', naturaleza: 'Devengo', modoLiquidacion: 'Prima legal', estado: 'Activo', personalizacionVisible: true },
  { id: 5, codigo: '0410', nombre: 'Intereses de cesantías', abreviatura: 'ICE', naturaleza: 'Devengo', modoLiquidacion: 'Intereses de cesantías', estado: 'Activo', personalizacionVisible: true },
  { id: 6, codigo: '0520', nombre: 'Aporte salud EPS', abreviatura: 'EPS', naturaleza: 'Deducción', modoLiquidacion: 'Aportes a salud (EPS)', estado: 'Activo', personalizacionVisible: true },
  { id: 7, codigo: '0530', nombre: 'Aporte pensión AFP', abreviatura: 'AFP', naturaleza: 'Deducción', modoLiquidacion: 'Aportes a pensión (AFP)', estado: 'Activo', personalizacionVisible: true },
  { id: 8, codigo: '0640', nombre: 'Libranza Banco Popular', abreviatura: 'LBP', naturaleza: 'Deducción', modoLiquidacion: 'Cuotas / deducciones periódicas', estado: 'Inactivo', personalizacionVisible: true },
]

// Contadores base del catálogo (los 120 conceptos no listados) → total 128, 87 devengos / 41 deducciones.
const BASE_DEVENGOS = 82
const BASE_DEDUCCIONES = 38
// Breakdown base por modo (donut card). Suma 120; +8 filas hero = 128 → coincide con el mockup
// (Tiempo laborado 34, Cuotas y libranzas 22, Tiempo no laborado 18, Salud y pensión 12,
//  Cesantías y prima 11, Retención en la fuente 0, Otros modos 31).
const basePorModo: Record<string, number> = {
  'Tiempo laborado': 32,
  'Cuotas y libranzas': 21,
  'Tiempo no laborado': 18,
  'Salud y pensión': 10,
  'Cesantías y prima': 9,
  'Retención en la fuente': 0,
  'Otros modos': 30,
}

export let conceptosDb: Concepto[] = [...seed]

const listeners = new Set<() => void>()
function emit() { statsCache = computeStats(); listeners.forEach((l) => l()) }
export function subscribeConceptos(l: () => void) { listeners.add(l); return () => { listeners.delete(l) } }

export function getConceptos(): Concepto[] { return conceptosDb }

export function getConcepto(id: number): Concepto | undefined {
  return conceptosDb.find((c) => c.id === id)
}

export function createConcepto(data: Omit<Concepto, 'id'>): Concepto {
  const nuevo: Concepto = { ...data, id: Math.max(0, ...conceptosDb.map((c) => c.id)) + 1 }
  conceptosDb = [nuevo, ...conceptosDb]
  emit()
  return nuevo
}

export function updateConcepto(id: number, data: Partial<Omit<Concepto, 'id'>>): Concepto | undefined {
  const idx = conceptosDb.findIndex((c) => c.id === id)
  if (idx < 0) return undefined
  conceptosDb = conceptosDb.map((c) => (c.id === id ? { ...c, ...data } : c))
  emit()
  return conceptosDb[idx]
}

/** Mapea un modo de liquidación específico a su bucket del donut. */
function bucketDeModo(modo: string): string {
  if (modo in basePorModo) return modo
  if (modo === 'Aportes a salud (EPS)' || modo === 'Aportes a pensión (AFP)') return 'Salud y pensión'
  if (modo === 'Intereses de cesantías' || modo === 'Prima legal') return 'Cesantías y prima'
  if (modo === 'Cuotas / deducciones periódicas') return 'Cuotas y libranzas'
  return 'Otros modos'
}

function computeStats(): ConceptoStats {
  const devengos = BASE_DEVENGOS + conceptosDb.filter((c) => c.naturaleza === 'Devengo').length
  const deducciones = BASE_DEDUCCIONES + conceptosDb.filter((c) => c.naturaleza === 'Deducción').length
  const porModo = { ...basePorModo }
  for (const c of conceptosDb) {
    const b = bucketDeModo(c.modoLiquidacion)
    porModo[b] = (porModo[b] ?? 0) + 1
  }
  return {
    total: devengos + deducciones,
    devengos,
    deducciones,
    porModo: Object.entries(porModo).map(([modo, count]) => ({ modo, count })),
  }
}

// Snapshot estable para useSyncExternalStore (recomputado sólo al mutar).
let statsCache: ConceptoStats = computeStats()
export function getStats(): ConceptoStats { return statsCache }
