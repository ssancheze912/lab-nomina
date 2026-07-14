import { Switch, Badge, Button } from 'siesa-ui-kit'
import type { Company } from '@/lib/mock/companies.mock'

interface CompanyLinkPanelProps {
  companies: Company[]
  links: Record<string, boolean>
  onToggle: (companyId: string, isActive: boolean) => void
  onLinkAll: () => void
  onUnlinkAll: () => void
}

/**
 * Vínculo por compañía (override de IsActive). No afecta a las demás empresas.
 * Acciones "Vincular todas" / "Desvincular todas".
 */
export function CompanyLinkPanel({ companies, links, onToggle, onLinkAll, onUnlinkAll }: CompanyLinkPanelProps) {
  const linked = companies.filter((c) => links[c.id]).length
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        <label style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-bold)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
          Vínculo por compañía
        </label>
        <div style={{ flex: 1 }} />
        <Button type="plain" size="xs" onClick={onLinkAll}>Vincular todas</Button>
        <Button type="plain" size="xs" onClick={onUnlinkAll}>Desvincular todas</Button>
      </div>

      <div style={{ border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--surface-card)' }}>
        {companies.map((c, i) => {
          const on = !!links[c.id]
          return (
            <div
              key={c.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                padding: 'var(--space-3) var(--space-4)',
                borderBottom: i < companies.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                background: on ? 'var(--surface-card)' : 'var(--surface-sunken)',
              }}
            >
              <Switch checked={on} onChange={(e) => onToggle(c.id, e.target.checked)} ariaLabel={`Vincular ${c.name}`} />
              <div style={{ width: 36, fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)', fontVariantNumeric: 'tabular-nums' }}>{c.id}</div>
              <div style={{ flex: 1, minWidth: 0, fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</div>
              <Badge label={on ? 'Vinculada' : 'No vinculada'} color={on ? 'green' : 'zinc'} />
            </div>
          )
        })}
      </div>

      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
        {linked} de {companies.length} compañías vinculadas
      </div>
    </div>
  )
}
