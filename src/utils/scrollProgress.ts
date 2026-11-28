export const LUXURY_GOLD_PALETTE = {
  deepAmber: '#B8860B',
  classicGold: '#D4AF37',
  champagneGold: '#F9DF7B',
  warmBronze: '#AA771C',
  sparkCore: '#FFFBEB',
} as const;

export const SCROLL_PROGRESS_BASE_LERP = 0.22;

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (!Number.isFinite(maxScroll) || maxScroll <= 0) {
    return 0;
  }
  const raw = scrollY / maxScroll;
  if (!Number.isFinite(raw)) return 0;
  return Math.max(0, Math.min(1, raw));
}

export function stepSmoothProgress(
  current: number,
  target: number,
  deltaMs: number = 16,
  baseLerp: number = SCROLL_PROGRESS_BASE_LERP
): number {
  const clampedTarget = Math.max(0, Math.min(1, target));
  const clampedCurrent = Math.max(0, Math.min(1, current));
  if (Math.abs(clampedTarget - clampedCurrent) < 0.0005) {
    return clampedTarget;
  }
  const dt = Math.max(1, Math.min(deltaMs, 80));
  const factor = Math.max(baseLerp, 1 - Math.exp(-18 * (dt / 1000)));
  const next = clampedCurrent + (clampedTarget - clampedCurrent) * Math.min(1, factor);
  return Math.abs(clampedTarget - next) < 0.0005 ? clampedTarget : next;
}

export function computeSparkOpacity(progress: number): number {
  if (progress <= 0.002) return 0;
  if (progress < 0.02) {
    return Number(((progress - 0.002) / 0.018).toFixed(3));
  }
  return 1;
}
