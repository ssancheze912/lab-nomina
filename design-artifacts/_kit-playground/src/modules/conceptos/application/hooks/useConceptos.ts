import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { conceptoService } from '../../infrastructure/service/concepto.service'

interface UseConceptosParams {
  page?: number
  limit?: number
  search?: string
  sortBy?: string
  sortDirection?: 'asc' | 'desc'
}

export function useConceptos(params: UseConceptosParams = {}) {
  const { page = 1, limit = 10, search, sortBy, sortDirection } = params
  return useQuery({
    queryKey: ['conceptos', { page, limit, search, sortBy, sortDirection }],
    queryFn: () => conceptoService.getAll({ page, limit, search, sortBy, sortDirection }),
    placeholderData: keepPreviousData,
  })
}

export function useConcepto(id: number | null) {
  return useQuery({
    queryKey: ['conceptos', 'detail', id],
    queryFn: () => conceptoService.getById(id!),
    enabled: id != null,
  })
}
