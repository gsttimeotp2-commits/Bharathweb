import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AGENCY_HERO_TIMINGS,
  STUDIO_CAMERA_PRESETS,
  STUDIO_THEME_PRESETS,
  computeTargetEmissiveIntensity,
  dampValue,
} from './agencyHeroSceneConfig';

test('agency hero stagger timings strictly follow 0.8s slide, +0.3s, +0.6s, line draw after text, and CTA last', () => {
  assert.equal(AGENCY_HERO_TIMINGS.slideDurationSec, 0.8);
  assert.ok(
    Math.abs(AGENCY_HERO_TIMINGS.designDelaySec - AGENCY_HERO_TIMINGS.ideaDelaySec - 0.3) < 1e-6
  );
  assert.ok(
    Math.abs(AGENCY_HERO_TIMINGS.websiteDelaySec - AGENCY_HERO_TIMINGS.ideaDelaySec - 0.6) < 1e-6
  );
  const textSettleTime = AGENCY_HERO_TIMINGS.websiteDelaySec + AGENCY_HERO_TIMINGS.slideDurationSec;
  assert.ok(AGENCY_HERO_TIMINGS.underlineDelaySec >= textSettleTime);
  assert.ok(
    AGENCY_HERO_TIMINGS.ctaDelaySec >=
      AGENCY_HERO_TIMINGS.underlineDelaySec + AGENCY_HERO_TIMINGS.underlineDurationSec - 0.1
  );
});

test('camera and theme presets cover all expected keys with valid coordinates', () => {
  assert.deepEqual(Object.keys(STUDIO_CAMERA_PRESETS), ['hero', 'sculpt', 'orbit']);
  assert.deepEqual(Object.keys(STUDIO_THEME_PRESETS), ['amber', 'magenta']);
  for (const preset of Object.values(STUDIO_CAMERA_PRESETS)) {
    assert.equal(preset.position.length, 3);
    assert.equal(preset.lookAt.length, 3);
  }
});

test('dampValue smoothly converges toward target regardless of dt clamping', () => {
  const step1 = dampValue(0, 10, 6, 0.016);
  assert.ok(step1 > 0 && step1 < 10);
  const stepHugeDt = dampValue(0, 10, 6, 5);
  assert.ok(stepHugeDt < 10, 'dt should be clamped to prevent snapping');
});

test('computeTargetEmissiveIntensity boosts glow on hover and freezes pulse when paused', () => {
  const baseIdle = computeTargetEmissiveIntensity(1.2, false, 1.0, true);
  const hovered = computeTargetEmissiveIntensity(1.2, true, 1.0, true);
  assert.ok(hovered > baseIdle);

  const pausedA = computeTargetEmissiveIntensity(1.2, false, 0.2, true);
  const pausedB = computeTargetEmissiveIntensity(1.2, false, 1.7, true);
  assert.equal(pausedA, pausedB);
});
