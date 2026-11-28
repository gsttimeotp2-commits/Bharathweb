export interface SpotlightPoint {
  x: number;
  y: number;
}

export interface CardRectMetrics {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MetallicBorderMetrics {
  localX: number;
  localY: number;
  distance: number;
  intensity: number;
}

export interface ShockwaveRipple {
  id: number;
  x: number;
  y: number;
  createdAt: number;
}

export const SPOTLIGHT_DEFAULT_RADIUS_PX = 420;
export const METALLIC_BORDER_RADIUS_PX = 440;
export const SHOCKWAVE_LIFETIME_MS = 750;
export const SPOTLIGHT_LERP_FACTOR = 0.55;

export const SPOTLIGHT_THEME = {
  primaryCore: 'rgba(253, 224, 71, 0.24)',
  secondaryWarm: 'rgba(245, 158, 11, 0.14)',
  coolEdge: 'rgba(56, 189, 248, 0.065)',
  gridLineGold: 'rgba(250, 204, 21, 0.28)',
  gridLineSubtle: 'rgba(148, 163, 184, 0.16)',
  metallicHighlight: 'rgba(254, 240, 138, 0.98)',
  metallicMid: 'rgba(245, 158, 11, 0.65)',
  metallicCool: 'rgba(125, 211, 252, 0.42)',
  shockwaveCore: 'rgba(253, 224, 71, 0.95)',
  shockwaveMid: 'rgba(245, 158, 11, 0.55)',
} as const;

export function computeFrameLerpFactor(
  deltaMs: number,
  baseFactor: number = SPOTLIGHT_LERP_FACTOR
): number {
  if (deltaMs <= 0) return baseFactor;
  const clampedDelta = Math.min(deltaMs, 100);
  const speed = 28;
  return Math.max(baseFactor, 1 - Math.exp(-speed * (clampedDelta / 1000)));
}

export function lerpValue(current: number, target: number, factor: number): number {
  const clamped = Math.max(0.01, Math.min(1, factor));
  const next = current + (target - current) * clamped;
  return Math.abs(target - next) < 0.15 ? target : next;
}

export function lerpPointer(
  current: SpotlightPoint,
  target: SpotlightPoint,
  factor: number = SPOTLIGHT_LERP_FACTOR
): SpotlightPoint {
  return {
    x: lerpValue(current.x, target.x, factor),
    y: lerpValue(current.y, target.y, factor),
  };
}

export function computeMetallicBorderMetrics(
  clientX: number,
  clientY: number,
  rect: CardRectMetrics,
  activationRadius: number = METALLIC_BORDER_RADIUS_PX
): MetallicBorderMetrics {
  const localX = clientX - rect.left;
  const localY = clientY - rect.top;

  const nearestX = Math.max(rect.left, Math.min(clientX, rect.left + rect.width));
  const nearestY = Math.max(rect.top, Math.min(clientY, rect.top + rect.height));
  const dx = clientX - nearestX;
  const dy = clientY - nearestY;
  const distance = Math.hypot(dx, dy);

  if (activationRadius <= 0 || distance >= activationRadius) {
    return { localX, localY, distance, intensity: 0 };
  }

  const normalized = 1 - distance / activationRadius;
  const intensity = Number((normalized * normalized).toFixed(3));
  return { localX, localY, distance, intensity };
}

export function createShockwaveRipple(
  x: number,
  y: number,
  id: number,
  createdAt: number = Date.now()
): ShockwaveRipple {
  return { id, x, y, createdAt };
}

export function pruneExpiredRipples(
  ripples: readonly ShockwaveRipple[],
  nowMs: number,
  lifetimeMs: number = SHOCKWAVE_LIFETIME_MS
): ShockwaveRipple[] {
  return ripples.filter((ripple) => nowMs - ripple.createdAt < lifetimeMs);
}

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  '[role="tab"]',
  'summary',
  'label[for]',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  '[data-cursor="interactive"]',
].join(', ');

export function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!target || typeof Element === 'undefined' || !(target instanceof Element)) {
    return false;
  }
  const match = target.closest(INTERACTIVE_SELECTOR);
  if (!match) return false;
  if ((match as HTMLButtonElement).disabled) return false;
  return true;
}
