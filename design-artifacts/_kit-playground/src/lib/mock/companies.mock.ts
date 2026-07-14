export interface Company {
  id: string
  name: string
}

export const companies: Company[] = [
  { id: '001', name: 'Siesa Principal S.A.S.' },
  { id: '002', name: 'Comercializadora Andina' },
  { id: '003', name: 'Distribuidora del Pacífico' },
  { id: '004', name: 'Manufacturas del Valle' },
  { id: '005', name: 'Logística Nacional' },
]

/**
 * Overrides de `IsActive` por compañía (patrón Global + Override).
 * Clave: conceptoId → { companyId: isActive }. Ausencia = usa valor base global.
 */
const conceptOverrides: Record<number, Record<string, boolean>> = {
  // El concepto 14 (libranza) está desvinculado en algunas empresas por defecto.
  14: { '003': false, '004': false, '005': false },
}

/** Resuelve el mapa de vínculo por compañía para un concepto (default: todas vinculadas). */
export function getCompanyLinks(conceptoId: number | null): Record<string, boolean> {
  const overrides = conceptoId != null ? conceptOverrides[conceptoId] ?? {} : {}
  return Object.fromEntries(companies.map((c) => [c.id, overrides[c.id] ?? true]))
}

/** Persiste el override de vínculo para un concepto y compañía. */
export function setCompanyLink(conceptoId: number, companyId: string, isActive: boolean): void {
  conceptOverrides[conceptoId] = { ...(conceptOverrides[conceptoId] ?? {}), [companyId]: isActive }
}
