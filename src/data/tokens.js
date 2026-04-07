// ── Design tokens ─────────────────────────────────────────────────────────────
export const ACCENT = '#E8C547'
export const DARK   = '#0A0A0A'
export const LIGHT  = '#F5F2EC'

// Shared inline-style objects
export const S = {
  page: (dark) => ({
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    background: dark ? DARK : LIGHT,
    color:      dark ? '#F5F2EC' : DARK,
    minHeight:  '100vh',
    overflowX:  'hidden',
    transition: 'background .4s, color .4s',
  }),
  mono: { fontFamily: "'DM Mono', 'Courier New', monospace", letterSpacing: '0.08em' },
  sans: { fontFamily: "'Outfit', 'Helvetica Neue', sans-serif" },
}

// Derived theme values — call with the current dark boolean
export function theme(dark) {
  return {
    fg:     dark ? '#F5F2EC' : DARK,
    muted:  dark ? 'rgba(245,242,236,0.45)' : 'rgba(10,10,10,0.45)',
    border: dark ? 'rgba(245,242,236,0.1)'  : 'rgba(10,10,10,0.1)',
    cardBg: dark ? '#111' : '#fff',
    sectionAlt: dark ? '#0D0D0D' : '#EEEBE3',
  }
}
