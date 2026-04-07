import { useEffect } from 'react'
import { ACCENT, S } from '../data/tokens'
import { PROJECTS } from '../data/projects'
import ProjectThumb from './ProjectThumb'

/**
 * GalleryOverlay — full-screen overlay showing all projects in a category
 * as a CSS columns masonry grid. Clicking a project card opens the ItemLightbox.
 *
 * Keyboard: Escape → close
 */
export default function GalleryOverlay({ cat, dark, fg, border, cardBg, onClose, onOpenItem }) {
  const projects = PROJECTS[cat.id]

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  // Escape key
  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose])

  return (
    <div
      className="animate-overlay"
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: dark ? 'rgba(6,6,6,0.97)' : 'rgba(238,235,227,0.97)',
        backdropFilter: 'blur(18px)',
        display: 'flex', flexDirection: 'column',
        color: fg,
      }}
    >
      {/* ── Top bar ─────────────────────────────────────────────── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '18px 40px', borderBottom: `1px solid ${border}`, flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <button
            onClick={onClose}
            style={{ background: 'none', border: `1px solid ${border}`, color: fg, padding: '7px 18px', borderRadius: 100, cursor: 'pointer', ...S.mono, fontSize: 11, letterSpacing: '0.1em', transition: 'border-color .2s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = ACCENT)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = border)}
          >
            ← BACK
          </button>
          <span style={{ width: 1, height: 20, background: border, display: 'block' }} />
          <span style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.14em' }}>PORTFOLIO</span>
          <span style={{ ...S.mono, fontSize: 11, opacity: .4 }}>/ {cat.label.toUpperCase()}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ ...S.mono, fontSize: 11, opacity: .4 }}>{projects.length} WORKS</span>
          <button
            onClick={onClose}
            style={{ background: 'none', border: `1px solid ${border}`, color: fg, width: 34, height: 34, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, transition: 'border-color .2s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = ACCENT)}
            onMouseLeave={e => (e.currentTarget.style.borderColor = border)}
          >
            ✕
          </button>
        </div>
      </div>

      {/* ── Title ───────────────────────────────────────────────── */}
      <div style={{ padding: '28px 40px 0', flexShrink: 0 }}>
        <h2 style={{ fontSize: 'clamp(28px,4.5vw,52px)', fontWeight: 700, lineHeight: 1, marginBottom: 6 }}>
          {cat.label} <em style={{ color: ACCENT }}>Gallery</em>
        </h2>
        <p style={{ ...S.sans, fontSize: 13, opacity: .45 }}>{cat.desc}</p>
      </div>

      {/* ── Masonry grid ────────────────────────────────────────── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '28px 40px 60px' }}>
        <div style={{ columns: '4 260px', columnGap: 16 }}>
          {projects.map((p, i) => (
            <div
              key={p.id}
              className="gallery-card"
              onClick={() => onOpenItem(p)}
              style={{
                breakInside: 'avoid', marginBottom: 16,
                borderRadius: 12, overflow: 'hidden',
                cursor: 'pointer',
                border: `1px solid ${border}`,
                background: cardBg,
                animation: `cardPop .5s ease ${i * .08}s both`,
              }}
              onMouseEnter={e => {
                e.currentTarget.querySelector('.gallery-overlay').style.opacity = 1
              }}
              onMouseLeave={e => {
                e.currentTarget.querySelector('.gallery-overlay').style.opacity = 0
              }}
            >
              {/* Thumbnail — alternate portrait/landscape for masonry rhythm */}
              <div style={{ aspectRatio: i % 3 === 1 ? '3/4' : '4/3', overflow: 'hidden', position: 'relative' }}>
                <ProjectThumb project={p} />
                <div
                  className="gallery-overlay"
                  style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,.82) 0%, rgba(0,0,0,.1) 55%, transparent 100%)',
                    opacity: 0, transition: 'opacity .28s',
                    display: 'flex', alignItems: 'flex-end', padding: 16,
                  }}
                >
                  <span style={{ ...S.mono, fontSize: 11, color: '#fff', letterSpacing: '0.12em' }}>
                    VIEW DETAILS →
                  </span>
                </div>
              </div>

              {/* Info strip */}
              <div style={{ padding: '14px 16px 16px' }}>
                <p style={{ ...S.mono, fontSize: 9, color: ACCENT, letterSpacing: '0.14em', marginBottom: 5 }}>
                  {cat.label.toUpperCase()}
                </p>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{p.title}</h3>
                <p style={{ ...S.sans, fontSize: 11, opacity: .45 }}>{p.tools}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
