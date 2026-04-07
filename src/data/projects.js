// ─────────────────────────────────────────────────────────────────────────────
//  HOW TO ADD YOUR REAL IMAGES
// ─────────────────────────────────────────────────────────────────────────────
//  1. Drop your image files into:  public/images/<category>/<filename>
//
//     Folder layout:
//       public/images/logos/apex-ventures.jpg
//       public/images/flyers/afrobeats-night.jpg
//       public/images/brand/grova-studio.jpg
//       public/images/birthday/golden-celebration.jpg
//       public/images/product/zuri-skincare.jpg
//       public/images/landing/saas-onboarding.jpg
//       … and so on for every project below
//
//  2. Each project already has an `image` path pre-filled — it just needs the
//     matching file to exist in public/images/.
//
//  3. That's it. Cards, galleries, and lightboxes all use the same path.
//
//  TIPS
//  • Filenames must be lowercase with hyphens (no spaces)
//  • Ideal size: 1200×900px landscape, 900×1200px portrait
//  • WebP format = smallest file size + best quality (use squoosh.app to convert)
//  • Missing files show a branded colour placeholder automatically
// ─────────────────────────────────────────────────────────────────────────────

export const CATEGORY_META = [
  { id: 'logos',    label: 'Logos',            icon: '◎', count: '12 Projects', desc: 'Wordmarks, monograms & brand marks built to scale across every medium.' },
  { id: 'flyers',   label: 'Flyers',           icon: '◈', count: '18 Projects', desc: 'High-impact print & digital flyers engineered for attention and action.' },
  { id: 'brand',    label: 'Brand Identity',   icon: '◉', count: '9 Projects',  desc: 'End-to-end identity systems — logo to guidelines to real-world mockups.' },
  { id: 'birthday', label: 'Birthday Posters', icon: '◍', count: '22 Projects', desc: 'Celebratory visuals combining portraiture, type and colour for lasting keepsakes.' },
  { id: 'product',  label: 'Product Design',   icon: '◌', count: '11 Projects', desc: 'Packaging and product mockups that win shelf space and shopper attention.' },
  { id: 'landing',  label: 'Landing Pages',    icon: '◐', count: '7 Projects',  desc: 'Conversion-led UI layouts — clean hierarchy, clear CTAs, premium polish.' },
]

