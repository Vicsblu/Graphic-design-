import { useEffect } from 'react'
import { ACCENT, S } from '../data/tokens'
import ProjectThumb from './ProjectThumb'

/**
 * ItemLightbox — full-screen modal showing a single project's image + details.
 * Supports keyboard navigation: ← → between projects, Escape to close.
 */
export default function ItemLightbox({ project, cat, dark, fg, border, onClose, onPrev, onNext }) {
  useEffect(() => {
    const fn = (e) => {
      if (e.key === 'Escape')      onClose()
      if (e.key === 'ArrowRight')  onNext()
      if (e.key === 'ArrowLeft')   onPrev()
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [onClose, onNext, onPrev])

  return (
    /* Backdrop — click outside closes */
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 300,
        background: 'rgba(0,0,0,0.95)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
      }}
    >
      {/* Panel — click inside does NOT close */}
      <div
        onClick={e => e.stopPropagation()}
        className="animate-item-in"
        style={{
          background: dark ? '#111' : '#fff',
          color: fg,
          maxWidth: 900, width: '100%',
          borderRadius: 16, overflow: 'hidden',
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          maxHeight: '90vh',
          boxShadow: '0 40px 120px rgba(0,0,0,.7)',
        }}
      >
        {/* ── Image ─────────────────────────────────────────────── */}
        <div style={{ overflow: 'hidden', minHeight: 360 }}>
          <ProjectThumb project={project} />
        </div>

        {/* ── Info panel ────────────────────────────────────────── */}
        <div style={{ padding: '36px 32px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
            <div>
              <p style={{ ...S.mono, fontSize: 10, color: ACCENT, letterSpacing: '0.18em', marginBottom: 7 }}>
                {cat.label.toUpperCase()}
              </p>
              <h3 style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              style={{ background: 'none', border: `1px solid ${border}`, color: fg, width: 34, height: 34, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}
            >
              ✕
            </button>
          </div>

          {/* Description */}
          <p style={{ ...S.sans, fontSize: 15, opacity: .75, lineHeight: 1.9, flex: 1, marginBottom: 28 }}>
            {project.desc}
          </p>

          {/* Tools */}
          <div style={{ borderTop: `1px solid ${border}`, paddingTop: 22, marginBottom: 28 }}>
            <p style={{ ...S.mono, fontSize: 10, color: ACCENT, letterSpacing: '0.14em', marginBottom: 10 }}>
              TOOLS USED
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {project.tools.split(',').map(t => (
                <span
                  key={t}
                  style={{ ...S.mono, fontSize: 11, padding: '5px 13px', borderRadius: 100, border: `1px solid ${border}` }}
                >
                  {t.trim()}
                </span>
              ))}
            </div>
          </div>

          {/* Prev / Next */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={onPrev}
              style={{ flex: 1, background: 'none', border: `1px solid ${border}`, color: fg, padding: '10px', borderRadius: 8, cursor: 'pointer', ...S.mono, fontSize: 11, letterSpacing: '0.06em', transition: 'border-color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = ACCENT)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = border)}
            >
              ← PREV
            </button>
            <button
              onClick={onNext}
              style={{ flex: 1, background: ACCENT, border: 'none', color: '#0A0A0A', padding: '10px', borderRadius: 8, cursor: 'pointer', ...S.mono, fontSize: 11, letterSpacing: '0.06em' }}
            >
              NEXT →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
