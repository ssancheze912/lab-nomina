import { useMutation, useQueryClient } from '@tanstack/react-query'
import { conceptoService } from '../../infrastructure/service/concepto.service'
import type { CreateConceptoDto } from '../../domain/concepto.types'

export function useCreateConcepto() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateConceptoDto) => conceptoService.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['conceptos'] }),
  })
}
