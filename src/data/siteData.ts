export const BUSINESS = {
  name: 'Hermosa Pressure Washing LLC',
  shortName: 'Hermosa',
  fullShortName: 'Hermosa Pressure Washing',
  owner: 'Stephen Hermosillo',
  ownerRole: 'Owner-Operator',
  established: '2020',
  mission:
    'Here at Hermosa pressure washing we strive to make our community clean and beautiful!',
  promoLine: 'Call or text us today to have your project complete by tonight!',
  phoneDisplay: '239-895-7980',
  phoneHref: 'tel:+12398957980',
  smsHref: 'sms:+12398957980',
  email: 'hermosapw20@gmail.com',
  emailHref: 'mailto:hermosapw20@gmail.com',
  websiteUrl: 'https://www.hermosapw.com/home',
  websiteDisplay: 'hermosapw.com',
  cityZip: 'Fort Myers, FL 33909',
  serviceArea: 'Lee County, FL',
  followers: '508 Facebook followers',
  communities: [
    {name: 'Fort Myers', note: 'Home base · ZIP 33909'},
    {name: 'Cape Coral', note: 'Residential & commercial'},
    {name: 'North Fort Myers', note: 'Driveways & lanais'},
    {name: 'Lehigh Acres', note: 'Roofs, gutters & concrete'},
    {name: 'Estero', note: 'Pavers & pool decks'},
    {name: 'Bonita Springs', note: 'Full exterior washing'},
    {name: 'Sanibel', note: 'Coastal homes & glass'},
  ],
};

export const ALL_SERVICE_TAGS = [
  'Driveways',
  'Patios',
  'Decks',
  'Sidewalks',
  'Roofs',
  'Gutters',
  'Commercial Buildings',
  'Storefronts',
  'Windows',
] as const;

export interface ServiceShowcaseCard {
  id: string;
  title: string;
  subtitle: string;
  methodTag: string;
  preselectService: string;
  image: string;
  alt: string;
}

export const SERVICE_CARDS: ServiceShowcaseCard[] = [
  {
    id: 'roofs-gutters',
    title: 'Roofs and gutters',
    subtitle: 'Low-pressure soft wash · Tile & shingle',
    methodTag: 'Soft wash',
    preselectService: 'Roofs',
    image: '/src/assets/images/gallery_roof_gutters_1798731287325.jpg',
    alt: 'Clean terracotta barrel tile roof and crisp white gutters under a sunny blue Florida sky',
  },
  {
    id: 'driveways-sidewalks',
    title: 'Driveways and sidewalks',
    subtitle: 'Rotary surface clean · Concrete & pavers',
    methodTag: 'Surface clean',
    preselectService: 'Driveways',
    image: '/src/assets/images/split_driveway_wash_1798731286963.jpg',
    alt: 'Concrete driveway mid-cleaning with dark algae removed by a rotary surface cleaner',
  },
  {
    id: 'patios-decks',
    title: 'Patios and decks',
    subtitle: 'Material-safe wash · Stone, lanai & wood',
    methodTag: 'Gentle pass',
    preselectService: 'Decks',
    image: '/src/assets/images/gallery_wood_deck_1798731288458.jpg',
    alt: 'Restored golden cedar wood deck steps with bright white porch railing',
  },
  {
    id: 'commercial-windows',
    title: 'Storefronts and windows',
    subtitle: 'Commercial buildings · Plazas & glass',
    methodTag: 'Commercial',
    preselectService: 'Storefronts',
    image: '/src/assets/images/gallery_storefront_commercial_1798731288162.jpg',
    alt: 'Spotless coastal retail storefront with clean glass windows and freshly washed sidewalk',
  },
];

export const HERO_HIGHLIGHTS = [
  {
    label: 'Owner-operated',
    detail: 'Stephen Hermosillo on every project',
  },
  {
    label: 'Established 2020',
    detail: 'Based in Fort Myers, FL 33909',
  },
  {
    label: 'Licensed & insured',
    detail: 'Residential & commercial service',
  },
  {
    label: 'Same-day options',
    detail: 'Call or text 239-895-7980',
  },
];

export const VISIT_STEPS = [
  {
    number: '01',
    title: 'Call, text, or request a quote',
    description: 'Reach Stephen directly with your surfaces and location in Lee County.',
  },
  {
    number: '02',
    title: 'Walk and prep',
    description: 'We look over each material and rinse surrounding plants and entryways.',
  },
  {
    number: '03',
    title: 'Surface-matched wash',
    description: 'Rotary cleaning for concrete; gentle soft washing for roofs, decks, and siding.',
  },
  {
    number: '04',
    title: 'Final rinse and check',
    description: 'Clean glass, even drying, and a thorough look over every finished area.',
  },
];

