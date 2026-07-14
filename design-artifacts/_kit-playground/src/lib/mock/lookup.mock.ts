/** Fetcher mock para LookupField (server-driven). Devuelve { data, page, pageSize }. */
export interface LookupRow {
  Id: string
  code: string
  name: string
  [key: string]: unknown
}

const DATA: Record<string, LookupRow[]> = {
  concept_groupings: [
    { Id: 'GRP-001', code: 'GRP-001', name: 'Base salarial' },
    { Id: 'GRP-002', code: 'GRP-002', name: 'Base transporte' },
    { Id: 'GRP-003', code: 'GRP-003', name: 'TNL transporte' },
    { Id: 'GRP-004', code: 'GRP-004', name: 'Deducciones ley' },
    { Id: 'GRP-009', code: 'GRP-009', name: 'Proporcional' },
  ],
  concepts: [
    { Id: '0410', code: '0410', name: 'Intereses de cesantías' },
    { Id: '0620', code: '0620', name: 'Vacaciones compensadas' },
    { Id: '0621', code: '0621', name: 'Vacaciones no hábiles' },
    { Id: '0622', code: '0622', name: 'Vacaciones adicionales' },
  ],
}

interface SearchRequest {
  search?: string
  page: number
  pageSize: number
  [key: string]: unknown
}

export async function lookupFetcher(entity: string, request: SearchRequest) {
  await new Promise((r) => setTimeout(r, 120))
  const all = DATA[entity] ?? []
  const q = (request.search ?? '').toLowerCase()
  const filtered = q
    ? all.filter((r) => `${r.code} ${r.name}`.toLowerCase().includes(q))
    : all
  const page = request.page ?? 1
  const pageSize = request.pageSize ?? 10
  const start = (page - 1) * pageSize
  return { data: filtered.slice(start, start + pageSize), page, pageSize }
}
