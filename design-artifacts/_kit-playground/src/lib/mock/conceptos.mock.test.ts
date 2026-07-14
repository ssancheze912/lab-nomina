/* Self-check del store en memoria. Correr con: npx tsx src/lib/mock/conceptos.mock.test.ts
   Verifica que los contadores del catálogo coinciden con el mockup (128 · 87 · 41) y que
   el breakdown por modo suma 128, incluso tras crear un concepto (flujo conectado). */
import assert from 'node:assert'
import { getStats, createConcepto, getConceptos } from './conceptos.mock'

const s0 = getStats()
assert.equal(s0.total, 128, 'total inicial 128')
assert.equal(s0.devengos, 87, 'devengos 87')
assert.equal(s0.deducciones, 41, 'deducciones 41')
assert.equal(s0.porModo.reduce((a, m) => a + m.count, 0), 128, 'porModo suma 128')

const before = getConceptos().length
createConcepto({ codigo: '9999', nombre: 'Test', naturaleza: 'Devengo', modoLiquidacion: 'Tiempo laborado', estado: 'Activo', personalizacionVisible: true })
const s1 = getStats()
assert.equal(getConceptos().length, before + 1, 'crear añade a la lista')
assert.equal(s1.total, 129, 'total sube a 129')
assert.equal(s1.devengos, 88, 'devengos sube a 88')
assert.equal(s1.porModo.reduce((a, m) => a + m.count, 0), 129, 'porModo suma 129')

console.log('✓ conceptos.mock self-check OK')
