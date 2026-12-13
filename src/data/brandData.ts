export interface BrandPartner {
  id: string;
  name: string;
  descriptor: string;
}

export interface WhyPillar {
  number: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  startingPrice: string;
  timeline: string;
  ctaLabel: string;
  surface: 'white' | 'blush';
  accentInitial: string;
  imageSrc: string;
  imageAlt: string;
  imageFocalClass?: string;
}

export interface PortfolioWork {
  id: string;
  title: string;
  client: string;
  category: 'Brand Identity' | 'Fashion & Lifestyle' | 'Product & Studio' | 'Digital Content';
  year: string;
  summary: string;
  deliverables: string[];
  palette: string[];
  outcome: string;
  hasPrimaryPhoto?: boolean;
  aspectLabel: string;
  imageSrc: string;
  imageAlt: string;
  imageFocalClass?: string;
}

export interface ReelShowcaseItem {
  id: string;
  number: string;
  title: string;
  duration: string;
  format: string;
  description: string;
  hook: string;
  shotList: string[];
  pacingNote: string;
  hasPrimaryPhoto?: boolean;
}

export interface CollaborationCategory {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  idealFor: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  business: string;
  outcome: string;
  rating: number;
}

// Unique hyperrealistic photography assets (each mapped strictly 1:1 to a single placement)
export const PHOTO_ASSETS = {
  heroPortrait: '/assets/aistudio/Regenerate_full_complete_image_8ed966f7_2K_0cb79879.png',
  aboutPortrait: '/assets/aistudio/c7bba41cdd0404b943ce28fdfcb050ee_25f2e564.jpg',
  servicesStudio: '/assets/aistudio/a59f3eb09ac8ae18302cac90ffa1b3ae_76d8bd3c.jpg',
  serviceStrategy: '/src/assets/images/service_brand_strategy_1797191803143.jpg',
  serviceReels: '/src/assets/images/service_reels_cinema_1797191803949.jpg',
  serviceComplete: '/src/assets/images/service_complete_brand_1797191802093.jpg',
  portfolioDesk: '/src/assets/images/portfolio_editorial_desk_1796996582156.jpg',
  portfolioMuseIdentity: '/src/assets/images/portfolio_muse_identity_1797191801818.jpg',
  portfolioMonroeStudio: '/src/assets/images/portfolio_monroe_studio_1797191801373.jpg',
  portfolioFoundersJournal: '/src/assets/images/portfolio_founders_journal_1797191801878.jpg',
  reelsMotion: '/src/assets/images/reels_lifestyle_motion_1796996581407.jpg',
  collabCampaign: '/src/assets/images/collab_product_campaign_1796996582683.jpg',
} as const;

