import { createFileRoute, useParams, Navigate } from '@tanstack/react-router'
import { ConceptoEditorPage } from '@/modules/conceptos/presentation/pages/ConceptoEditorPage'
import { conceptosDB } from '@/lib/mock/conceptos.mock'

export const Route = createFileRoute('/_app/conceptos/$id')({
  component: EditarConcepto,
})

function EditarConcepto() {
  const { id } = useParams({ from: '/_app/conceptos/$id' })
  const concepto = conceptosDB.find((c) => c.id === id)
  if (!concepto) return <Navigate to="/conceptos" />
  return <ConceptoEditorPage concepto={concepto} />
}
