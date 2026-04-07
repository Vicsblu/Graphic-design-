import { useState } from 'react'
import { PROJECTS } from '../data/projects'

/**
 * CoverPanel — one of three side-by-side panels inside CategoryCover.
 * Shows the project's real image, or a solid colour fallback.
 */
function CoverPanel({ project, flex }) {
  const [errored, setErrored] = useState(false)
  const { bg, accent } = project.placeholder

  if (!project.image || errored) {
    return (
      <div style={{ flex, height: '100%', background: bg, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: accent, opacity: .2 }} />
      </div>
    )
  }

  return (
    <div style={{ flex, height: '100%', overflow: 'hidden' }}>
      <img
        src={project.image}
        alt={project.title}
        onError={() => setErrored(true)}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    </div>
  )
}

/**
 * CategoryCover — three real project images shown side-by-side
 * as a preview on the portfolio category card.
 * The middle panel is slightly wider for visual rhythm.
 */
export default function CategoryCover({ cat }) {
  const projects = PROJECTS[cat.id].slice(0, 3)

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', gap: 3, overflow: 'hidden' }}>
      {projects.map((p, i) => (
        <CoverPanel key={p.id} project={p} flex={i === 1 ? 1.2 : 1} />
      ))}
    </div>
  )
}