export const PROJECTS = {
  logos: [
    {
      id: 101,
      title: 'Munch Burg',
      image: '/images/logos/apex-ventures.png',      // ← replace with your file
      tools: 'Illustrator, Photoshop',
      desc:  'Clean, scalable wordmark built for brand recognition across digital and print. The mark distils ambition into a single confident glyph.',
      placeholder: { bg: '#1A1A2E', accent: '#E8C547' },
    },
    {
      id: 102,
      title: 'Tastyplatter',
      image: '/images/logos/nola-bakes.jpg',          // ← replace with your file
      tools: 'CorelDRAW',
      desc:  'Warm artisanal badge logo communicating craft and trust for a Lagos-based bakery entering premium retail.',
      placeholder: { bg: '#3D1500', accent: '#F4A261' },
    },
    {
      id: 103,
      title: 'Tech Vault',
      image: '/images/logos/pinnacle-finance.jpg',    // ← replace with your file
      tools: 'Illustrator',
      desc:  'Bold geometric mark conveying stability and forward momentum for a fintech startup.',
      placeholder: { bg: '#0D1B2A', accent: '#00B4D8' },
    },
    {
      id: 104,
      title: 'Apparels by Debbie',
      image: '/images/logos/debbie.png',            // ← replace with your file
      tools: 'Illustrator, Photoshop',
      desc:  'Delicate botanical wordmark for a luxury florist — elegant, feminine, and timeless.',
      placeholder: { bg: '#1C0B19', accent: '#E040FB' },
    },
  ],

  flyers: [
    {
      id: 201,
      title: 'Jennys Cakes & More',
      image: '/images/flyers/afrobeats-night.jpg',    // ← replace with your file
      tools: 'Photoshop, Illustrator',
      desc:  'High-energy event flyer using bold chromatic contrast and kinetic typography to command attention in crowded social feeds.',
      placeholder: { bg: '#0D0D0D', accent: '#FF6B35' },
    },
    {
      id: 202,
      title: 'Funke Apparels',
      image: '/images/flyers/funke-apparels.jpg', // ← replace with your file
      tools: 'Photoshop',
      desc:  'Architectural flyer with disciplined white space and editorial type hierarchy — premium feel that mirrors the property value.',
      placeholder: { bg: '#1A1A2E', accent: '#E8C547' },
    },
    {
      id: 203,
      title: 'Church Conference',
      image: '/images/flyers/church-conference.jpg',  // ← replace with your file
      tools: 'Photoshop',
      desc:  'Impactful faith-event flyer balancing reverence and excitement — gold on deep navy with structured information hierarchy.',
      placeholder: { bg: '#0A0E2A', accent: '#E8C547' },
    },
    {
      id: 204,
      title: 'Icing Bakery',
      image: '/images/flyers/tech-summit.jpg',        // ← replace with your file
      tools: 'Photoshop, Illustrator',
      desc:  'Modern conference flyer with isometric grid elements, neon accents, and crystal-clear speaker lineup layout.',
      placeholder: { bg: '#050505', accent: '#00FF94' },
    },
  ],

  brand: [
    {
      id: 301,
      title: 'Vicsbags Packaging box',
      image: '/images/brand/vicsbagss.jpg',        // ← replace with your file
      tools: 'Illustrator, Photoshop',
      desc:  'Complete identity system: mark, palette, type scale, and real-world mockups ensuring consistency from business cards to billboards.',
      placeholder: { bg: '#141414', accent: '#E8C547' },
    },
    {
      id: 302,
      title: 'Tech Vault',
      image: '/images/brand/tech.jpg',        // ← replace with your file
      tools: 'Illustrator',
      desc:  'Luxury fashion brand identity with a bespoke serif wordmark, muted earth tones, and editorial application guidelines.',
      placeholder: { bg: '#2C1810', accent: '#D4A574' },
    },
    {
      id: 303,
      title: 'Vicsbags pack',
      image: '/images/brand/bag.jpg',   // ← replace with your file
      tools: 'Illustrator, Photoshop',
      desc:  'Earthy, sustainable brand identity for an organic food startup — hand-drawn mark meets clean Swiss typography.',
      placeholder: { bg: '#0B3D0B', accent: '#A8E063' },
    },
    {
      id: 304,
      title: 'Leadway Assurance',
      image: '/images/brand/Leadway.jpg',  // ← replace with your file
      tools: 'Illustrator',
      desc:  'Crisp, confident fintech brand system, cool-orange palette.',
      placeholder: { bg: '#0A1628', accent: '#4FC3F7' },
    },
  ],

  birthday: [
    {
      id: 401,
      title: 'Celebration',
      image: '/images/birthday/golden-celebration.jpg', // ← replace with your file
      tools: 'Photoshop',
      desc:  'Lush gold-toned birthday visual blending portrait photography with expressive typographic overlays for a VIP feel.',
      placeholder: { bg: '#1A0A00', accent: '#E8C547' },
    },
    {
      id: 402,
      title: 'Neon Vibes',
      image: '/images/birthday/neon-vibes.jpg',    // ← replace with your file
      tools: 'Photoshop',
      desc:  'Electric neon-on-dark celebration poster that captures energy, youth, and the milestone of a third decade.',
      placeholder: { bg: '#050020', accent: '#FF00FF' },
    },
    {
      id: 403,
      title: 'Royal',
      image: '/images/birthday/royal.jpg',         // ← replace with your file
      tools: 'Photoshop',
      desc:  'Regal, deeply luxurious birthday design with embossed-effect typography and rich jewel-tone palette.',
      placeholder: { bg: '#0D0020', accent: '#9C27B0' },
    },
    {
      id: 404,
      title: 'Sweet Sixteen',
      image: '/images/birthday/sweet-sixteen.jpg',      // ← replace with your file
      tools: 'Photoshop, Illustrator',
      desc:  'Playful, colourful sweet sixteen poster with confetti motifs, bubbly type, and joyful energy.',
      placeholder: { bg: '#1A0010', accent: '#FF69B4' },
    },
  ],

  product: [
    {
      id: 501,
      title: "Vicsbags Drawstring",
      image: '/images/product/vicsbags.jpg',      // ← replace with your file
      tools: 'Photoshop, Illustrator',
      desc:  'Packaging system and 3-D mockups for a bag making company, translating heritage into clean, shelf-ready visual equity.',
      placeholder: { bg: '#1C3A2A', accent: '#A8D8B9' },
    },
    {
      id: 502,
      title: 'Munch Burg Yoghurt',
      image: '/images/product/burgg.jpg',   // ← replace with your file
      tools: 'Illustrator, Photoshop',
      desc:  'Illustrated label design that tells the brand\'s origin story through texture and hand-lettering, elevating shelf presence.',
      placeholder: { bg: '#3A1500', accent: '#F4A261' },
    },
    {
      id: 503,
      title: 'Munch Burg granola pack',
      image: '/images/product/burg.jpg',       // ← replace with your file
      tools: 'Photoshop, Illustrator',
      desc:  'Ultra-luxury packaging with energetic FMCG snack packaging designed for impulse purchase — vibrant illustration meets structured layout.',
      placeholder: { bg: '#0A0A0A', accent: '#C0C0C0' },
    },
    {
      id: 504,
      title: 'Nutty Nectar Granola',
      image: '/images/product/nutty.jpg',   // ← replace with your file
      tools: 'Illustrator',
      desc:  'Bold, energetic FMCG snack packaging designed for impulse purchase — vibrant illustration meets structured layout.',
      placeholder: { bg: '#1A0800', accent: '#FF9F1C' },
    },
  ],

  landing: [
    {
      id: 601,
      title: 'Furniture Landing page',
      image: '/images/landing/furniture.jpg',    // ← replace with your file
      tools: 'Photoshop, Illustrator',
      desc:  'Conversion-focused UI layout with strong visual hierarchy, benefit-driven sections, and a minimal design system.',
      placeholder: { bg: '#0D1117', accent: '#7B2FBE' },
    },
    {
      id: 602,
      title: 'WUDO landing pag',
      image: '/images/landing/wudo.jpg', // ← replace with your file
      tools: 'Photoshop',
      desc:  'Scroll-driven main page with bold hero treatment, progressive disclosure, and frictionless CTA placement.',
      placeholder: { bg: '#0A0A0A', accent: '#E8C547' },
    },
    {
      id: 603,
      title: 'StopShop E-commerce',
      image: '/images/landing/stopshop.png',  // ← replace with your file
      tools: 'Photoshop, Illustrator',
      desc:  'High-converting product page layout with editorial photography grid, clean typography, and social-proof architecture.',
      placeholder: { bg: '#1A1A2E', accent: '#4FC3F7' },
    },
    {
      id: 604,
      title: 'Portfolio Landing',
      image: '/images/landing/portfolio.jpg',  // ← replace with your file
      tools: 'Photoshop',
      desc:  'Creative-agency style hero landing, full-bleed imagery, magnetic CTA, and scroll-trigger narrative flow.',
      placeholder: { bg: '#111111', accent: '#E8C547' },
    },
  ],
}