export const BRAND_PARTNERS: BrandPartner[] = [
  { id: 'atelier-studio', name: 'ATELIER STUDIO', descriptor: 'Parisian Knitwear' },
  { id: 'muse-beauty', name: 'MUSE BEAUTY', descriptor: 'Botanical Skincare' },
  { id: 'the-social-edit', name: 'THE SOCIAL EDIT', descriptor: 'Creative Collective' },
  { id: 'monroe-house', name: 'MONROE HOUSE', descriptor: 'Tailored Essentials' },
  { id: 'studio-bloom', name: 'STUDIO BLOOM', descriptor: 'Floral Objects' },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    number: '01',
    title: 'CREATIVE DIRECTION',
    description:
      'Building distinctive visual identities that communicate personality and recognition across every digital touchpoint.',
  },
  {
    number: '02',
    title: 'STRATEGIC THINKING',
    description:
      'Combining editorial-grade content with purposeful brand positioning so every post advances your business goals.',
  },
  {
    number: '03',
    title: 'PERSONAL APPROACH',
    description:
      'Creating customised creative systems shaped around your voice, schedule, and long-term ambitions.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'personal-brand-strategy',
    number: '01',
    title: 'PERSONAL BRAND STRATEGY',
    subtitle: 'Positioning & Editorial Architecture',
    description:
      'Define what sets your voice apart. We articulate your signature aesthetic, brand narrative, and audience growth framework before a single frame is shot.',
    deliverables: [
      'Brand positioning & voice dossier',
      'Visual identity & mood direction',
      'Core content pillars & cadence',
      'Audience conversion roadmap',
    ],
    startingPrice: 'From $2,400',
    timeline: '3-week intensive',
    ctaLabel: 'Inquire About Strategy',
    surface: 'white',
    accentInitial: 'P',
    imageSrc: PHOTO_ASSETS.serviceStrategy,
    imageAlt: 'Curated personal brand strategy moodboard with blush silk and linen swatches, cotton brand guidelines, brass pen, and dried botanicals on travertine',
  },
  {
    id: 'blog-content-creation',
    number: '02',
    title: 'BLOG & CONTENT CREATION',
    subtitle: 'Editorial Photography & Storytelling',
    description:
      'Cohesive lifestyle photography, refined written storytelling, and curated visual grids crafted to elevate how your audience experiences your brand daily.',
    deliverables: [
      'Art-directed lifestyle photoshoot',
      'Editorial copywriting & essays',
      'Monthly visual grid curation',
      'Custom colour & tone presets',
    ],
    startingPrice: 'From $1,800',
    timeline: 'Monthly or per campaign',
    ctaLabel: 'Book Content Creation',
    surface: 'blush',
    accentInitial: 'B',
    imageSrc: PHOTO_ASSETS.servicesStudio,
    imageAlt: 'Behind-the-scenes studio photography production with overhead beauty dish, softbox lighting, white seamless backdrop, and posing subject',
    imageFocalClass: 'object-[50%_22%]',
  },
  {
    id: 'reels-short-form-video',
    number: '03',
    title: 'REELS & SHORT-FORM VIDEO',
    subtitle: 'Instagram Reels & YouTube Shorts',
    description:
      'High-retention vertical cinema rooted in atmosphere and clarity. From concept scripting and shot lists to rhythmic editing and bespoke sound pacing.',
    deliverables: [
      'Creative hooks & visual scripts',
      'On-location or studio filming',
      'Editorial pacing & colour grade',
      'Cover frames & caption hooks',
    ],
    startingPrice: 'From $1,500',
    timeline: '4–8 films per sprint',
    ctaLabel: 'Commission Video Series',
    surface: 'blush',
    accentInitial: 'R',
    imageSrc: PHOTO_ASSETS.serviceReels,
    imageAlt: 'Minimalist Parisian short-form video studio setup with compact cinema camera on gimbal, warm studio key light, script notebook, and blush roses',
  },
  {
    id: 'complete-brand-experience',
    number: '04',
    title: 'COMPLETE BRAND EXPERIENCE',
    subtitle: 'End-to-End Flagship Retainer',
    description:
      'A holistic partnership uniting strategy, photography, short-form cinema, and launch creative direction for founders stepping into their flagship era.',
    deliverables: [
      'Full brand strategy & lookbook',
      'Quarterly editorial production',
      'Ongoing Reels & launch assets',
      'Priority creative direction access',
    ],
    startingPrice: 'From $4,200',
    timeline: '8-week flagship build',
    ctaLabel: 'Start Full Transformation',
    surface: 'white',
    accentInitial: 'C',
    imageSrc: PHOTO_ASSETS.serviceComplete,
    imageAlt: 'Linen-bound luxury brand book tied with blush silk ribbon alongside gold jewellery tray, frosted glass flacon, espresso, and garden roses',
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'maison-linen-monograph',
    title: 'Autumn Linen & Travertine Monograph',
    client: 'Atelier Studio',
    category: 'Fashion & Lifestyle',
    year: '2026',
    summary:
      'A tactile print-meets-digital lookbook and workspace story celebrating quiet luxury fabrics, analog film texture, and intentional morning rituals.',
    deliverables: ['Creative Direction', 'Editorial Flatlay Photography', 'Campaign Lookbook'],
    palette: ['#FCE9E8', '#D5C8BD', '#B8A69B', '#493B35'],
    outcome: '+148% organic lookbook saves during launch fortnight',
    hasPrimaryPhoto: true,
    aspectLabel: 'Editorial Feature · 01',
    imageSrc: PHOTO_ASSETS.portfolioDesk,
    imageAlt: 'Luxury editorial flatlay with linen lookbook magazine, vintage camera, ceramic espresso cup, and blush silk ribbon on travertine stone',
  },
  {
    id: 'muse-botanical-identity',
    title: 'Lumière Botanical Brand Architecture',
    client: 'Muse Beauty',
    category: 'Brand Identity',
    year: '2026',
    summary:
      'Visual repositioning for an independent botanical skincare house—shifting from clinical white minimalism to warm mineral stone, silk drapery, and sunlit intimacy.',
    deliverables: ['Brand Strategy', 'Art Direction', 'Launch Messaging System'],
    palette: ['#FFFDFC', '#F3D2D2', '#B8A69B', '#302722'],
    outcome: '3.2× lift in direct-to-consumer launch waitlists',
    aspectLabel: 'Identity Case · 02',
    imageSrc: PHOTO_ASSETS.portfolioMuseIdentity,
    imageAlt: 'Botanical skincare brand identity flatlay featuring frosted serum dropper and matte ceramic jar on travertine beside blush silk and cream rose',
  },
  {
    id: 'monroe-tailoring-campaign',
    title: 'Silk & Structure Studio Series',
    client: 'Monroe House',
    category: 'Product & Studio',
    year: '2025',
    summary:
      'Architectural studio portrait direction pairing neutral wool tailoring with luminous blush silk accents to define Monroe House’s autumn-winter visual signature.',
    deliverables: ['Set Styling', 'Lighting Direction', 'Social Campaign Suite'],
    palette: ['#D5C8BD', '#D9B5B3', '#7B695E', '#302722'],
    outcome: 'Featured across 4 international style publications',
    aspectLabel: 'Studio Direction · 03',
    imageSrc: PHOTO_ASSETS.portfolioMonroeStudio,
    imageAlt: 'High-fashion studio portrait of woman in tailored warm taupe blazer, ivory silk trousers, and blush ribbon seated on limestone block',
    imageFocalClass: 'object-[50%_18%]',
  },
  {
    id: 'social-edit-founders-journal',
    title: 'The Founders Visual Journal',
    client: 'The Social Edit',
    category: 'Digital Content',
    year: '2026',
    summary:
      'A 12-part editorial storytelling framework and vertical video narrative empowering female founders to speak with warmth, authority, and polish on camera.',
    deliverables: ['Content Architecture', 'Reels Storyboards', 'Founder Coaching'],
    palette: ['#FCE9E8', '#F3D2D2', '#493B35', '#262322'],
    outcome: '2.4M organic views across debut 8-week series',
    aspectLabel: 'Digital Series · 04',
    imageSrc: PHOTO_ASSETS.portfolioFoundersJournal,
    imageAlt: 'Chic female founder in cream cashmere knit writing in an editorial journal at a sunlit Parisian travertine cafe table beside camera and cappuccino',
    imageFocalClass: 'object-[50%_18%]',
  },
];

