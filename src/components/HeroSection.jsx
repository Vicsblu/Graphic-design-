import { ACCENT, S } from '../data/tokens'
import { STATS } from '../data/projects'

/**
 * HeroSection — full-viewport opening section with animated name,
 * tagline, CTA buttons, stat counters, and decorative background orbs.
 */
export default function HeroSection({ fg, border }) {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      padding: '0 40px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* ── Background decoration ──────────────────────────────── */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {/* Grid pattern */}
        <svg width="100%" height="100%" style={{ position: 'absolute', opacity: .05 }}>
          <defs>
            <pattern id="gp" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke={fg} strokeWidth=".5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gp)" />
        </svg>
        {/* Gold orb */}
        <div
          className="animate-pulse-slow"
          style={{
            position: 'absolute', right: '-8%', top: '18%',
            width: 600, height: 600, borderRadius: '50%',
            background: `radial-gradient(circle, ${ACCENT}18 0%, transparent 70%)`,
          }}
        />
        {/* Purple orb */}
        <div
          className="animate-pulse-slower"
          style={{
            position: 'absolute', left: '-5%', bottom: '10%',
            width: 400, height: 400, borderRadius: '50%',
            background: 'radial-gradient(circle, #7B2FBE15 0%, transparent 70%)',
          }}
        />
      </div>

      {/* ── Content ────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', paddingTop: 100 }}>

        {/* Label */}
        <p className="animate-slideUp-1" style={{ ...S.mono, fontSize: 12, color: ACCENT, letterSpacing: '0.2em', marginBottom: 28 }}>
          GRAPHIC DESIGNER & BRAND VISUAL SPECIALIST
        </p>

        {/* Name */}
        <h1 className="animate-slideUp-2" style={{
          fontSize: 'clamp(52px,8vw,118px)',
          fontWeight: 700, lineHeight: .94,
          margin: '0 0 30px', letterSpacing: '-0.02em',
        }}>
          Victor<br />
          <span style={{ fontStyle: 'italic', color: ACCENT }}>Oguntoyinbo</span>
        </h1>

        {/* Tagline */}
        <div className="animate-slideUp-3" style={{ maxWidth: 520 }}>
          <p style={{ ...S.sans, fontSize: 'clamp(16px,2.2vw,22px)', opacity: .8, lineHeight: 1.6, marginBottom: 14 }}>
            Designing Visual Experiences That Elevate Brands
          </p>
          <p style={{ ...S.mono, fontSize: 13, opacity: .42, marginBottom: 46 }}>
            8+ Years of Professional Graphic Design Experience
          </p>
        </div>

        {/* CTAs */}
        <div className="animate-slideUp-4" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <button
            onClick={() => scrollTo('work')}
            style={{
              background: ACCENT, color: '#0A0A0A',
              border: 'none', cursor: 'pointer',
              padding: '16px 40px', borderRadius: 100,
              fontWeight: 700, ...S.sans, fontSize: 15,
              transition: 'transform .2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            View Portfolio
          </button>
          <button
            onClick={() => scrollTo('contact')}
            style={{
              background: 'none', color: fg,
              border: `1.5px solid ${border}`,
              cursor: 'pointer', padding: '16px 40px', borderRadius: 100,
              ...S.sans, fontSize: 15,
              transition: 'border-color .2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = ACCENT)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = border)}
          >
            Hire Me →
          </button>
        </div>

        {/* Stats */}
        <div className="animate-slideUp-5" style={{ display: 'flex', gap: 48, marginTop: 76, flexWrap: 'wrap' }}>
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <p style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 700, color: ACCENT, margin: 0, lineHeight: 1 }}>
                {value}
              </p>
              <p style={{ ...S.mono, fontSize: 11, opacity: .45, marginTop: 6, letterSpacing: '0.1em' }}>
                {label.toUpperCase()}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
        <p style={{ ...S.mono, fontSize: 10, opacity: .3, letterSpacing: '0.15em', marginBottom: 10 }}>SCROLL</p>
        <div style={{ width: 1, height: 44, background: `linear-gradient(${ACCENT},transparent)`, margin: '0 auto' }} />
      </div>
    </section>
  )
}
