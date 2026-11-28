export type HeroShowcaseTabId = 'gym' | 'cafe' | 'gaming' | 'shop';

export const HERO_AUTO_SLIDE_INTERVAL_MS = 1900;

export const HERO_SHOWCASE_EASE = [0.22, 1, 0.36, 1] as const;

export const HERO_SHOWCASE_STAGGER_DELAYS = {
  tabs: 0.14,
  browser: 0.32,
  liveBadge: 0.5,
  mobile: 0.68,
  enquiryBadge: 0.86,
} as const;

export const HERO_TAB_REPLAY_DELAYS = {
  browser: 0,
  mobile: 0.18,
  enquiryBadge: 0.36,
} as const;

export const HERO_AMBIENT_FLOAT_CONFIG = {
  liveBadge: { amplitudePx: 6, durationSec: 4.1, startDelaySec: 0.96 },
  mobile: { amplitudePx: 6, durationSec: 4.7, startDelaySec: 1.14 },
  enquiryBadge: { amplitudePx: 6, durationSec: 4.4, startDelaySec: 1.32 },
} as const;

export const HERO_SHOWCASE_ORDER: readonly HeroShowcaseTabId[] = [
  'gym',
  'cafe',
  'gaming',
  'shop',
];

export interface HeroShowcasePreset {
  id: HeroShowcaseTabId;
  tabLabel: string;
  brandName: string;
  domain: string;
  location: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  timings: string;
  priceTag: string;
  accentHex: string;
  secondaryHex: string;
  accentTextHex: string;
  ctaGradient: string;
  tabActiveGradient: string;
  tabActiveTextHex: string;
  stageGradient: string;
  ambientGlowPrimary: string;
  ambientGlowSecondary: string;
  borderTintClass: string;
  mobileSurfaceGradient: string;
  navItems: [string, string, string];
  highlights: [
    { label: string; value: string },
    { label: string; value: string },
    { label: string; value: string },
  ];
  enquiryStat: string;
}

