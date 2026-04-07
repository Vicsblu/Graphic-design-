import { useFadeIn } from '../hooks/useFadeIn'

/**
 * FadeIn — wraps any content in a scroll-triggered fade + slide-up reveal.
 * @param {number} delay  - animation delay in seconds
 * @param {object} style  - additional inline styles on the wrapper div
 */
export default function FadeIn({ children, delay = 0, style = {} }) {
  const { ref, visible } = useFadeIn()

  return (
    <div
      ref={ref}
      style={{
        opacity:    visible ? 1 : 0,
        transform:  visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity .7s ease ${delay}s, transform .7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
