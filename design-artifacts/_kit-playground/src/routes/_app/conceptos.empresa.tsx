import { createFileRoute } from '@tanstack/react-router'
import { EstadoPorEmpresaPage } from '@/modules/conceptos/presentation/pages/EstadoPorEmpresaPage'

export const Route = createFileRoute('/_app/conceptos/empresa')({
  component: EstadoPorEmpresaPage,
})
