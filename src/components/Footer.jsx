import { S } from '../data/tokens'

/**
 * Footer — minimal two-column copyright strip.
 */
export default function Footer({ border }) {
  return (
    <footer style={{
      padding: '26px 40px',
      borderTop: `1px solid ${border}`,
      display: 'flex', justifyContent: 'space-between',
      alignItems: 'center', flexWrap: 'wrap', gap: 10,
    }}>
      <p style={{ ...S.mono, fontSize: 11, opacity: .35, letterSpacing: '0.1em' }}>
        © {new Date().getFullYear()} VICTOR OGUNTOYINBO — ALL RIGHTS RESERVED
      </p>
      <p style={{ ...S.mono, fontSize: 11, opacity: .35, letterSpacing: '0.1em' }}>
        LAGOS, NIGERIA
      </p>
    </footer>
  )
}