export const CASE_STUDIES = [
  {
    num: '01',
    title: 'Grova Studio — Brand Identity',
    tags: ['Identity', 'Strategy', 'Mockups'],
    challenge: "A new creative consultancy needed a brand that could compete in Lagos's saturated professional services market without looking generic.",
    approach: [
      'Deep competitor audit across three peer verticals',
      'Mood-board exploration in four distinct directions',
      'Logo-mark sketching — 20+ concepts before refinement',
    ],
    execution: [
      'Geometric monogram with optical-compensation corrections',
      'Restrained 4-colour palette with precise CMYK/RGB/HEX values',
      '60-page brand guidelines and 12 real-world mockup scenes',
    ],
    outcome: 'The client secured two enterprise retainers within 30 days of launch, citing the professional identity as a deciding factor.',
  },
  {
    num: '02',
    title: "JiJi's Glow — Product Design",
    tags: ['Packaging', 'Mockups', 'Print'],
    challenge: "An established skincare brand's packaging failed to communicate product quality; retail buyers were overlooking it on the shelf.",
    approach: [
      'Colour psychology workshop with the founder',
      'Competitive shelf audit at three Lagos supermarkets',
      'Component hierarchy mapping for each SKU',
    ],
    execution: [
      'Redesigned label architecture with botanical illustration system',
      'Applied finishing specs: foil stamp, emboss, soft-touch laminate',
      'Photorealistic 3-D renders for stakeholder sign-off',
    ],
    outcome: 'The rebrand drove a 40% uplift in retail enquiries in Q1. Two international distributors requested samples after seeing the packaging deck.',
  },
  {
    num: '03',
    title: 'Afrobeats Night — Flyer Campaign',
    tags: ['Event', 'Print', 'Digital'],
    challenge: 'An event promoter needed flyers that could stop thumbs mid-scroll in competitive Lagos nightlife social feeds.',
    approach: [
      'Defined visual language: chromatic, kinetic, unmistakably African',
      'Mapped information priority: artist > date > venue > CTA',
      'Tested three contrast ratios for Instagram dark-mode legibility',
    ],
    execution: [
      'Master layout in Photoshop with smart-object artist swap system',
      '5 size variants: Story, Square, A5, A4, Billboard',
    ],
    outcome: 'Event sold out 72 hours after flyer release. The promoter retained the campaign system for six subsequent events.',
  },
]

