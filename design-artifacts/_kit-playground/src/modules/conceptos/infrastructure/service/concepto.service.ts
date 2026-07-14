/**
 * Adapta conceptoApi al contrato CrudService<T> de siesa-ui-kit (MasterCrud).
 */
import type { Concepto, CreateConceptoDto, UpdateConceptoDto } from '../../domain/concepto.types'
import { conceptoApi } from '../api/concepto.api'

interface GetAllParams {
  page: number
  limit: number
  search?: string
  sortBy?: string
  sortDirection?: 'asc' | 'desc'
  filters?: Record<string, unknown>
}

export const conceptoService = {
  getAll: async (params: GetAllParams) => {
    const response = await conceptoApi.getAll({
      page: params.page,
      limit: params.limit,
      search: params.search,
      sortBy: params.sortBy,
      sortDirection: params.sortDirection,
      filters: params.filters,
    })
    return { data: response.items, total: response.totalCount }
  },

  getById: (id: string | number) => conceptoApi.getById(id),

  create: (data: Partial<Concepto>) => conceptoApi.create(data as CreateConceptoDto),

  update: (id: string | number, data: Partial<Concepto>) =>
    conceptoApi.update(id, data as Partial<UpdateConceptoDto>),

  // El ciclo de vida usa Activo/Inactivo — "delete" se mapea a cambio de estado.
  delete: (id: string | number) => conceptoApi.changeStatus(id, false).then(() => undefined),
}
