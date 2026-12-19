export const BRAND = {
  name: 'VerveSpec',
  tagline: 'Beyond the spec sheet.',
  subTagline: 'The future is expanding.',
  handle: '@vervespec',
  instagramUrl: 'https://instagram.com/vervespec',
  youtubeLabel: 'YouTube — Coming Soon',
  email: 'vervespec@gmail.com',
  logo: '/vervespec-logo.jpg',
}

export const MARQUEE_ITEMS = [
  'AI Tools Explained',
  'Tech UGC Studio',
  'Software Breakdowns',
  'Hardware Deep Dives',
  'Present Updates',
  'Future Roadmaps',
  'Brand Collaborations',
  'AI-Generated Storytelling',
]

export const PILLARS = [
  {
    id: 'ai',
    index: '01',
    title: 'Artificial Intelligence',
    short: 'AI',
    accent: '#5BCFC4',
    gradient: 'from-[#5BCFC4]/25 via-[#49A7DD]/10 to-transparent',
    borderHover: 'hover:border-[#5BCFC4]/45',
    badgeClass: 'bg-[#5BCFC4]/12 text-[#5BCFC4] border-[#5BCFC4]/25',
    description:
      'Hands-on breakdowns of emerging AI models, workflows, and creative tools — distilled into crisp, AI-produced visuals anyone can grasp.',
    highlights: ['Tool Explainers', 'Workflow Demos', 'AI-First Production'],
    span: 'md:col-span-7',
  },
  {
    id: 'hardware',
    index: '02',
    title: 'Hardware',
    short: 'HW',
    accent: '#FC6B5A',
    gradient: 'from-[#FC6B5A]/25 via-[#F77A5A]/10 to-transparent',
    borderHover: 'hover:border-[#FC6B5A]/45',
    badgeClass: 'bg-[#FC6B5A]/12 text-[#FC6B5A] border-[#FC6B5A]/25',
    description:
      'From silicon and edge-AI chips to creator gear and next-gen devices — translating raw specs into real-world capability.',
    highlights: ['Device Showcases', 'Next-Gen Silicon', 'Spec vs. Reality'],
    span: 'md:col-span-5',
  },
  {
    id: 'software',
    index: '03',
    title: 'Software',
    short: 'SW',
    accent: '#EBD290',
    gradient: 'from-[#EBD290]/25 via-[#F5A462]/10 to-transparent',
    borderHover: 'hover:border-[#EBD290]/45',
    badgeClass: 'bg-[#EBD290]/12 text-[#EBD290] border-[#EBD290]/25',
    description:
      'Modern SaaS platforms, developer utilities, and digital tools showcased clearly — what they solve, how they feel, and who benefits.',
    highlights: ['Product Launches', 'UI & Feature Tours', 'Stack Comparisons'],
    span: 'md:col-span-5',
  },
  {
    id: 'tech',
    index: '04',
    title: 'Tech Landscape',
    short: 'TC',
    accent: '#8F40E7',
    gradient: 'from-[#8F40E7]/25 via-[#49A7DD]/10 to-transparent',
    borderHover: 'hover:border-[#8F40E7]/45',
    badgeClass: 'bg-[#8F40E7]/12 text-[#B884FF] border-[#8F40E7]/30',
    description:
      'Connecting the dots across breakthroughs happening today and the roadmaps quietly shaping tomorrow’s digital world.',
    highlights: ['Current Shifts', 'Industry Signals', 'Future Forecasts'],
    span: 'md:col-span-7',
  },
]

