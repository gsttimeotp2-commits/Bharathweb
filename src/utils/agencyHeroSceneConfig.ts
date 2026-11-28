export type StudioCameraPresetId = 'hero' | 'sculpt' | 'orbit';
export type StudioThemePresetId = 'amber' | 'magenta';

export interface StudioCameraPreset {
  id: StudioCameraPresetId;
  label: string;
  position: readonly [number, number, number];
  lookAt: readonly [number, number, number];
}

export interface StudioThemePreset {
  id: StudioThemePresetId;
  label: string;
  ribbonHex: number;
  ringHex: number;
  keyLightHex: number;
  accentHex: number;
}

export const AGENCY_HERO_TIMINGS = {
  ideaDelaySec: 0.05,
  designDelaySec: 0.35,
  websiteDelaySec: 0.65,
  slideDurationSec: 0.8,
  underlineDelaySec: 1.48,
  underlineDurationSec: 0.72,
  ctaDelaySec: 2.2,
  ctaDurationSec: 0.55,
} as const;

export const STUDIO_CAMERA_PRESETS: Record<StudioCameraPresetId, StudioCameraPreset> = {
  hero: {
    id: 'hero',
    label: 'Hero Framing',
    position: [-1.15, 2.35, 6.9],
    lookAt: [-1.05, 1.45, 0],
  },
  sculpt: {
    id: 'sculpt',
    label: 'Close Sculpt',
    position: [-0.2, 1.95, 4.75],
    lookAt: [-0.2, 1.5, 0],
  },
  orbit: {
    id: 'orbit',
    label: 'Elevated Angle',
    position: [1.9, 3.35, 6.2],
    lookAt: [-0.55, 1.35, 0],
  },
};

export const STUDIO_THEME_PRESETS: Record<StudioThemePresetId, StudioThemePreset> = {
  amber: {
    id: 'amber',
    label: 'Solar Orange',
    ribbonHex: 0xff8c00,
    ringHex: 0xd946ef,
    keyLightHex: 0xffb35c,
    accentHex: 0xff8c00,
  },
  magenta: {
    id: 'magenta',
    label: 'Neon Magenta',
    ribbonHex: 0xd946ef,
    ringHex: 0xff8c00,
    keyLightHex: 0xf4a2ff,
    accentHex: 0xd946ef,
  },
};

export function dampValue(current: number, target: number, lambda: number, dt: number): number {
  const safeDt = Math.max(0, Math.min(dt, 0.1));
  const factor = 1 - Math.exp(-lambda * safeDt);
  return current + (target - current) * factor;
}

export function computeTargetEmissiveIntensity(
  baseIntensity: number,
  isDesignHovered: boolean,
  timeSec: number,
  isPaused: boolean
): number {
  const hoverBoost = isDesignHovered ? 1.15 : 0;
  const pulse = isPaused ? 0 : Math.sin(timeSec * 2.1) * 0.18;
  return Math.max(0.2, baseIntensity + hoverBoost + pulse);
}
