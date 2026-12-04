export type PageRoute = 'home' | 'services' | 'work' | 'about';

export const BRAND_LINKS = {
  instagram: 'https://www.instagram.com/rayspoolservice/',
  threads: 'https://www.threads.com/@rayspoolservice',
  handle: '@rayspoolservice',
  location: 'San Antonio, Texas',
  instagramStats: {
    posts: '460',
    followers: '1,936',
    following: '2,738',
  },
  threadsStats: {
    followers: '138',
    threads: '146',
  },
};

export const LOCAL_BRAND_ASSETS = {
  originalLogo: '/assets/images/ray-pools/Original-Logo/ray-pools-original-logo.jpg',
  ownerThreadsPortrait: '/assets/images/ray-pools/Owner-Team/ray-pools-owner-threads.jpg',
};

export const EDITORIAL_MEDIA = {
  heroPool: '/src/assets/images/hero_san_antonio_pool_1796379616601.jpg',
  skimmingWork: '/src/assets/images/pool_cleaning_skimming_1796379616906.jpg',
  equipmentPad: '/src/assets/images/pool_equipment_pad_1796379618269.jpg',
  waterClarity: '/src/assets/images/pool_water_clarity_1796379617936.jpg',
  surfaceTile: '/src/assets/images/pool_surface_tile_1796379618345.jpg',
  outdoorTerrace: '/src/assets/images/outdoor_living_terrace_1796379620906.jpg',
};

export interface ServiceAreaFocus {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imageLabel: string;
}

export const POOL_SERVICES_LIST: ServiceAreaFocus[] = [
  {
    id: 'cleaning',
    index: '01',
    title: 'Pool Cleaning & Surface Care',
    subtitle: 'Visible clarity from deck coping to deep end',
    description:
      'Thorough physical cleaning designed to keep residential San Antonio swimming pools clear, inviting, and ready for daily use—removing leaves, dust, and seasonal Hill Country debris before it settles.',
    highlights: [
      'Fine-mesh skimming across the water surface',
      'Wall, step, and bench brushing along plaster and tile',
      'Debris vacuuming and skimmer basket clearing',
    ],
    image: EDITORIAL_MEDIA.skimmingWork,
    imageAlt: 'Pool technician skimming leaves from bright turquoise residential pool water in Texas sunlight',
    imageLabel: 'Editorial Pool Care Study · Surface Skimming & Water Clarity',
  },
  {
    id: 'maintenance',
    index: '02',
    title: 'Routine Pool Maintenance',
    subtitle: 'Consistent residential stewardship across San Antonio',
    description:
      'Steady, attentive upkeep focused on preserving bright, balanced water and clean swimming pool surroundings throughout changing Texas temperatures and outdoor living seasons.',
    highlights: [
      'Routine visual water clarity and surface checks',
      'Poolside environment and waterline cleanliness',
      'Direct coordination via @rayspoolservice for residential schedules',
    ],
    image: EDITORIAL_MEDIA.waterClarity,
    imageAlt: 'Residential backyard swimming pool with crystal-clear aqua water and limestone patio in San Antonio',
    imageLabel: 'Editorial Pool Care Study · Residential Pool Environment',
  },
  {
    id: 'water-care',
    index: '03',
    title: 'Water Quality & Visual Clarity',
    subtitle: 'Bright, balanced water you can see to the bottom step',
    description:
      'Clear water is the signature of an exceptional pool. Ray Pools focuses on keeping swimming pool water crisp, comfortable, and reflective under bright South Texas sun.',
    highlights: [
      'Attention to water sparkle, circulation, and clarity',
      'Monitoring water appearance and surface cleanliness',
      'Prompt consultation when water turns cloudy or dull',
    ],
    image: EDITORIAL_MEDIA.surfaceTile,
    imageAlt: 'Close-up of clean blue glass waterline tile and turquoise pool steps in natural sunlight',
    imageLabel: 'Editorial Pool Care Study · Waterline Tile & Plaster Detail',
  },
  {
    id: 'equipment',
    index: '04',
    title: 'Equipment Pad & Circulation Upkeep',
    subtitle: 'Keeping filtration and circulation tidy and dependable',
    description:
      'Behind every calm, clear pool is a clean circulation system. Careful attention to the pool pad helps spot leaks, pressure changes, or filtration wear early.',
    highlights: [
      'Visual inspection of pump baskets, valves, and pressure gauges',
      'Clean, organized equipment pad attention',
      'Direct project enquiries for specific equipment needs',
    ],
    image: EDITORIAL_MEDIA.equipmentPad,
    imageAlt: 'Clean residential pool equipment pad with pump, filter vessel, and PVC piping against limestone wall',
    imageLabel: 'Editorial Pool Care Study · Pool Circulation & Equipment Pad',
  },
];