export const REEL_MODULES: ReelShowcaseItem[] = [
  {
    id: 'lifestyle-reels',
    number: '01',
    title: 'LIFESTYLE REELS',
    duration: '18–25 sec',
    format: '9:16 Vertical · Natural Light',
    description:
      'Atmospheric day-in-the-life and founder narrative sequences filmed on location to build genuine familiarity and effortless aspiration.',
    hook: 'First 1.5s tactile movement + crisp editorial voiceover thesis',
    shotList: [
      '01. Wide colonnade stride in motion (24fps soft golden light)',
      '02. Over-shoulder detail of linen notebook & morning espresso',
      '03. Direct eye-line frame with concise founder insight',
    ],
    pacingNote: 'Unhurried 1.8s–2.4s cuts scored to warm acoustic piano ambience',
    hasPrimaryPhoto: true,
  },
  {
    id: 'creative-brand-videos',
    number: '02',
    title: 'CREATIVE BRAND VIDEOS',
    duration: '30–45 sec',
    format: '9:16 Vertical · Studio + Location',
    description:
      'Signature brand manifesto films introducing a founder’s point of view, atelier craft, or seasonal collection launch with magazine polish.',
    hook: 'Visual contrast opening contrasting raw studio prep with finished portrait',
    shotList: [
      '01. Studio light test & silk scarf adjustment close-up',
      '02. Quick match-cut between moodboard sketches and final frame',
      '03. Minimalist typographic end-card with brand signature',
    ],
    pacingNote: 'Rhythmic three-act arc engineered for high completion & saves',
  },
  {
    id: 'product-storytelling',
    number: '03',
    title: 'PRODUCT STORYTELLING',
    duration: '15–22 sec',
    format: '9:16 Vertical · Macro & Tabletop',
    description:
      'Sensory beauty, fragrance, and object vignettes emphasizing glass reflections, stone textures, and ritualistic application.',
    hook: 'Macro shadow sweep revealing product silhouette against travertine',
    shotList: [
      '01. Frosted dropper catching morning window flare',
      '02. Blush silk drape unfolding beneath glass flacon',
      '03. Human-hand application moment for warmth & scale',
    ],
    pacingNote: 'ASMR ambient foley layered beneath restrained editorial captions',
  },
];

