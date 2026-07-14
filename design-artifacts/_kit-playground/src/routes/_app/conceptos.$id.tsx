import { createFileRoute, useParams } from '@tanstack/react-router'
import { ConceptoEditorPage } from '@/modules/conceptos/presentation/pages/ConceptoEditorPage'

export const Route = createFileRoute('/_app/conceptos/$id')({
  component: EditorRoute,
})

function EditorRoute() {
  const { id } = useParams({ from: '/_app/conceptos/$id' })
  return <ConceptoEditorPage conceptoId={Number(id)} />
}