export type GalleryCategory = 'all' | 'driveways' | 'patios' | 'roofs' | 'commercial';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  surface: string;
  description: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'split-driveway',
    title: 'Concrete Driveway Before & After Pass',
    category: 'driveways',
    categoryLabel: 'Driveways & Sidewalks',
    surface: 'Concrete driveway',
    description:
      'Side-by-side result mid-pass with a rotary surface cleaner stripping away years of dark Florida algae and tire grime.',
    image: '/src/assets/images/split_driveway_wash_1798731286963.jpg',
    alt: 'Concrete driveway half weathered with dark algae and half bright clean concrete',
  },
  {
    id: 'paver-coastal-home',
    title: 'Full Exterior & Paver Driveway',
    category: 'driveways',
    categoryLabel: 'Driveways & Sidewalks',
    surface: 'Interlocking pavers & stucco',
    description:
      'Sunlit coastal home with interlocking paver driveway, sidewalk apron, and stucco facade restored cleanly.',
    image: '/src/assets/images/hero_coastal_home_1798731287063.jpg',
    alt: 'Bright Southwest Florida home with freshly pressure-washed interlocking paver driveway',
  },
  {
    id: 'travertine-pool-patio',
    title: 'Travertine Pool Deck & Lanai Patio',
    category: 'patios',
    categoryLabel: 'Patios & Decks',
    surface: 'Travertine stone pavers',
    description:
      'Algae and mildew cleared evenly across travertine coping and poolside seating areas while protecting landscaping.',
    image: '/src/assets/images/gallery_patio_deck_1798731286950.jpg',
    alt: 'Spotless sunlit travertine stone pool deck beside clear blue pool water',
  },
  {
    id: 'barrel-tile-roof',
    title: 'Barrel Tile Roof & Gutter Brightening',
    category: 'roofs',
    categoryLabel: 'Roofs & Gutters',
    surface: 'Terracotta tile & gutters',
    description:
      'Low-pressure soft wash cleared dark streaks across the roof while leaving white seamless gutters crisp and bright.',
    image: '/src/assets/images/gallery_roof_gutters_1798731287325.jpg',
    alt: 'Clean terracotta barrel tile roof and white aluminum gutters against blue sky',
  },
  {
    id: 'retail-storefront',
    title: 'Commercial Storefront & Windows',
    category: 'commercial',
    categoryLabel: 'Commercial',
    surface: 'Storefront glass & sidewalk',
    description:
      'Welcoming commercial frontage covering wide pedestrian sidewalks, facade trim, and streak-free exterior display glass.',
    image: '/src/assets/images/gallery_storefront_commercial_1798731288162.jpg',
    alt: 'Spotless coastal retail storefront with sparkling glass windows and clean sidewalk',
  },
  {
    id: 'cedar-wood-deck',
    title: 'Cedar Wood Deck & Stair Renewal',
    category: 'patios',
    categoryLabel: 'Patios & Decks',
    surface: 'Natural cedar & painted rail',
    description:
      'Calibrated gentle washing lifted gray weathering from wood treads and brightened white railings without splintering grain.',
    image: '/src/assets/images/gallery_wood_deck_1798731288458.jpg',
    alt: 'Freshly cleaned natural cedar wood deck stairs and bright white railing',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Will pressure washing damage my roof, stucco, or wood deck?',
    answer:
      'No. High pressure is reserved for durable concrete driveways and sidewalks. Roofs, gutters, stucco, patios, and wood decks are washed with surface-appropriate low pressure or soft-wash techniques.',
  },
  {
    question: 'How fast can I get on the schedule?',
    answer:
      'Call or text 239-895-7980 to check same-day availability—many local Lee County projects can be completed the same day you reach out.',
  },
  {
    question: 'Do you handle both residential homes and commercial properties?',
    answer:
      'Yes. We clean driveways, patios, decks, sidewalks, roofs, and gutters for homeowners as well as commercial buildings, storefronts, and exterior windows.',
  },
  {
    question: 'Do you offer military or police discounts?',
    answer:
      'Yes. Hermosa Pressure Washing LLC offers special discounts for military personnel, police officers, and service members. Mention it when you call, text, or submit your quote form.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We are based in Fort Myers, FL 33909 and serve communities throughout Lee County, including Cape Coral, North Fort Myers, Lehigh Acres, Estero, Bonita Springs, and Sanibel.',
  },
];
