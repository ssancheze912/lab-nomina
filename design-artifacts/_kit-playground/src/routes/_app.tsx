import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Bars3Icon, MagnifyingGlassIcon } from '@heroicons/react/20/solid'

export const Route = createFileRoute('/_app')({
  component: AppLayout,
})

// Marca Siesa (aprox. del logo azul del diseño de referencia).
function SiesaLogo() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect width="32" height="32" rx="7" fill="var(--primary-600)" />
      <path
        d="M22 9 L11 9 L11 15 L20 15 L20 17 L10 17 L10 23 L22 23 L22 17 L13 17 L13 15 L22 15 Z"
        fill="#ffffff"
      />
    </svg>
  )
}

function AppLayout() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-page)' }}>
      {/* Barra superior de la aplicación (sin rail lateral, según el diseño) */}
      <header
        style={{
          height: 60,
          background: 'var(--surface-card)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-4)',
          padding: '0 var(--space-6)',
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}
      >
        <button
          aria-label="Menú"
          style={{ border: 'none', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', padding: 4, display: 'flex' }}
        >
          <Bars3Icon width={22} height={22} />
        </button>
        <SiesaLogo />
        <span style={{ fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-lg)', color: 'var(--text-primary)' }}>
          Nómina Business
        </span>

        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', maxWidth: 640, margin: '0 auto' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 460 }}>
            <MagnifyingGlassIcon
              width={18}
              height={18}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              placeholder="Buscar"
              style={{
                width: '100%',
                height: 40,
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-subtle)',
                background: 'var(--secondary-50)',
                padding: '0 var(--space-3) 0 38px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                outline: 'none',
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <div
            style={{
              width: 36, height: 36, borderRadius: 'var(--radius-full)',
              background: 'var(--primary-100)', color: 'var(--primary-700)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-sm)',
            }}
          >
            LG
          </div>
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ fontWeight: 'var(--weight-bold)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>Laura Gómez</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Versión 3.1.0.13</div>
          </div>
        </div>
      </header>

      <main style={{ padding: 'var(--space-6)' }}>
        <Outlet />
      </main>
    </div>
  )
}
