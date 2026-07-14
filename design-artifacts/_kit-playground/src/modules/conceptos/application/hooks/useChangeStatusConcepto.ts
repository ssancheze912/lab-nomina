import { useMutation, useQueryClient } from '@tanstack/react-query'
import { conceptoApi } from '../../infrastructure/api/concepto.api'

export function useChangeStatusConcepto() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      conceptoApi.changeStatus(id, isActive),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['conceptos'] }),
  })
}
