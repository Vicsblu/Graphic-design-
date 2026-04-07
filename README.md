# Victor Oguntoyinbo — Graphic Design Portfolio

A premium, agency-level graphic design portfolio built with **React + Vite + Tailwind CSS**.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# → http://localhost:5173
```

---

## Project Structure

```
victor-portfolio/
├── public/
│   ├── favicon.svg
│   └── images/              ← Drop your project images here
│       ├── logos/
│       ├── flyers/
│       ├── brand/
│       ├── birthday/
│       ├── product/
│       └── landing/
├── src/
│   ├── data/
│   │   ├── tokens.js        ← Design tokens (colours, fonts, theme)
│   │   └── projects.js      ← ALL portfolio data — edit this file
│   ├── hooks/
│   │   ├── useTheme.js      ← Dark/light mode state
│   │   ├── useScrolled.js   ← Scroll detection for sticky nav
│   │   ├── useFadeIn.js     ← IntersectionObserver scroll reveal
│   │   └── useGallery.js    ← Gallery + lightbox open/close/nav state
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── PortfolioSection.jsx   ← 6 category cards
│   │   ├── CategoryCover.jsx      ← 3-panel image preview per card
│   │   ├── GalleryOverlay.jsx     ← Full-screen masonry gallery
│   │   ├── ItemLightbox.jsx       ← Single project detail modal
│   │   ├── CaseStudiesSection.jsx
│   │   ├── FreelanceSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── Footer.jsx
│   │   ├── FadeIn.jsx             ← Scroll-reveal wrapper
│   │   └── ProjectThumb.jsx       ← Image with placeholder fallback
│   ├── App.jsx              ← Root — wires all sections together
│   ├── main.jsx             ← Vite entry point
│   └── index.css            ← Tailwind + global styles + keyframes
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── .gitignore
```

---

## Adding Your Real Images

1. Drop image files into `public/images/<category>/`

   ```
   public/images/logos/apex-ventures.jpg
   public/images/flyers/afrobeats-night.jpg
   public/images/brand/grova-studio.jpg
   public/images/birthday/golden-celebration.jpg
   public/images/product/zuri-skincare.jpg
   public/images/landing/saas-onboarding.jpg
   ```

2. The filenames are already pre-filled in `src/data/projects.js` — just make sure your files match.

3. If an image is missing, the card shows a branded colour placeholder automatically.

**Image tips:**
- Format: WebP (best) or JPG
- Size: 1200×900px landscape · 900×1200px portrait
- Keep filenames lowercase with hyphens (no spaces)
- Convert to WebP free at [squoosh.app](https://squoosh.app)

---

## Customising Content

All text, project data, contact info, and category labels live in **one file**:

```
src/data/projects.js
```

To update contact details, edit `src/data/projects.js` → `CONTACT` object.  
To change accent colour or fonts, edit `src/data/tokens.js`.

---

## Build for Production

```bash
npm run build
# Output → dist/
```

---

## Deploy to Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Vercel auto-detects Vite. Your site will be live at `https://victor-portfolio.vercel.app`.

**Custom domain:** Vercel Dashboard → Settings → Domains.

---

## Deploy to GitHub Pages

```bash
npm install -D gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Add to vite.config.js:
base: '/victor-portfolio/'

npm run deploy
```

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI components |
| Vite 5 | Dev server + build |
| Tailwind CSS 3 | Utility CSS + keyframes |
| CSS Columns | Masonry gallery layout |
| IntersectionObserver | Scroll-triggered animations |
| Google Fonts | Cormorant Garamond · DM Mono · Outfit |
