import { useState } from 'react'
import { theme } from '../data/tokens'

/**
 * useTheme — manages dark/light mode state and returns
 * derived colour values ready to use in components.
 */
export function useTheme(defaultDark = true) {
  const [dark, setDark] = useState(defaultDark)
  const toggle = () => setDark(d => !d)
  return { dark, toggle, ...theme(dark) }
}
