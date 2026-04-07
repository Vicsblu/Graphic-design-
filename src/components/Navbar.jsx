import { ACCENT, S } from '../data/tokens'
import { useScrolled } from '../hooks/useScrolled'

const NAV_LINKS = [
  { label: 'About',        id: 'about' },
  { label: 'Work',         id: 'work' },
  { label: 'Case Studies', id: 'case-studies' },
  { label: 'Contact',      id: 'contact' },
]

/**
 * Navbar — fixed top navigation with scroll-triggered blur backdrop,
 * dark/light mode toggle, and smooth-scroll links.
 */
export default function Navbar({ dark, onToggleDark, fg, border }) {
  const scrolled = useScrolled()

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: scrolled ? '14px 40px' : '22px 40px',
      background: scrolled
        ? (dark ? 'rgba(10,10,10,0.92)' : 'rgba(245,242,236,0.92)')
        : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      transition: 'all .4s',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      borderBottom: scrolled ? `1px solid ${border}` : 'none',
    }}>
      {/* Logo mark */}
      <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: '0.04em' }}>
        V.<span style={{ color: ACCENT }}>OG</span>
      </span>

      {/* Desktop links */}
      <div className="desktop-nav" style={{ display: 'flex', gap: 36 }}>
        {NAV_LINKS.map(n => (
          <button
            key={n.id}
            onClick={() => scrollTo(n.id)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: fg, opacity: .62,
              ...S.mono, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
              transition: 'opacity .2s',
            }}
            onMouseEnter={e => (e.target.style.opacity = 1)}
            onMouseLeave={e => (e.target.style.opacity = 0.62)}
          >
            {n.label}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        <button
          onClick={onToggleDark}
          style={{
            background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
            border: 'none', cursor: 'pointer', color: fg,
            padding: '8px 14px', borderRadius: 100,
            ...S.mono, fontSize: 11,
          }}
        >
          {dark ? '☀ LIGHT' : '☾ DARK'}
        </button>

        <button
          onClick={() => scrollTo('contact')}
          style={{
            background: ACCENT, color: '#0A0A0A',
            border: 'none', cursor: 'pointer',
            padding: '9px 22px', borderRadius: 100,
            fontWeight: 700, ...S.sans, fontSize: 13,
          }}
        >
          Hire Me
        </button>
      </div>
    </nav>
  )
}
