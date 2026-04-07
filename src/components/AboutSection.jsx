import { ACCENT, S } from '../data/tokens'
import FadeIn from './FadeIn'

const PHILOSOPHY = [
  { icon: '◎', title: 'Simplicity First',    desc: 'Complexity stripped back until only what matters remains.' },
  { icon: '◈', title: 'Brand Consistency',   desc: 'Every touchpoint reinforcing the same clear message.' },
  { icon: '◉', title: 'Clarity of Purpose',  desc: 'Design that communicates before it decorates.' },
  { icon: '◍', title: 'Emotional Resonance', desc: 'Visual work that moves people to act.' },
]

/**
 * AboutSection — two-column layout: narrative copy on the left,
 * 4 philosophy cards on the right.
 */
export default function AboutSection({ fg, border, cardBg }) {
  return (
    <section id="about" style={{ padding: '120px 40px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>

        {/* ── Left: narrative ──────────────────────────────────── */}
        <FadeIn>
          <p style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.2em', marginBottom: 18 }}>
            ABOUT ME
          </p>
          <h2 style={{ fontSize: 'clamp(36px,5vw,62px)', fontWeight: 700, lineHeight: 1.1, marginBottom: 30 }}>
            Where Craft Meets<br /><em style={{ color: ACCENT }}>Strategy</em>
          </h2>

          <div style={{ ...S.sans, fontSize: 16, opacity: .75, lineHeight: 1.9 }}>
            <p style={{ marginBottom: 18 }}>
              My journey into graphic design didn't begin in a classroom — it began in curiosity.
              From hand-drawing logos as a teenager in Lagos to building full brand identities for
              clients across three continents, every project has deepened my conviction that{' '}
              <strong style={{ color: fg, opacity: 1 }}>
                great design is never decoration — it is communication
              </strong>.
            </p>
            <p style={{ marginBottom: 18 }}>
              Over eight years I have worked across brand identity, print, packaging, and digital —
              for startups finding their voice, SMEs scaling into new markets, and global brands
              refining their visual equity. My work on Fiverr and Upwork has connected me with
              clients across North America, Europe, and Asia.
            </p>
            <p>
              I believe the best design outcomes emerge from rigorous process: research before
              concept, concept before execution, and relentless refinement before delivery.
            </p>
          </div>
        </FadeIn>

        {/* ── Right: philosophy cards ──────────────────────────── */}
        <FadeIn delay={0.2}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {PHILOSOPHY.map(({ icon, title, desc }) => (
              <div
                key={title}
                style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 12, padding: '22px 18px', transition: 'border-color .2s' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = ACCENT)}
                onMouseLeave={e => (e.currentTarget.style.borderColor = border)}
              >
                <p style={{ fontSize: 22, marginBottom: 10 }}>{icon}</p>
                <p style={{ fontWeight: 700, marginBottom: 7, fontSize: 14 }}>{title}</p>
                <p style={{ ...S.sans, fontSize: 13, opacity: .6, lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
