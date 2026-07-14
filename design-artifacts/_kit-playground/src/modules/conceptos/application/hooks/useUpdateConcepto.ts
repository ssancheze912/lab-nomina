import { useMutation, useQueryClient } from '@tanstack/react-query'
import { conceptoService } from '../../infrastructure/service/concepto.service'
import type { Concepto } from '../../domain/concepto.types'

export function useUpdateConcepto() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Concepto> }) =>
      conceptoService.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['conceptos'] }),
  })
}
