import { useState, useEffect } from 'react'

/**
 * useScrolled — returns true once the page has scrolled past `threshold` px.
 * Used to trigger the sticky nav background blur.
 */
export function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [threshold])

  return scrolled
}
