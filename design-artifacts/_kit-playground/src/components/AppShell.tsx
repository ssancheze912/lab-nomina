import { useState } from 'react'
import { Outlet } from '@tanstack/react-router'
import { useAuth } from '@/hooks/useAuth'
import siesaLogo from '@/assets/siesa-logo.png'

/** Iniciales del usuario para el avatar (máx 2). */
function initials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('')
}

const searchIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)

/**
 * Shell custom fiel al mockup: barra superior blanca (sin rail lateral) + contenedor centrado.
 * Reemplaza a LayoutBase de siesa-ui-kit porque el mockup no tiene navegación lateral.
 */
export function AppShell() {
  const { user } = useAuth()
  const [q, setQ] = useState('')

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-page)', fontFamily: 'var(--font-sans)', color: 'var(--text-primary)' }}>
      {/* ===== Barra superior ===== */}
      <header
        style={{
          display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
          height: 64, padding: '0 var(--space-6)',
          background: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)',
          position: 'sticky', top: 0, zIndex: 20,
        }}
      >
        <button
          aria-label="Menú"
          style={{ display: 'grid', placeItems: 'center', width: 32, height: 32, border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--secondary-600)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
        <img src={siesaLogo} alt="Siesa" style={{ height: 28, width: 'auto' }} />
        <div style={{ width: 1, height: 24, background: 'var(--border-subtle)' }} />
        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)', whiteSpace: 'nowrap' }}>Nómina Business</div>

        {/* Buscador global */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '0 var(--space-6)' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 600 }}>
            <span style={{ position: 'absolute', left: 'var(--space-3)', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'grid', placeItems: 'center' }}>{searchIcon}</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar"
              style={{
                width: '100%', height: 40, boxSizing: 'border-box',
                padding: '0 var(--space-4) 0 var(--space-8)',
                fontFamily: 'var(--font-sans)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)',
                border: '1px solid var(--border-default)', borderRadius: 'var(--radius-full)',
                background: 'var(--surface-card)', outline: 'none',
              }}
            />
          </div>
        </div>

        {/* Usuario */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-full)', background: 'var(--primary-100)', color: 'var(--primary-700)', display: 'grid', placeItems: 'center', fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)' }}>
            {initials(user.name)}
          </div>
          <div style={{ lineHeight: 'var(--leading-snug)' }}>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-bold)' }}>{user.name}</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Versión 3.1.0.13</div>
          </div>
        </div>
      </header>

      {/* ===== Contenido ===== */}
      <main style={{ maxWidth: 1500, margin: '0 auto', padding: 'var(--space-4) var(--space-6) var(--space-8)' }}>
        <Outlet />
      </main>
    </div>
  )
}
