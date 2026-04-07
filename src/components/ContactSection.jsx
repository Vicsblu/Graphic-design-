import { ACCENT, S } from '../data/tokens'
import { CONTACT } from '../data/projects'
import FadeIn from './FadeIn'

/**
 * ContactSection — centred CTA with email + WhatsApp buttons
 * and a row of contact detail links.
 */
export default function ContactSection({ fg, border, sectionAlt }) {
  const details = [
    { label: 'EMAIL',    val: CONTACT.email,    href: `mailto:${CONTACT.email}` },
    { label: 'PHONE',    val: CONTACT.phone,    href: `tel:${CONTACT.phone.replace(/-/g,'')}` },
    { label: 'LINKEDIN', val: CONTACT.linkedin, href: `https://linkedin.com/in/${CONTACT.linkedin}` },
    { label: 'LOCATION', val: CONTACT.location, href: null },
  ]

  return (
    <section id="contact" style={{ padding: '120px 40px', background: sectionAlt, borderTop: `1px solid ${border}` }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <FadeIn>
          <p style={{ ...S.mono, fontSize: 11, color: ACCENT, letterSpacing: '0.2em', marginBottom: 18 }}>
            GET IN TOUCH
          </p>
          <h2 style={{ fontSize: 'clamp(36px,7vw,86px)', fontWeight: 700, lineHeight: 1, marginBottom: 22 }}>
            Let's Work<br /><em style={{ color: ACCENT }}>Together</em>
          </h2>
          <p style={{ ...S.sans, fontSize: 17, opacity: .6, maxWidth: 520, margin: '0 auto 54px', lineHeight: 1.75 }}>
            Whether you need a full brand identity, a single-killer flyer, or a packaging refresh —
            I'm ready to turn your vision into a visual reality.
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginBottom: 52 }}>
            <a
              href={`mailto:${CONTACT.email}`}
              style={{ ...S.sans, display: 'flex', alignItems: 'center', gap: 9, background: ACCENT, color: '#0A0A0A', padding: '15px 34px', borderRadius: 100, textDecoration: 'none', fontWeight: 700, fontSize: 15, transition: 'transform .2s' }}
              onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              ✉ Email Me
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              style={{ ...S.sans, display: 'flex', alignItems: 'center', gap: 9, background: 'none', color: fg, padding: '15px 34px', borderRadius: 100, textDecoration: 'none', fontWeight: 600, fontSize: 15, border: `1.5px solid ${border}`, transition: 'border-color .2s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = ACCENT)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = border)}
            >
              💬 WhatsApp
            </a>
          </div>

          {/* Contact details row */}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 36 }}>
            {details.map(({ label, val, href }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <p style={{ ...S.mono, fontSize: 9, color: ACCENT, letterSpacing: '0.18em', marginBottom: 5 }}>
                  {label}
                </p>
                {href
                  ? <a href={href} target="_blank" rel="noreferrer" style={{ ...S.sans, fontSize: 14, opacity: .65, color: fg, textDecoration: 'none' }}>{val}</a>
                  : <p style={{ ...S.sans, fontSize: 14, opacity: .65, margin: 0 }}>{val}</p>
                }
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
