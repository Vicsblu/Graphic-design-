import { S } from './data/tokens'
import { useTheme }   from './hooks/useTheme'
import { useGallery } from './hooks/useGallery'

import Navbar            from './components/Navbar'
import HeroSection       from './components/HeroSection'
import AboutSection      from './components/AboutSection'
import SkillsSection     from './components/SkillsSection'
import PortfolioSection  from './components/PortfolioSection'
import GalleryOverlay    from './components/GalleryOverlay'
import ItemLightbox      from './components/ItemLightbox'
import CaseStudiesSection from './components/CaseStudiesSection'
import FreelanceSection  from './components/FreelanceSection'
import ContactSection    from './components/ContactSection'
import Footer            from './components/Footer'

/**
 * App — root component.
 * Owns the two cross-cutting concerns (theme + gallery state) and
 * passes derived values down to each section component.
 */
export default function App() {
  // ── Theme ────────────────────────────────────────────────────
  const { dark, toggle, fg, border, cardBg, sectionAlt } = useTheme(true)

  // ── Gallery / lightbox state ─────────────────────────────────
  const {
    openCat, openItem,
    openCategory, closeCategory,
    openProject,  closeProject,
    goPrev, goNext,
  } = useGallery()

  // ── Shared theme props passed to every section ───────────────
  const t = { dark, fg, border, cardBg, sectionAlt }

  return (
    <div style={S.page(dark)}>
      <Navbar
        dark={dark}
        onToggleDark={toggle}
        fg={fg}
        border={border}
      />

      <HeroSection fg={fg} border={border} />

      <AboutSection {...t} />

      <SkillsSection border={border} sectionAlt={sectionAlt} />

      <PortfolioSection
        {...t}
        onOpenCategory={openCategory}
      />

      <CaseStudiesSection {...t} />

      <FreelanceSection border={border} cardBg={cardBg} />

      <ContactSection fg={fg} border={border} sectionAlt={sectionAlt} />

      <Footer border={border} />

      {/* ── Gallery overlay (category) ──────────────────────── */}
      {openCat && !openItem && (
        <GalleryOverlay
          cat={openCat}
          dark={dark} fg={fg} border={border} cardBg={cardBg}
          onClose={closeCategory}
          onOpenItem={openProject}
        />
      )}

      {/* ── Item lightbox (single project) ─────────────────── */}
      {openItem && (
        <ItemLightbox
          project={openItem}
          cat={openCat}
          dark={dark} fg={fg} border={border}
          onClose={closeProject}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </div>
  )
}