export const COLLABORATION_CATEGORIES: CollaborationCategory[] = [
  {
    id: 'brand-campaigns',
    title: 'Brand Campaigns',
    tagline: 'Seasonal Launches & Visual Direction',
    description:
      'Full-concept campaign creation for fashion, beauty, and lifestyle houses seeking elevated editorial imagery and coherent multi-channel storytelling.',
    deliverables: [
      'Campaign creative concept & shot deck',
      'High-resolution still photography suite',
      'Coordinated vertical Reels deliverables',
    ],
    idealFor: 'Seasonal product drops, capsule collections & luxury brand launches',
  },
  {
    id: 'creative-partnerships',
    title: 'Creative Partnerships',
    tagline: 'Long-Term Ambassadorial Storytelling',
    description:
      'Ongoing multi-month collaborations woven authentically into Alina’s editorial universe—building sustained awareness and trust over time.',
    deliverables: [
      'Quarterly storytelling & event integration',
      'Co-curated editorial essays & lookbooks',
      'Exclusive usage & whitelisting options',
    ],
    idealFor: 'Heritage houses, boutique hotels & design-led beauty brands',
  },
  {
    id: 'sponsored-content',
    title: 'Sponsored Content',
    tagline: 'Bespoke Digital Features',
    description:
      'Thoughtfully art-directed Instagram, TikTok, and editorial features tailored to feel native, aspirational, and genuinely persuasive.',
    deliverables: [
      '1× Dedicated Editorial Reel or Carousel',
      'Story sequence with direct link integration',
      'Performance & audience sentiment recap',
    ],
    idealFor: 'Curated launches, showroom openings & hero SKU spotlights',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'camille-laurent',
    quote:
      'Before working with Alina, our brand looked scattered across platforms. Within six weeks of launching our new visual direction, enquiries from luxury stockists doubled and our audience immediately recognised our aesthetic.',
    clientName: 'Camille Laurent',
    role: 'Founder & Creative Lead',
    business: 'Atelier Studio Paris',
    outcome: '2× wholesale & stockist enquiries in 6 weeks',
    rating: 5,
  },
  {
    id: 'claire-vanderbilt',
    quote:
      'Alina has an extraordinary eye for restraint and feminine elegance. She translated my fragmented ideas into a cohesive personal brand strategy and shot content that felt effortlessly authentic to who I am.',
    clientName: 'Claire Vanderbilt',
    role: 'Principal Interior Stylist',
    business: 'Maison Vanderbilt',
    outcome: 'Booked out Q3–Q4 private client retainers',
    rating: 5,
  },
  {
    id: 'elena-hart',
    quote:
      'Our skincare launch with Alina delivered our highest-converting campaign of the year. Her product storytelling balanced warmth with editorial authority—our customers felt the texture through the screen.',
    clientName: 'Elena Hart',
    role: 'Co-Founder',
    business: 'Muse Beauty Co.',
    outcome: '+165% launch-week campaign revenue',
    rating: 5,
  },
];

export const STUDIO_CONTACT = {
  email: 'studio@alinamoreau.com',
  location: 'Paris & London · Available Worldwide',
  responseNote: 'Typically responds within 24–48 business hours.',
  socials: [
    { label: 'Instagram', handle: '@alinamoreau', href: 'https://instagram.com' },
    { label: 'Pinterest', handle: '@alinamoreaustudio', href: 'https://pinterest.com' },
    { label: 'TikTok', handle: '@alinamoreau', href: 'https://tiktok.com' },
  ],
};
