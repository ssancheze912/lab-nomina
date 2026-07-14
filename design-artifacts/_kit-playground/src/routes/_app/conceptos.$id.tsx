import { createFileRoute } from '@tanstack/react-router'
import { ConceptoEditorPage } from '@/modules/conceptos/presentation/pages/ConceptoEditorPage'

export const Route = createFileRoute('/_app/conceptos/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  return <ConceptoEditorPage conceptoId={Number(id)} />
}
