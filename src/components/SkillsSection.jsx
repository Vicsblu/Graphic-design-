import { ACCENT, S } from '../data/tokens'
import { TOOLS, SKILLS, PLATFORMS } from '../data/projects'
import FadeIn from './FadeIn'

/**
 * SkillsSection — horizontal strip showing Tools, Skills pills, and Platforms.
 * Uses a slightly different background to create visual rhythm between sections.
 */
export default function SkillsSection({ border, sectionAlt }) {
  return (
    <section style={{
      padding: '80px 40px',
      borderTop: `1px solid ${border}`,
      borderBottom: `1px solid ${border}`,
      background: sectionAlt,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <FadeIn>
          <div style={{ display: 'flex', gap: 72, flexWrap: 'wrap', alignItems: 'flex-start' }}>

            {/* Tools */}
            <div style={{ minWidth: 190 }}>
              <p style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.2em', marginBottom: 18 }}>TOOLS</p>
              {TOOLS.map(t => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 11 }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: ACCENT }} />
                  <span style={{ ...S.sans, fontSize: 15, opacity: .8 }}>{t}</span>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div style={{ flex: 1 }}>
              <p style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.2em', marginBottom: 18 }}>SKILLS</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                {SKILLS.map(s => (
                  <span
                    key={s}
                    className="skill-pill"
                    style={{
                      ...S.mono, fontSize: 11,
                      padding: '7px 16px', borderRadius: 100,
                      border: `1px solid ${border}`,
                      letterSpacing: '0.05em', cursor: 'default',
                      textTransform: 'uppercase',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Platforms */}
            <div style={{ minWidth: 150 }}>
              <p style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.2em', marginBottom: 18 }}>PLATFORMS</p>
              {PLATFORMS.map(p => (
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 11 }}>
                  <div style={{ width: 5, height: 5, borderRadius: '50%', background: ACCENT }} />
                  <span style={{ ...S.sans, fontSize: 15, opacity: .8 }}>{p}</span>
                </div>
              ))}
            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  )
}