export interface ShowcaseItem {
  id: string;
  category: 'environments' | 'cleaning' | 'equipment' | 'surfaces';
  title: string;
  context: string;
  caption: string;
  image: string;
  alt: string;
  layout: 'wide' | 'tall' | 'split';
}

export const PORTFOLIO_SHOWCASE: ShowcaseItem[] = [
  {
    id: 'hill-country-horizon',
    category: 'environments',
    title: 'San Antonio Daylight Clarity',
    context: 'Editorial Pool Environment · Inspiration',
    caption:
      'Bright aqua water framed by honed Texas limestone and travertine decking, illustrating the visual standard behind everyday pool care.',
    image: EDITORIAL_MEDIA.heroPool,
    alt: 'Sunlit residential swimming pool overlooking green Texas hills with travertine terrace',
    layout: 'wide',
  },
  {
    id: 'surface-skimming',
    category: 'cleaning',
    title: 'Precision Surface Skimming',
    context: 'Pool Maintenance Craft · Editorial Reference',
    caption:
      'Steady manual skimming removes wind-blown oak leaves and pollen so natural light refracts cleanly across the pool floor.',
    image: EDITORIAL_MEDIA.skimmingWork,
    alt: 'Pool specialist using telescopic skimmer net in sunlit clear pool water',
    layout: 'split',
  },
  {
    id: 'waterline-craft',
    category: 'surfaces',
    title: 'Waterline Tile & Step Finish',
    context: 'Surface Presentation · Editorial Reference',
    caption:
      'Crisp glass mosaic tile and clean submerged steps free of scale buildup reveal true water color under morning light.',
    image: EDITORIAL_MEDIA.surfaceTile,
    alt: 'Blue mosaic pool waterline tile and clean white-blue submerged steps',
    layout: 'tall',
  },
  {
    id: 'equipment-order',
    category: 'equipment',
    title: 'Organized Equipment Pad',
    context: 'Circulation & Filtration · Editorial Reference',
    caption:
      'Neatly routed plumbing, accessible shutoff valves, and clear gauge visibility support consistent pool water turnover.',
    image: EDITORIAL_MEDIA.equipmentPad,
    alt: 'Organized residential swimming pool equipment pad beside stone wall',
    layout: 'split',
  },
  {
    id: 'step-transparency',
    category: 'environments',
    title: 'Submerged Step Transparency',
    context: 'Water Balance Standard · Editorial Reference',
    caption:
      'Balanced, well-filtered water lets architectural steps and shallow sun shelves read effortlessly from across the patio.',
    image: EDITORIAL_MEDIA.waterClarity,
    alt: 'Backyard pool showing clear submerged steps and outdoor lounge patio',
    layout: 'wide',
  },
  {
    id: 'evening-terrace',
    category: 'environments',
    title: 'Late-Afternoon Outdoor Living',
    context: 'San Antonio Backyard Living · Editorial Reference',
    caption:
      'When water stays clean and balanced all week, the entire outdoor terrace remains effortlessly ready for evening gatherings.',
    image: EDITORIAL_MEDIA.outdoorTerrace,
    alt: 'Warm late-afternoon San Antonio residential pool terrace with glowing turquoise water',
    layout: 'wide',
  },
];
