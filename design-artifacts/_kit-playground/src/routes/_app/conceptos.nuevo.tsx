import { createFileRoute } from '@tanstack/react-router'
import { ConceptoEditorPage } from '@/modules/conceptos/presentation/pages/ConceptoEditorPage'

export const Route = createFileRoute('/_app/conceptos/nuevo')({
  component: () => <ConceptoEditorPage />,
})
