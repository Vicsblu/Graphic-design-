import { useState } from 'react'
import { S } from '../data/tokens'

/**
 * ProjectThumb — renders the project's real image.
 * Falls back to a branded colour placeholder if the image path is
 * not set or the file fails to load (e.g. while you're adding images).
 */
export default function ProjectThumb({ project }) {
  const [errored, setErrored] = useState(false)
  const { bg, accent } = project.placeholder

  if (!project.image || errored) {
    return (
      <div style={{
        width: '100%', height: '100%',
        background: `linear-gradient(135deg, ${bg} 0%, ${bg}cc 100%)`,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 12, position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative shapes */}
        <div style={{ width: 80, height: 80, borderRadius: '50%', border: `2px solid ${accent}`, opacity: .25, position: 'absolute', top: '20%', right: '15%' }} />
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: accent, opacity: .15, position: 'absolute', bottom: '25%', left: '12%' }} />
        {/* Labels */}
        <p style={{ ...S.mono, fontSize: 10, color: accent, opacity: .6, letterSpacing: '0.15em', zIndex: 1 }}>
          {project.title.toUpperCase()}
        </p>
        <p style={{ ...S.sans, fontSize: 12, color: accent, opacity: .35, zIndex: 1 }}>
          Add image →
        </p>
      </div>
    )
  }

  return (
    <img
      src={project.image}
      alt={project.title}
      onError={() => setErrored(true)}
      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
    />
  )
}