export const HERO_SHOWCASE_PRESETS: HeroShowcasePreset[] = [
  {
    id: 'gym',
    tabLabel: 'Gym & Fitness',
    brandName: 'FitZone Club',
    domain: 'fitzone.bharathweb.in',
    location: 'Indiranagar, Bengaluru',
    headline: 'Stronger, Healthier Every Day',
    subline: 'Certified strength coaches, Olympic racks & flexible monthly plans.',
    ctaLabel: 'Join Now',
    timings: '5:00 AM – 10:00 PM',
    priceTag: '₹1,499 / mo',
    accentHex: '#FB7185',
    secondaryHex: '#FB923C',
    accentTextHex: '#FFFFFF',
    ctaGradient: 'linear-gradient(135deg, #F43F5E 0%, #FB923C 100%)',
    tabActiveGradient: 'linear-gradient(135deg, #F43F5E 0%, #F97316 100%)',
    tabActiveTextHex: '#FFFFFF',
    stageGradient: 'from-[#5B0F26] via-[#2B0C1B] to-[#100912]',
    ambientGlowPrimary: 'rgba(244, 63, 94, 0.36)',
    ambientGlowSecondary: 'rgba(251, 146, 60, 0.28)',
    borderTintClass: 'border-rose-400/35',
    mobileSurfaceGradient: 'from-[#520D22] via-[#230B18] to-[#0E0912]',
    navItems: ['Programs', 'Timings', 'Contact'],
    highlights: [
      { label: 'Morning Batch', value: '5:30 AM Slots' },
      { label: 'Personal Coach', value: '1-on-1 Form' },
      { label: 'Trial Pass', value: 'Free Walk-in' },
    ],
    enquiryStat: '+14 New WhatsApp Enquiries Today',
  },
  {
    id: 'cafe',
    tabLabel: 'Café & Bistro',
    brandName: 'Chai & Crust',
    domain: 'chaicrust.bharathweb.in',
    location: 'C-Scheme, Jaipur',
    headline: 'Fresh Roasts & Warm Bakes',
    subline: 'Single-estate espresso, sourdough toasts & zero-commission table QR.',
    ctaLabel: 'View Menu',
    timings: '8:30 AM – 11:00 PM',
    priceTag: 'Coffee ₹160+',
    accentHex: '#FBBF24',
    secondaryHex: '#EA580C',
    accentTextHex: '#1F1104',
    ctaGradient: 'linear-gradient(135deg, #FDE047 0%, #F59E0B 55%, #EA580C 100%)',
    tabActiveGradient: 'linear-gradient(135deg, #FDE047 0%, #F59E0B 100%)',
    tabActiveTextHex: '#180D03',
    stageGradient: 'from-[#54280A] via-[#2D1508] to-[#120B07]',
    ambientGlowPrimary: 'rgba(245, 158, 11, 0.38)',
    ambientGlowSecondary: 'rgba(234, 88, 12, 0.28)',
    borderTintClass: 'border-amber-400/35',
    mobileSurfaceGradient: 'from-[#4A2209] via-[#261207] to-[#110A06]',
    navItems: ['Menu QR', 'Bakes', 'Reserve'],
    highlights: [
      { label: 'Table QR', value: 'Instant Menu' },
      { label: 'Morning Bake', value: 'Fresh 8 AM' },
      { label: 'Party Tables', value: 'Fast Booking' },
    ],
    enquiryStat: '+19 Table Bookings on WhatsApp Today',
  },
  {
    id: 'gaming',
    tabLabel: 'Gaming Zone',
    brandName: 'PixelArena',
    domain: 'pixelarena.bharathweb.in',
    location: 'Kothrud, Pune',
    headline: 'Play & Compete at Zero Lag',
    subline: '240Hz RTX 4070 PC stations, private PS5 pods & weekend college LANs.',
    ctaLabel: 'Book Slot',
    timings: '10:00 AM – 1:00 AM',
    priceTag: '₹90 / hour',
    accentHex: '#22D3EE',
    secondaryHex: '#A855F7',
    accentTextHex: '#FFFFFF',
    ctaGradient: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 52%, #06B6D4 100%)',
    tabActiveGradient: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
    tabActiveTextHex: '#FFFFFF',
    stageGradient: 'from-[#35116B] via-[#1A124A] to-[#090D24]',
    ambientGlowPrimary: 'rgba(139, 92, 246, 0.42)',
    ambientGlowSecondary: 'rgba(6, 182, 212, 0.32)',
    borderTintClass: 'border-violet-400/40',
    mobileSurfaceGradient: 'from-[#301060] via-[#171042] to-[#090C1E]',
    navItems: ['PC Rigs', 'PS5 Pods', 'Leagues'],
    highlights: [
      { label: 'RTX 4070', value: '240Hz Rigs' },
      { label: 'PS5 Lounge', value: '4K Booths' },
      { label: 'Squad Night', value: '5v5 Ready' },
    ],
    enquiryStat: '+16 Squad Slots Booked on WhatsApp',
  },
  {
    id: 'shop',
    tabLabel: 'Local Shop',
    brandName: 'Vastra Studio',
    domain: 'vastra.bharathweb.in',
    location: 'Athwa Lines, Surat',
    headline: 'Handcrafted Styles Direct Online',
    subline: 'Showcase your festive catalogue, prices & take direct UPI orders.',
    ctaLabel: 'Explore Shop',
    timings: '10:30 AM – 8:30 PM',
    priceTag: 'Direct UPI',
    accentHex: '#34D399',
    secondaryHex: '#FACC15',
    accentTextHex: '#042319',
    ctaGradient: 'linear-gradient(135deg, #34D399 0%, #10B981 55%, #FACC15 100%)',
    tabActiveGradient: 'linear-gradient(135deg, #10B981 0%, #FACC15 100%)',
    tabActiveTextHex: '#042218',
    stageGradient: 'from-[#064E3B] via-[#0B2D2A] to-[#081318]',
    ambientGlowPrimary: 'rgba(16, 185, 129, 0.36)',
    ambientGlowSecondary: 'rgba(250, 204, 21, 0.26)',
    borderTintClass: 'border-emerald-400/35',
    mobileSurfaceGradient: 'from-[#064535] via-[#0A2724] to-[#071116]',
    navItems: ['Catalog', 'Gallery', 'Visit'],
    highlights: [
      { label: 'Lookbook', value: '30+ Styles' },
      { label: 'Zero Fee', value: 'Direct UPI' },
      { label: 'Store Pin', value: 'Google Maps' },
    ],
    enquiryStat: '+14 New WhatsApp Enquiries Today',
  },
];

export function getHeroTabIndex(tabId: HeroShowcaseTabId): number {
  const index = HERO_SHOWCASE_ORDER.indexOf(tabId);
  return index === -1 ? 0 : index;
}

export function getNextHeroTabId(currentId: HeroShowcaseTabId): HeroShowcaseTabId {
  const idx = getHeroTabIndex(currentId);
  return HERO_SHOWCASE_ORDER[(idx + 1) % HERO_SHOWCASE_ORDER.length];
}

export function getHeroPreset(tabId: HeroShowcaseTabId): HeroShowcasePreset {
  return HERO_SHOWCASE_PRESETS.find((preset) => preset.id === tabId) ?? HERO_SHOWCASE_PRESETS[0];
}
