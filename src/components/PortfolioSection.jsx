import { useState } from 'react'
import { ACCENT, S } from '../data/tokens'
import { CATEGORY_META } from '../data/projects'
import FadeIn from './FadeIn'
import CategoryCover from './CategoryCover'

/**
 * PortfolioSection — 6 category cards in a responsive grid.
 * Clicking a card calls onOpenCategory to launch the gallery overlay.
 */
export default function PortfolioSection({ fg, border, cardBg, onOpenCategory }) {
  const [hoveredCat, setHoveredCat] = useState(null)

  return (
    <section id="work" style={{ padding: '120px 40px', maxWidth: 1400, margin: '0 auto' }}>

      {/* ── Section header ─────────────────────────────────────── */}
      <FadeIn>
        <p style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.2em', marginBottom: 12 }}>
          SELECTED WORK
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14, marginBottom: 14 }}>
          <h2 style={{ fontSize: 'clamp(32px,5vw,60px)', fontWeight: 700, lineHeight: 1, margin: 0 }}>
            Portfolio
          </h2>
          <p style={{ ...S.sans, fontSize: 14, opacity: .45, maxWidth: 360, lineHeight: 1.7, margin: 0 }}>
            Tap any category to open its full image gallery.
          </p>
        </div>
        {/* Gold rule */}
        <div style={{ height: 1, background: `linear-gradient(90deg, ${ACCENT}, transparent)`, marginBottom: 52 }} />
      </FadeIn>

      {/* ── Category grid ──────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 22 }}>
        {CATEGORY_META.map((cat, i) => {
          const hovered = hoveredCat === cat.id
          return (
            <FadeIn key={cat.id} delay={i * .07}>
              <div
                className="cat-card"
                onClick={() => onOpenCategory(cat)}
                onMouseEnter={() => setHoveredCat(cat.id)}
                onMouseLeave={() => setHoveredCat(null)}
                style={{
                  background: cardBg,
                  border: `1px solid ${hovered ? ACCENT : border}`,
                  borderRadius: 14, overflow: 'hidden', cursor: 'pointer',
                }}
              >
                {/* 3-panel image cover */}
                <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                  <CategoryCover cat={cat} />
                </div>

                {/* Card footer */}
                <div style={{ padding: '20px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ ...S.mono, fontSize: 9, color: ACCENT, letterSpacing: '0.14em', marginBottom: 5 }}>
                      CATEGORY
                    </p>
                    <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 4 }}>{cat.label}</h3>
                    <p style={{ ...S.sans, fontSize: 12, opacity: .45, lineHeight: 1.5 }}>
                      {cat.desc.slice(0, 52)}…
                    </p>
                  </div>
                  {/* Arrow button */}
                  <div style={{
                    width: 38, height: 38, borderRadius: '50%',
                    border: `1.5px solid ${hovered ? ACCENT : border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, marginLeft: 14, transition: 'all .3s',
                    background: hovered ? ACCENT : 'none',
                  }}>
                    <span style={{ color: hovered ? '#0A0A0A' : fg, fontSize: 15, lineHeight: 1 }}>→</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          )
        })}
      </div>
    </section>
  )
}
