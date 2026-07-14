import { createFileRoute } from '@tanstack/react-router'
import { ConceptosPage } from '@/modules/conceptos/presentation/pages/ConceptosPage'

export const Route = createFileRoute('/_app/conceptos/')({
  component: ConceptosPage,
})
