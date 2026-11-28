export type FloatingLayerTier = 'far' | 'mid' | 'near';

export type FloatingElementKind = 'orb' | 'ring' | 'prism' | 'icon-card';

export interface FloatingElementSpec {
  id: string;
  tier: FloatingLayerTier;
  kind: FloatingElementKind;
  /** Depth multiplier: 0.2 (far) -> 1.0 (near foreground) */
  depth: number;
  /** Horizontal sine drift amplitude in px */
  ampX: number;
  /** Vertical sine drift amplitude in px */
  ampY: number;
  /** Horizontal angular frequency (rad/s) */
  freqX: number;
  /** Vertical angular frequency (rad/s) */
  freqY: number;
  /** Phase offset (radians) */
  phase: number;
  /** Gentle rotation amplitude (degrees) */
  rotAmp: number;
  /** Rotation angular frequency (rad/s) */
  rotFreq: number;
  /** Mouse parallax multiplier (px at full normalized pointer offset) */
  parallaxX: number;
  parallaxY: number;
  /** Scroll parallax multiplier */
  scrollFactor: number;
}

export interface FloatingTransform {
  x: number;
  y: number;
  rotate: number;
  scale: number;
}

export interface ComputeFloatingTransformInput {
  timeSec: number;
  spec: FloatingElementSpec;
  pointerNormX: number;
  pointerNormY: number;
  /** Bounded scroll displacement value (px) */
  scrollOffset: number;
  enabled: boolean;
  /** Scale factor for responsive viewports (e.g., 0.5 on mobile, 1 on desktop) */
  viewportScale?: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function roundTo2(value: number): number {
  return Math.round(value * 100) / 100;
}

export function computeFloatingTransform({
  timeSec,
  spec,
  pointerNormX,
  pointerNormY,
  scrollOffset,
  enabled,
  viewportScale = 1,
}: ComputeFloatingTransformInput): FloatingTransform {
  if (!enabled) {
    return { x: 0, y: 0, rotate: 0, scale: 1 };
  }

  const scale = clamp(viewportScale, 0.3, 1.25);
  const clampedPtrX = clamp(pointerNormX, -1, 1);
  const clampedPtrY = clamp(pointerNormY, -1, 1);
  const clampedScroll = clamp(scrollOffset, -160, 160);

  // Dual-axis gentle sine/cosine drift
  const driftX = Math.cos(timeSec * spec.freqX + spec.phase * 1.17) * spec.ampX * scale;
  const driftY = Math.sin(timeSec * spec.freqY + spec.phase) * spec.ampY * scale;

  // Slow continuous rotational sway
  const rotate = Math.sin(timeSec * spec.rotFreq + spec.phase * 0.73) * spec.rotAmp;

  // Depth-stratified mouse parallax (closer elements shift further than distant ones)
  const mouseX = clampedPtrX * spec.parallaxX * spec.depth * scale;
  const mouseY = clampedPtrY * spec.parallaxY * spec.depth * scale;

  // Depth-stratified scroll offset
  const scrollY = -clampedScroll * spec.scrollFactor * spec.depth * scale;

  return {
    x: roundTo2(driftX + mouseX),
    y: roundTo2(driftY + mouseY + scrollY),
    rotate: roundTo2(rotate),
    scale: 1,
  };
}

/**
 * Computes a bounded vertical scroll displacement relative to how far a section's center
 * sits from the viewport center, keeping local section accents framed inside their section.
 */
export function computeSectionLocalScrollOffset(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  if (viewportHeight <= 0) return 0;
  const sectionCenter = rectTop + rectHeight * 0.5;
  const viewportCenter = viewportHeight * 0.5;
  const normalized = clamp((sectionCenter - viewportCenter) / viewportHeight, -1.5, 1.5);
  return roundTo2(normalized * 90);
}

/**
 * Computes bounded global scroll parallax displacement so full-viewport orbs glide
 * continuously across long pages without drifting off-screen.
 */
export function computeGlobalScrollOffset(scrollY: number): number {
  if (scrollY <= 0) return 0;
  const cycled = Math.sin(scrollY * 0.0014) * 75 + Math.min(scrollY * 0.035, 65);
  return roundTo2(clamp(cycled, -140, 140));
}

export function formatTransformCss(transform: FloatingTransform): string {
  return `translate3d(${transform.x}px, ${transform.y}px, 0) rotate(${transform.rotate}deg)`;
}

export const BACKGROUND_FLOATING_SPECS: FloatingElementSpec[] = [
  // Far layer: slow atmospheric glassmorphic orbs
  {
    id: 'bg-orb-amber-nw',
    tier: 'far',
    kind: 'orb',
    depth: 0.24,
    ampX: 22,
    ampY: 18,
    freqX: 0.28,
    freqY: 0.34,
    phase: 0.2,
    rotAmp: 4,
    rotFreq: 0.16,
    parallaxX: 28,
    parallaxY: 22,
    scrollFactor: 0.45,
  },
  {
    id: 'bg-orb-indigo-ne',
    tier: 'far',
    kind: 'orb',
    depth: 0.28,
    ampX: 26,
    ampY: 20,
    freqX: 0.24,
    freqY: 0.31,
    phase: 1.7,
    rotAmp: 5,
    rotFreq: 0.14,
    parallaxX: 32,
    parallaxY: 26,
    scrollFactor: 0.52,
  },
  {
    id: 'bg-orb-emerald-sw',
    tier: 'far',
    kind: 'orb',
    depth: 0.22,
    ampX: 20,
    ampY: 24,
    freqX: 0.22,
    freqY: 0.27,
    phase: 3.1,
    rotAmp: 3,
    rotFreq: 0.12,
    parallaxX: 26,
    parallaxY: 20,
    scrollFactor: 0.42,
  },
  {
    id: 'bg-orb-violet-se',
    tier: 'far',
    kind: 'orb',
    depth: 0.3,
    ampX: 24,
    ampY: 16,
    freqX: 0.26,
    freqY: 0.29,
    phase: 4.5,
    rotAmp: 4,
    rotFreq: 0.15,
    parallaxX: 30,
    parallaxY: 24,
    scrollFactor: 0.48,
  },
  // Mid layer: frosted glass rings & rotated prism squares
  {
    id: 'bg-ring-left',
    tier: 'mid',
    kind: 'ring',
    depth: 0.56,
    ampX: 16,
    ampY: 22,
    freqX: 0.41,
    freqY: 0.48,
    phase: 0.9,
    rotAmp: 9,
    rotFreq: 0.25,
    parallaxX: 38,
    parallaxY: 30,
    scrollFactor: 0.72,
  },
  {
    id: 'bg-prism-right',
    tier: 'mid',
    kind: 'prism',
    depth: 0.62,
    ampX: 18,
    ampY: 20,
    freqX: 0.38,
    freqY: 0.44,
    phase: 2.4,
    rotAmp: 12,
    rotFreq: 0.28,
    parallaxX: 40,
    parallaxY: 32,
    scrollFactor: 0.78,
  },
  {
    id: 'bg-prism-lower-left',
    tier: 'mid',
    kind: 'prism',
    depth: 0.52,
    ampX: 15,
    ampY: 18,
    freqX: 0.36,
    freqY: 0.42,
    phase: 4.0,
    rotAmp: 10,
    rotFreq: 0.22,
    parallaxX: 36,
    parallaxY: 28,
    scrollFactor: 0.7,
  },
  // Near layer: crisp foreground bokeh spheres & glass rings (move fastest)
  {
    id: 'bg-near-gold-glow',
    tier: 'near',
    kind: 'orb',
    depth: 0.92,
    ampX: 18,
    ampY: 24,
    freqX: 0.52,
    freqY: 0.61,
    phase: 1.1,
    rotAmp: 8,
    rotFreq: 0.35,
    parallaxX: 52,
    parallaxY: 42,
    scrollFactor: 1.0,
  },
  {
    id: 'bg-near-cyan-ring',
    tier: 'near',
    kind: 'ring',
    depth: 0.96,
    ampX: 20,
    ampY: 26,
    freqX: 0.49,
    freqY: 0.57,
    phase: 2.8,
    rotAmp: 14,
    rotFreq: 0.38,
    parallaxX: 56,
    parallaxY: 44,
    scrollFactor: 1.05,
  },
  {
    id: 'bg-near-amber-diamond',
    tier: 'near',
    kind: 'prism',
    depth: 0.88,
    ampX: 14,
    ampY: 21,
    freqX: 0.55,
    freqY: 0.63,
    phase: 4.9,
    rotAmp: 16,
    rotFreq: 0.4,
    parallaxX: 48,
    parallaxY: 38,
    scrollFactor: 0.95,
  },
];

export type FloatingSectionVariant = 'hero' | 'templates' | 'capabilities' | 'cta';

export const SECTION_FLOATING_SPECS: Record<FloatingSectionVariant, FloatingElementSpec[]> = {
  hero: [
    {
      id: 'hero-far-orb',
      tier: 'far',
      kind: 'orb',
      depth: 0.26,
      ampX: 14,
      ampY: 16,
      freqX: 0.34,
      freqY: 0.42,
      phase: 0.4,
      rotAmp: 4,
      rotFreq: 0.2,
      parallaxX: 26,
      parallaxY: 20,
      scrollFactor: 0.45,
    },
    {
      id: 'hero-mid-ring',
      tier: 'mid',
      kind: 'ring',
      depth: 0.58,
      ampX: 12,
      ampY: 15,
      freqX: 0.45,
      freqY: 0.52,
      phase: 1.6,
      rotAmp: 11,
      rotFreq: 0.31,
      parallaxX: 34,
      parallaxY: 28,
      scrollFactor: 0.72,
    },
    {
      id: 'hero-near-card-speed',
      tier: 'near',
      kind: 'icon-card',
      depth: 0.92,
      ampX: 7,
      ampY: 13,
      freqX: 0.56,
      freqY: 0.66,
      phase: 2.3,
      rotAmp: 4.5,
      rotFreq: 0.36,
      parallaxX: 16,
      parallaxY: 28,
      scrollFactor: 0.95,
    },
    {
      id: 'hero-near-card-whatsapp',
      tier: 'near',
      kind: 'icon-card',
      depth: 0.96,
      ampX: 7,
      ampY: 14,
      freqX: 0.51,
      freqY: 0.6,
      phase: 4.1,
      rotAmp: 5,
      rotFreq: 0.33,
      parallaxX: 16,
      parallaxY: 30,
      scrollFactor: 1.0,
    },
  ],
  templates: [
    {
      id: 'templates-far-orb',
      tier: 'far',
      kind: 'orb',
      depth: 0.25,
      ampX: 16,
      ampY: 18,
      freqX: 0.3,
      freqY: 0.38,
      phase: 1.1,
      rotAmp: 3,
      rotFreq: 0.16,
      parallaxX: 24,
      parallaxY: 20,
      scrollFactor: 0.45,
    },
    {
      id: 'templates-mid-prism',
      tier: 'mid',
      kind: 'prism',
      depth: 0.58,
      ampX: 10,
      ampY: 16,
      freqX: 0.42,
      freqY: 0.49,
      phase: 2.7,
      rotAmp: 10,
      rotFreq: 0.29,
      parallaxX: 24,
      parallaxY: 26,
      scrollFactor: 0.74,
    },
    {
      id: 'templates-near-card-design',
      tier: 'near',
      kind: 'icon-card',
      depth: 0.92,
      ampX: 7,
      ampY: 13,
      freqX: 0.53,
      freqY: 0.62,
      phase: 0.8,
      rotAmp: 4,
      rotFreq: 0.34,
      parallaxX: 16,
      parallaxY: 28,
      scrollFactor: 0.96,
    },
    {
      id: 'templates-near-ring',
      tier: 'near',
      kind: 'ring',
      depth: 0.95,
      ampX: 12,
      ampY: 15,
      freqX: 0.48,
      freqY: 0.58,
      phase: 3.7,
      rotAmp: 12,
      rotFreq: 0.38,
      parallaxX: 28,
      parallaxY: 34,
      scrollFactor: 1.0,
    },
  ],
  capabilities: [
    {
      id: 'capabilities-far-orb',
      tier: 'far',
      kind: 'orb',
      depth: 0.24,
      ampX: 18,
      ampY: 14,
      freqX: 0.29,
      freqY: 0.36,
      phase: 1.9,
      rotAmp: 3,
      rotFreq: 0.17,
      parallaxX: 24,
      parallaxY: 20,
      scrollFactor: 0.44,
    },
    {
      id: 'capabilities-mid-ring',
      tier: 'mid',
      kind: 'ring',
      depth: 0.56,
      ampX: 10,
      ampY: 17,
      freqX: 0.44,
      freqY: 0.51,
      phase: 3.4,
      rotAmp: 9,
      rotFreq: 0.26,
      parallaxX: 24,
      parallaxY: 26,
      scrollFactor: 0.72,
    },
    {
      id: 'capabilities-near-card-growth',
      tier: 'near',
      kind: 'icon-card',
      depth: 0.94,
      ampX: 7,
      ampY: 14,
      freqX: 0.55,
      freqY: 0.64,
      phase: 0.5,
      rotAmp: 4.5,
      rotFreq: 0.35,
      parallaxX: 16,
      parallaxY: 28,
      scrollFactor: 0.98,
    },
  ],
  cta: [
    {
      id: 'cta-far-orb',
      tier: 'far',
      kind: 'orb',
      depth: 0.26,
      ampX: 16,
      ampY: 18,
      freqX: 0.31,
      freqY: 0.39,
      phase: 2.2,
      rotAmp: 4,
      rotFreq: 0.18,
      parallaxX: 26,
      parallaxY: 22,
      scrollFactor: 0.46,
    },
    {
      id: 'cta-mid-prism',
      tier: 'mid',
      kind: 'prism',
      depth: 0.6,
      ampX: 10,
      ampY: 16,
      freqX: 0.43,
      freqY: 0.5,
      phase: 4.2,
      rotAmp: 12,
      rotFreq: 0.3,
      parallaxX: 24,
      parallaxY: 28,
      scrollFactor: 0.75,
    },
    {
      id: 'cta-near-card-launch',
      tier: 'near',
      kind: 'icon-card',
      depth: 0.95,
      ampX: 7,
      ampY: 14,
      freqX: 0.57,
      freqY: 0.65,
      phase: 1.4,
      rotAmp: 5,
      rotFreq: 0.37,
      parallaxX: 16,
      parallaxY: 30,
      scrollFactor: 1.0,
    },
  ],
};