export const FREELANCE = [
  {
    platform: 'Fiverr',
    level: 'Rated Seller',
    desc: 'Served 30+ clients across the United States, United Kingdom, Canada, and Australia in brand identity, flyer design, and social media graphics. Maintained a 4.9-star average over 6 years of active delivery.',
  },
  {
    platform: 'Upwork',
    level: 'Verified Freelancer',
    desc: 'Delivered 15+ projects for North American and European clients including brand overhauls, packaging systems, and pitch-deck visuals. Specialised in long-form brand identity engagements.',
  },
]

export const INDUSTRIES = [
  'Fashion & Apparel', 'Food & Beverage', 'Real Estate', 'Entertainment',
  'Health & Wellness', 'Technology', 'Non-Profit', 'Hospitality',
  'E-commerce', 'Education', 'Finance', 'Events',
]

export const TOOLS    = ['Adobe Photoshop', 'Adobe Illustrator', 'CorelDRAW']
export const SKILLS   = ['Brand Identity', 'Logo Design', 'Typography', 'Color Theory', 'Layout Design', 'Visual Hierarchy', 'Packaging Design', 'Print Design', 'Social Media Graphics', 'Brand Guidelines', 'Mockup Presentation', 'Visual Storytelling']
export const PLATFORMS = ['Fiverr', 'Upwork', 'Behance']

export const CONTACT = {
  email:    'oguntoyinbo50@gmail.com',
  phone:    '+234-8159730671',
  whatsapp: '2348159730671',
  linkedin: 'Oguntoyinbo-victor',
  location: 'Lagos State, Nigeria',
}

export const STATS = [
  { value: '8+',   label: 'Years Experience' },
  { value: '100+', label: 'Projects Completed' },
  { value: '35+',  label: 'Global Clients' },
  { value: '4.9★', label: 'Freelance Rating' },
]