export const FOCUS_LENSES = [
  {
    id: 'explain',
    label: '01 · Explain',
    eyebrow: 'TOOL CLARITY',
    title: 'Different AI tools, decoded without the jargon.',
    description:
      'Every week brings dozens of new launches. We use AI-driven visual storytelling to break down what a tool actually does, where it shines, and how creators and teams can put it to work immediately.',
    accent: '#5BCFC4',
    accentEnd: '#49A7DD',
    points: [
      { label: 'Input', value: 'Dense docs, release notes & specs' },
      { label: 'Process', value: 'AI-powered synthesis & visual scripting' },
      { label: 'Output', value: 'Fast, digestible Reels & explainers' },
    ],
    statLabel: 'Format Style',
    statValue: 'Short-form • Visual-first',
  },
  {
    id: 'present',
    label: '02 · Present',
    eyebrow: 'RIGHT NOW',
    title: 'Tracking what is happening across tech today.',
    description:
      'From flagship AI releases and software updates to breakthrough hardware announcements, VerveSpec captures the pulse of the moment — turning fast-moving news into clean, shareable signals.',
    accent: '#FC6B5A',
    accentEnd: '#EBD290',
    points: [
      { label: 'Coverage', value: 'AI launches, software drops & hardware news' },
      { label: 'Filter', value: 'Signal over hype — why it actually matters' },
      { label: 'Channel', value: 'Live on Instagram @vervespec' },
    ],
    statLabel: 'Editorial Pulse',
    statValue: 'Current • Real-time focus',
  },
  {
    id: 'future',
    label: '03 · Future',
    eyebrow: 'NEXT HORIZON',
    title: 'Mapping the roadmaps and where it all goes next.',
    description:
      'The future is expanding fast. We explore upcoming product plans, long-term AI trajectories, and early concepts in hardware and software — helping our audience stay ahead of the curve.',
    accent: '#8F40E7',
    accentEnd: '#5BCFC4',
    points: [
      { label: 'Lens', value: 'Product roadmaps & emerging paradigms' },
      { label: 'Topics', value: 'Agentic AI, spatial tools & next-gen chips' },
      { label: 'Expansion', value: 'Scaling into YouTube deep dives' },
    ],
    statLabel: 'Vision',
    statValue: 'Beyond the spec sheet',
  },
]

export const ROADMAP_PHASES = [
  {
    phase: 'PHASE 01',
    status: 'LIVE NOW',
    statusColor: '#5BCFC4',
    title: 'Instagram Launch & AI UGC Studio',
    description:
      'Building our foundation on Instagram (@vervespec) with AI-generated Reels explaining tools, software, tech trends, and hardware breakthroughs.',
    items: [
      'Launch core vertical Reel formats across all 4 pillars',
      'AI-powered production pipeline & visual identity',
      'Open doors for early brand & tool collaborations',
    ],
  },
  {
    phase: 'PHASE 02',
    status: 'EXPANDING',
    statusColor: '#EBD290',
    title: 'YouTube Expansion & Deeper Series',
    description:
      'Extending VerveSpec to YouTube with Shorts mirroring our Instagram catalog plus deeper, structured explainers on tools and future roadmaps.',
    items: [
      'YouTube Shorts + long-form AI & hardware explainers',
      'Side-by-side tool & workflow breakdown series',
      'Live Reels & video showcase grid integrated right here',
    ],
  },
  {
    phase: 'PHASE 03',
    status: 'NEXT HORIZON',
    statusColor: '#8F40E7',
    title: 'Multi-Platform Studio & Brand Hub',
    description:
      'Growing into a dedicated creative studio where AI, software, and hardware brands launch products through crisp, futuristic storytelling.',
    items: [
      'Dedicated product launch showcase campaigns',
      'Curated AI tool notes & future-watch briefings',
      'Scalable creator-brand collaboration portal',
    ],
  },
]

export const COLLAB_FORMATS = [
  {
    id: 'explainer',
    tag: 'POPULAR',
    title: 'AI Tool Explainer',
    accent: '#5BCFC4',
    description:
      'A sleek, AI-crafted vertical Reel walking viewers through what your tool does, its standout feature, and why it matters now.',
    deliverables: ['Custom AI-assisted script & visuals', '9:16 Instagram Reel delivery', 'Cross-post ready for future YouTube'],
  },
  {
    id: 'showcase',
    tag: 'LAUNCH READY',
    title: 'Product Launch Showcase',
    accent: '#FC6B5A',
    description:
      'High-impact visual showcase tailored for software releases, SaaS updates, and modern hardware announcements.',
    deliverables: ['Brand-aligned dark/prism motion aesthetics', 'Clear CTA & link-in-bio alignment', 'Clean usage rights option'],
  },
  {
    id: 'series',
    tag: 'PARTNERSHIP',
    title: 'Ongoing Content Series',
    accent: '#8F40E7',
    description:
      'Multi-part storytelling covering current updates, roadmap teasers, and educational deep dives as your product evolves.',
    deliverables: ['Recurring multi-Reel cadence', 'Present + Future narrative arc', 'Priority collaboration scheduling'],
  },
]
