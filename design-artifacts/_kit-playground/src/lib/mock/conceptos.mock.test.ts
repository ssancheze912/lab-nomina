/* Self-check del store en memoria. Correr con: npx tsx src/lib/mock/conceptos.mock.test.ts
   Verifica que los contadores del catálogo coinciden con el mockup (128 · 87 · 41) y que
   el breakdown por modo suma 128, incluso tras crear un concepto (flujo conectado). */
import assert from 'node:assert'
import { getStats, createConcepto, getConceptos, getConcepto, estadoResuelto, tieneOverride, setOverride, clearOverride } from './conceptos.mock'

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

// --- Vínculo por compañía: resolución override-then-base (Epic 1-4) ---
const c8 = getConcepto(8)!  // Libranza: base Inactivo, override semilla = true
const c7 = getConcepto(7)!  // Aporte pensión AFP: base Activo, override semilla = false
const c1 = getConcepto(1)!  // Salario básico: sin override
assert.equal(c8.estado, 'Inactivo', 'base 8 Inactivo')
assert.equal(estadoResuelto(c8), 'Activo', 'override activa 8 para la compañía')
assert.equal(estadoResuelto(c7), 'Inactivo', 'override inactiva 7 para la compañía')
assert.equal(estadoResuelto(c1), c1.estado, 'sin override hereda el base')
assert.ok(tieneOverride(8) && !tieneOverride(1), 'tieneOverride refleja el mapa')
clearOverride(8)
assert.ok(!tieneOverride(8), 'clearOverride elimina el override')
assert.equal(estadoResuelto(c8), 'Inactivo', 'tras restablecer, 8 vuelve a heredar el base')
setOverride(1, false)
assert.equal(estadoResuelto(getConcepto(1)!), 'Inactivo', 'setOverride aplica el override')

console.log('✓ conceptos.mock self-check OK')
