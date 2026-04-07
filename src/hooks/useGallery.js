import { useState, useCallback } from 'react'
import { PROJECTS } from '../data/projects'

/**
 * useGallery — manages the category gallery overlay and the single-item
 * lightbox state, including keyboard-navigable prev/next.
 */
export function useGallery() {
  const [openCat,  setOpenCat]  = useState(null)
  const [openItem, setOpenItem] = useState(null)

  const catProjects = openCat ? PROJECTS[openCat.id] : []
  const itemIdx     = openItem ? catProjects.findIndex(p => p.id === openItem.id) : -1

  const openCategory = useCallback((cat) => {
    setOpenCat(cat)
    setOpenItem(null)
  }, [])

  const closeCategory = useCallback(() => {
    setOpenCat(null)
    setOpenItem(null)
  }, [])

  const openProject = useCallback((project) => {
    setOpenItem(project)
  }, [])

  const closeProject = useCallback(() => {
    setOpenItem(null)
  }, [])

  const goPrev = useCallback(() => {
    if (!catProjects.length) return
    const prev = itemIdx > 0 ? itemIdx - 1 : catProjects.length - 1
    setOpenItem(catProjects[prev])
  }, [itemIdx, catProjects])

  const goNext = useCallback(() => {
    if (!catProjects.length) return
    const next = itemIdx < catProjects.length - 1 ? itemIdx + 1 : 0
    setOpenItem(catProjects[next])
  }, [itemIdx, catProjects])

  return {
    openCat,
    openItem,
    openCategory,
    closeCategory,
    openProject,
    closeProject,
    goPrev,
    goNext,
  }
}
