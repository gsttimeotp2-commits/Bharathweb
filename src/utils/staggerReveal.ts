import type { Variants } from 'motion/react';

export const CARD_REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export const HERO_COPY_BLUR_INITIAL = 'blur(8px)';
export const HERO_COPY_BLUR_CLEAR = 'blur(0px)';

export const SECTION_STAGGER_TIMINGS = {
  templatesSec: 0.12,
  processSec: 0.16,
  caseStudiesSec: 0.16,
  videoStoriesSec: 0.16,
} as const;

export type HeroFlankSide = 'left' | 'right';
export type HeroFlankTheme = 'dark' | 'light' | 'neon' | 'cream';
export type HeroFlankImageKey =
  | 'esports'
  | 'dental'
  | 'cafe'
  | 'boutique'
  | 'gym'
  | 'thali';

export interface HeroFlankCardSpec {
  id: string;
  side: HeroFlankSide;
  slotIndex: number;
  brandName: string;
  category: string;
  domain: string;
  priceOrMetric: string;
  ctaLabel: string;
  theme: HeroFlankTheme;
  accentHex: string;
  rotateDeg: number;
  offsetFromX: number;
  delaySec: number;
  floatDurationSec: number;
  floatAmpPx: number;
  imageKey: HeroFlankImageKey;
  positionClass: string;
  isMobileShape?: boolean;
}

export const HERO_FLANK_CARDS: readonly HeroFlankCardSpec[] = [
  {
    id: 'flank-left-esports',
    side: 'left',
    slotIndex: 0,
    brandName: 'PixelArena',
    category: 'Gaming Zone',
    domain: 'pixelarena.in',
    priceOrMetric: '₹90 / hr • 240Hz',
    ctaLabel: 'Book Slot',
    theme: 'neon',
    accentHex: '#A855F7',
    rotateDeg: -8,
    offsetFromX: -64,
    delaySec: 0.42,
    floatDurationSec: 4.8,
    floatAmpPx: 6,
    imageKey: 'esports',
    positionClass: 'top-14 -left-16 2xl:-left-5 w-[162px]',
  },
  {
    id: 'flank-right-boutique',
    side: 'right',
    slotIndex: 0,
    brandName: 'Vastra Studio',
    category: 'Ethnic Boutique',
    domain: 'vastra.in',
    priceOrMetric: '30+ Festive Looks',
    ctaLabel: 'Explore',
    theme: 'cream',
    accentHex: '#DB2777',
    rotateDeg: 9,
    offsetFromX: 64,
    delaySec: 0.58,
    floatDurationSec: 5.1,
    floatAmpPx: 5,
    imageKey: 'boutique',
    positionClass: 'top-12 -right-14 2xl:-right-4 w-[148px]',
    isMobileShape: true,
  },
  {
    id: 'flank-left-dental',
    side: 'left',
    slotIndex: 1,
    brandName: 'Arogya Care',
    category: 'Dental Clinic',
    domain: 'arogyacare.in',
    priceOrMetric: 'Instant Booking',
    ctaLabel: 'Book Visit',
    theme: 'light',
    accentHex: '#0D9488',
    rotateDeg: 7,
    offsetFromX: -68,
    delaySec: 0.78,
    floatDurationSec: 5.4,
    floatAmpPx: 5,
    imageKey: 'dental',
    positionClass: 'top-[238px] -left-20 2xl:-left-7 w-[156px]',
  },
  {
    id: 'flank-right-gym',
    side: 'right',
    slotIndex: 1,
    brandName: 'FitZone Club',
    category: 'Gym & Fitness',
    domain: 'fitzone.in',
    priceOrMetric: '₹1,499 / mo',
    ctaLabel: 'Join Now',
    theme: 'dark',
    accentHex: '#FACC15',
    rotateDeg: -7,
    offsetFromX: 68,
    delaySec: 0.96,
    floatDurationSec: 4.6,
    floatAmpPx: 6,
    imageKey: 'gym',
    positionClass: 'top-[228px] -right-18 2xl:-right-6 w-[164px]',
  },
  {
    id: 'flank-left-cafe',
    side: 'left',
    slotIndex: 2,
    brandName: 'Chai & Crust',
    category: 'Café & Bistro',
    domain: 'chaicrust.in',
    priceOrMetric: 'QR Menu Ready',
    ctaLabel: 'View Menu',
    theme: 'cream',
    accentHex: '#D97706',
    rotateDeg: -6,
    offsetFromX: -56,
    delaySec: 1.14,
    floatDurationSec: 5.0,
    floatAmpPx: 5,
    imageKey: 'cafe',
    positionClass: 'bottom-10 -left-14 2xl:-left-4 w-[158px]',
  },
  {
    id: 'flank-right-thali',
    side: 'right',
    slotIndex: 2,
    brandName: 'Swad Darbar',
    category: 'Cloud Kitchen',
    domain: 'swaddarbar.in',
    priceOrMetric: 'Zero Commission',
    ctaLabel: 'Order Now',
    theme: 'dark',
    accentHex: '#FB923C',
    rotateDeg: 6,
    offsetFromX: 56,
    delaySec: 1.32,
    floatDurationSec: 5.3,
    floatAmpPx: 5,
    imageKey: 'thali',
    positionClass: 'bottom-10 -right-12 2xl:-right-3 w-[144px]',
    isMobileShape: true,
  },
] as const;

export function createStaggerContainerVariants(
  staggerSec: number,
  delayChildrenSec: number = 0.08
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: Math.max(0, staggerSec),
        delayChildren: Math.max(0, delayChildrenSec),
      },
    },
  };
}

export interface BlurCardRevealOptions {
  reducedMotion: boolean;
  yPx?: number;
  scaleFrom?: number;
  blurPx?: number;
  durationSec?: number;
}

export function createBlurCardVariants({
  reducedMotion,
  yPx = 28,
  scaleFrom = 0.92,
  blurPx = 6,
  durationSec = 0.48,
}: BlurCardRevealOptions): Variants {
  if (reducedMotion) {
    return {
      hidden: { opacity: 1, y: 0, scale: 1, filter: HERO_COPY_BLUR_CLEAR },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: HERO_COPY_BLUR_CLEAR,
        transition: { duration: 0.01 },
      },
    };
  }

  return {
    hidden: {
      opacity: 0,
      y: yPx,
      scale: scaleFrom,
      filter: `blur(${blurPx}px)`,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: HERO_COPY_BLUR_CLEAR,
      transition: {
        duration: durationSec,
        ease: CARD_REVEAL_EASE,
      },
    },
  };
}

export function getHeroFlankOrderedDelays(): number[] {
  return HERO_FLANK_CARDS.map((card) => card.delaySec);
}
