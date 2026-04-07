import { ACCENT, S } from '../data/tokens'
import { CASE_STUDIES } from '../data/projects'
import FadeIn from './FadeIn'

/**
 * CaseStudiesSection — three editorial deep-dive case studies,
 * each split into Challenge / Approach / Execution / Outcome columns.
 */
export default function CaseStudiesSection({ dark, border, sectionAlt }) {
  return (
    <section id="case-studies" style={{ padding: '120px 40px', background: sectionAlt }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <FadeIn>
          <p style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.2em', marginBottom: 12 }}>
            DEEP DIVES
          </p>
          <h2 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 700, lineHeight: 1.1, marginBottom: 72 }}>
            Case Studies
          </h2>
        </FadeIn>

        {CASE_STUDIES.map((cs, idx) => (
          <FadeIn key={cs.num} delay={idx * 0.05}>
            <div style={{
              display: 'grid', gridTemplateColumns: '90px 1fr 1fr', gap: 44,
              alignItems: 'start', paddingBottom: 68, marginBottom: 68,
              borderBottom: `1px solid ${border}`,
            }}>
              {/* Large number */}
              <p style={{ fontSize: 'clamp(44px,5.5vw,68px)', fontWeight: 700, color: ACCENT, opacity: .2, lineHeight: 1 }}>
                {cs.num}
              </p>

              {/* Left column */}
              <div>
                <div style={{ display: 'flex', gap: 7, marginBottom: 16, flexWrap: 'wrap' }}>
                  {cs.tags.map(t => (
                    <span key={t} style={{ ...S.mono, fontSize: 10, padding: '4px 11px', borderRadius: 100, border: `1px solid ${border}` }}>{t}</span>
                  ))}
                </div>
                <h3 style={{ fontSize: 'clamp(17px,2.3vw,24px)', fontWeight: 700, marginBottom: 18, lineHeight: 1.2 }}>
                  {cs.title}
                </h3>
                <p style={{ ...S.mono, fontSize: 9, color: ACCENT, letterSpacing: '0.14em', marginBottom: 7 }}>THE CHALLENGE</p>
                <p style={{ ...S.sans, fontSize: 14, opacity: .7, lineHeight: 1.9, marginBottom: 22 }}>{cs.challenge}</p>
                <p style={{ ...S.mono, fontSize: 9, color: ACCENT, letterSpacing: '0.14em', marginBottom: 7 }}>APPROACH</p>
                <ul style={{ ...S.sans, fontSize: 13, opacity: .7, lineHeight: 2, paddingLeft: 17 }}>
                  {cs.approach.map(a => <li key={a}>{a}</li>)}
                </ul>
              </div>

              {/* Right column */}
              <div>
                <p style={{ ...S.mono, fontSize: 9, color: ACCENT, letterSpacing: '0.14em', marginBottom: 7 }}>EXECUTION</p>
                <ul style={{ ...S.sans, fontSize: 13, opacity: .7, lineHeight: 2, paddingLeft: 17, marginBottom: 26 }}>
                  {cs.execution.map(e => <li key={e}>{e}</li>)}
                </ul>
                <p style={{ ...S.mono, fontSize: 9, color: ACCENT, letterSpacing: '0.14em', marginBottom: 7 }}>OUTCOME</p>
                <p style={{
                  ...S.sans, fontSize: 14, opacity: .75, lineHeight: 1.8,
                  padding: '16px 20px',
                  borderLeft: `3px solid ${ACCENT}`,
                  background: dark ? 'rgba(232,197,71,0.05)' : 'rgba(232,197,71,0.08)',
                  borderRadius: '0 8px 8px 0',
                }}>
                  {cs.outcome}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
