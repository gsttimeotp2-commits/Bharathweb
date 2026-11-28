export const HERO_ROTATING_CATEGORIES = [
  'a gym',
  'a café',
  'a gaming zone',
  'a salon',
  'a clinic',
  'any local shop',
] as const;

export const ROTATING_CATEGORY_INTERVAL_MS = 2500;

export const HERO_ENTRANCE_EASE = [0.22, 1, 0.36, 1] as const;

export const HERO_STAGGER_DELAYS = {
  badge: 0.1,
  headline: 0.22,
  subheadline: 0.34,
  ctas: 0.46,
  socialProof: 0.58,
} as const;

export function getNextRotatingCategoryIndex(
  currentIndex: number,
  total: number = HERO_ROTATING_CATEGORIES.length
): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}
