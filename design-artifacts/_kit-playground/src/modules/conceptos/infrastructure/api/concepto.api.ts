/**
 * Capa de API para Conceptos (datos en memoria, modo demo).
 * Para backend real, reemplazar cada método con llamadas a apiClient.
 */
import type { Concepto, CreateConceptoDto, UpdateConceptoDto } from '../../domain/concepto.types'
import { modeLabel } from '../../domain/concepto.enums'
import { conceptoDb } from '@/lib/mock/conceptos.mock'

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

export const conceptoApi = {
  getAll: async (
    params: Record<string, unknown>,
  ): Promise<{ items: Concepto[]; totalCount: number }> => {
    await delay(300)
    let data = [...conceptoDb]

    if (params.search && typeof params.search === 'string') {
      const q = params.search.toLowerCase()
      data = data.filter((r) =>
        [r.code, r.name, r.abbreviation ?? '', r.natureType, modeLabel(r.modeCode)].some((v) =>
          String(v).toLowerCase().includes(q),
        ),
      )
    }

    const filters = (params.filters ?? {}) as Record<string, unknown>
    if (filters.natureType) data = data.filter((r) => r.natureType === filters.natureType)
    if (filters.modeCode != null && filters.modeCode !== '')
      data = data.filter((r) => r.modeCode === Number(filters.modeCode))
    if (filters.isActive != null && filters.isActive !== '')
      data = data.filter((r) => r.isActive === (filters.isActive === true || filters.isActive === 'true'))

    if (params.sortBy && typeof params.sortBy === 'string') {
      const key = params.sortBy as keyof Concepto
      const desc = params.sortDirection === 'desc'
      data = [...data].sort((a, b) => {
        const av = String(a[key] ?? ''), bv = String(b[key] ?? '')
        return desc ? bv.localeCompare(av) : av.localeCompare(bv)
      })
    }

    const totalCount = data.length
    const page = Number(params.page ?? 1)
    const limit = Number(params.limit ?? 10)
    const start = (page - 1) * limit
    return { items: data.slice(start, start + limit), totalCount }
  },

  getById: async (id: string | number): Promise<Concepto> => {
    await delay(150)
    const item = conceptoDb.find((r) => r.id === Number(id))
    if (!item) throw new Error(`Concepto con id ${id} no encontrado`)
    return item
  },

  create: async (data: CreateConceptoDto): Promise<Concepto> => {
    await delay(350)
    const nuevo: Concepto = { ...data, id: Math.max(0, ...conceptoDb.map((r) => r.id)) + 1 }
    conceptoDb.push(nuevo)
    return nuevo
  },

  update: async (id: string | number, data: Partial<UpdateConceptoDto>): Promise<Concepto> => {
    await delay(350)
    const idx = conceptoDb.findIndex((r) => r.id === Number(id))
    if (idx === -1) throw new Error(`Concepto con id ${id} no encontrado`)
    conceptoDb[idx] = { ...conceptoDb[idx], ...data }
    return conceptoDb[idx]
  },

  changeStatus: async (id: string | number, isActive: boolean): Promise<Concepto> => {
    await delay(250)
    const idx = conceptoDb.findIndex((r) => r.id === Number(id))
    if (idx === -1) throw new Error(`Concepto con id ${id} no encontrado`)
    conceptoDb[idx] = { ...conceptoDb[idx], isActive }
    return conceptoDb[idx]
  },
}
