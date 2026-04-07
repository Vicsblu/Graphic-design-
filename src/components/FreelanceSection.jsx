import { ACCENT, S } from '../data/tokens'
import { FREELANCE, INDUSTRIES } from '../data/projects'
import FadeIn from './FadeIn'

/**
 * FreelanceSection — Fiverr + Upwork platform cards and industries served.
 */
export default function FreelanceSection({ border, cardBg }) {
  return (
    <section style={{ padding: '120px 40px', maxWidth: 1200, margin: '0 auto' }}>

      <FadeIn>
        <p style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.2em', marginBottom: 12 }}>
          GLOBAL REACH
        </p>
        <h2 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 700, lineHeight: 1.1, marginBottom: 56 }}>
          Freelance Experience
        </h2>
      </FadeIn>

      {/* Platform cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
        {FREELANCE.map(({ platform, level, desc }) => (
          <FadeIn key={platform} delay={0.15}>
            <div
              style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: '38px', transition: 'border-color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = ACCENT)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = border)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
                <h3 style={{ fontSize: 27, fontWeight: 700 }}>{platform}</h3>
                <span style={{ ...S.mono, fontSize: 10, padding: '5px 13px', borderRadius: 100, background: ACCENT, color: '#0A0A0A' }}>
                  {level}
                </span>
              </div>
              <p style={{ ...S.sans, fontSize: 15, opacity: .7, lineHeight: 1.8 }}>{desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Industries */}
      <FadeIn delay={0.2}>
        <div style={{ marginTop: 52 }}>
          <p style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.2em', marginBottom: 18 }}>
            INDUSTRIES SERVED
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
            {INDUSTRIES.map(ind => (
              <span
                key={ind}
                style={{ ...S.sans, fontSize: 13, padding: '8px 18px', borderRadius: 100, border: `1px solid ${border}`, opacity: .65 }}
              >
                {ind}
              </span>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
