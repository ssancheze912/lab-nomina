import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Bars3Icon, MagnifyingGlassIcon } from '@heroicons/react/20/solid'

export const Route = createFileRoute('/_app')({
  component: AppLayout,
})

function AppLayout() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-page)' }}>
      <TopBar />
      <Outlet />
    </div>
  )
}

function TopBar() {
  return (
    <header style={{
      display: 'flex', alignItems: 'center', gap: 20, height: 64, padding: '0 24px',
      background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)',
      position: 'sticky', top: 0, zIndex: 20,
    }}>
      <button style={{ display: 'grid', placeItems: 'center', width: 36, height: 36, border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-secondary)' }} aria-label="Menú">
        <Bars3Icon style={{ width: 22, height: 22 }} />
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <SiesaMark />
        <span style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--text-primary)' }}>Nómina Business</span>
      </div>

      {/* Búsqueda global */}
      <div style={{ position: 'relative', flex: 1, maxWidth: 520, marginLeft: 24 }}>
        <MagnifyingGlassIcon style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'var(--text-muted)' }} />
        <input placeholder="Buscar" style={{
          width: '100%', height: 40, padding: '0 14px 0 40px', fontSize: 'var(--text-sm)',
          border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)',
          background: 'var(--surface-page)', color: 'var(--text-primary)', outline: 'none',
        }} />
      </div>

      {/* Usuario */}
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          display: 'grid', placeItems: 'center', width: 40, height: 40, borderRadius: 'var(--radius-full)',
          background: 'var(--primary-100)', color: 'var(--primary-700)', fontWeight: 700, fontSize: 'var(--text-sm)',
        }}>LG</div>
        <div style={{ lineHeight: 1.25 }}>
          <div style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--text-primary)' }}>Laura Gómez</div>
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Versión 3.1.0.13</div>
        </div>
      </div>
    </header>
  )
}

/** Marca Siesa aproximada (dos formas angulares azules). */
function SiesaMark() {
  return (
    <svg width="34" height="30" viewBox="0 0 34 30" fill="none" aria-label="Siesa">
      <path d="M20 0 L34 0 L14 30 L0 30 Z" fill="var(--primary-600)" />
      <path d="M20 0 L27 0 L17 15 L10 15 Z" fill="var(--primary-400)" />
    </svg>
  )
}
