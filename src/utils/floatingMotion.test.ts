import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKGROUND_FLOATING_SPECS,
  SECTION_FLOATING_SPECS,
  computeFloatingTransform,
  computeGlobalScrollOffset,
  computeSectionLocalScrollOffset,
  formatTransformCss,
  type FloatingElementSpec,
} from './floatingMotion';

const FAR_SPEC: FloatingElementSpec = {
  id: 'far-test',
  tier: 'far',
  kind: 'orb',
  depth: 0.25,
  ampX: 20,
  ampY: 20,
  freqX: 0.5,
  freqY: 0.5,
  phase: 0,
  rotAmp: 10,
  rotFreq: 0.5,
  parallaxX: 40,
  parallaxY: 40,
  scrollFactor: 1,
};

const NEAR_SPEC: FloatingElementSpec = {
  ...FAR_SPEC,
  id: 'near-test',
  tier: 'near',
  depth: 0.95,
};

test('disabled floating motion returns zeroed neutral transform', () => {
  const result = computeFloatingTransform({
    timeSec: 3.2,
    spec: NEAR_SPEC,
    pointerNormX: 0.8,
    pointerNormY: -0.6,
    scrollOffset: 90,
    enabled: false,
  });

  assert.deepEqual(result, { x: 0, y: 0, rotate: 0, scale: 1 });
  assert.equal(formatTransformCss(result), 'translate3d(0px, 0px, 0) rotate(0deg)');
});

test('sine-wave vertical, horizontal drift and rotation evolve smoothly over time', () => {
  const t0 = computeFloatingTransform({
    timeSec: 0,
    spec: NEAR_SPEC,
    pointerNormX: 0,
    pointerNormY: 0,
    scrollOffset: 0,
    enabled: true,
  });
  const t1 = computeFloatingTransform({
    timeSec: 1.5,
    spec: NEAR_SPEC,
    pointerNormX: 0,
    pointerNormY: 0,
    scrollOffset: 0,
    enabled: true,
  });

  assert.notEqual(t0.x, t1.x);
  assert.notEqual(t0.y, t1.y);
  assert.notEqual(t0.rotate, t1.rotate);
  assert.ok(Math.abs(t1.x) <= NEAR_SPEC.ampX + 0.01);
  assert.ok(Math.abs(t1.y) <= NEAR_SPEC.ampY + 0.01);
  assert.ok(Math.abs(t1.rotate) <= NEAR_SPEC.rotAmp + 0.01);
});

test('near depth elements move strictly faster than far depth elements for mouse parallax and scroll', () => {
  const farPointer = computeFloatingTransform({
    timeSec: 0,
    spec: FAR_SPEC,
    pointerNormX: 1,
    pointerNormY: 1,
    scrollOffset: 0,
    enabled: true,
  });
  const nearPointer = computeFloatingTransform({
    timeSec: 0,
    spec: NEAR_SPEC,
    pointerNormX: 1,
    pointerNormY: 1,
    scrollOffset: 0,
    enabled: true,
  });

  const farDeltaX = farPointer.x - FAR_SPEC.ampX; // cos(0) = 1 at t=0
  const nearDeltaX = nearPointer.x - NEAR_SPEC.ampX;
  assert.ok(
    nearDeltaX > farDeltaX * 2,
    `Expected near mouse parallax (${nearDeltaX}) to exceed far (${farDeltaX})`
  );

  const farScroll = computeFloatingTransform({
    timeSec: 0,
    spec: FAR_SPEC,
    pointerNormX: 0,
    pointerNormY: 0,
    scrollOffset: 100,
    enabled: true,
  });
  const nearScroll = computeFloatingTransform({
    timeSec: 0,
    spec: NEAR_SPEC,
    pointerNormX: 0,
    pointerNormY: 0,
    scrollOffset: 100,
    enabled: true,
  });

  assert.ok(
    Math.abs(nearScroll.y) > Math.abs(farScroll.y) * 2,
    `Expected near scroll depth (${nearScroll.y}) to exceed far (${farScroll.y})`
  );
});

test('pointer coordinates clamp cleanly to [-1, 1]', () => {
  const atEdge = computeFloatingTransform({
    timeSec: 1.2,
    spec: NEAR_SPEC,
    pointerNormX: 1,
    pointerNormY: -1,
    scrollOffset: 0,
    enabled: true,
  });
  const wayBeyond = computeFloatingTransform({
    timeSec: 1.2,
    spec: NEAR_SPEC,
    pointerNormX: 8,
    pointerNormY: -12,
    scrollOffset: 0,
    enabled: true,
  });

  assert.deepEqual(atEdge, wayBeyond);
});

test('section and global scroll offset helpers stay bounded and centered', () => {
  assert.equal(computeSectionLocalScrollOffset(200, 400, 800), 0);
  assert.ok(computeSectionLocalScrollOffset(-2000, 400, 800) >= -135);
  assert.ok(computeSectionLocalScrollOffset(3000, 400, 800) <= 135);
  assert.equal(computeGlobalScrollOffset(0), 0);
  assert.ok(Math.abs(computeGlobalScrollOffset(5000)) <= 140);
});

test('background and section specs cover far, mid, and near tiers', () => {
  const tiers = new Set(BACKGROUND_FLOATING_SPECS.map((s) => s.tier));
  assert.equal(tiers.has('far'), true);
  assert.equal(tiers.has('mid'), true);
  assert.equal(tiers.has('near'), true);
  assert.ok(SECTION_FLOATING_SPECS.hero.length >= 3);
  assert.ok(SECTION_FLOATING_SPECS.templates.length >= 3);
  assert.ok(SECTION_FLOATING_SPECS.cta.length >= 3);
});
